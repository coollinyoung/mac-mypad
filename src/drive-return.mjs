// Only the Electron main process holds the pending PKCE exchanges. Never persist open-url data.
const registrations = new Map();

export function driveScheme(clientId) {
  const match = typeof clientId === "string" &&
    /^([a-z0-9-]{1,180})\.apps\.googleusercontent\.com$/.exec(clientId);
  if (!match) throw Error("Mac Drive 桌面用戶端識別碼不正確。");
  return "com.googleusercontent.apps." + match[1];
}

export function registerDriveReturn(clientId, state, receive) {
  const redirect = driveScheme(clientId) + ":/oauth2redirect";
  if (!/^[a-f0-9]{64}$/.test(state) || registrations.has(state))
    throw Error("無法建立本次 Google 授權，請重新連接。");
  const entry = { redirect, receive };
  registrations.set(state, entry);
  return {
    redirect,
    close() {
      if (registrations.get(state) === entry) registrations.delete(state);
    },
  };
}

export async function acceptDriveReturn(raw) {
  if (typeof raw !== "string" || raw.length > 16384 || /[\x00-\x20\x7f#]/.test(raw)) return false;
  const separator = raw.indexOf("?");
  if (separator < 0) return false;
  const params = new URLSearchParams(raw.slice(separator + 1));
  const state = params.get("state");
  const entry = registrations.get(state);
  if (!entry || raw.slice(0, separator) !== entry.redirect) return false;
  const seen = new Set();
  for (const [name, value] of params) {
    if (!name || seen.has(name) || /[\x00-\x1f\x7f]/.test(name + value)) return false;
    seen.add(name);
  }
  if (params.has("iss") && params.get("iss") !== "https://accounts.google.com") return false;
  if (params.has("code") === params.has("error")) return false;
  const result = params.get("code") ?? params.get("error");
  if (!result || result.length > 8192) return false;

  // Consume before any await. A second OS delivery cannot start another token exchange.
  registrations.delete(state);
  return entry.receive(params);
}

export function installDriveReturns(app) {
  app.on("open-url", (event, url) => {
    event.preventDefault();
    // Never navigate a renderer to a callback or forward it to another application.
    void acceptDriveReturn(url).catch(() => {});
  });
}
