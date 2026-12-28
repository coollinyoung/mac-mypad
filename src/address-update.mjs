import { privateIP } from "./address.mjs";

// 僅將固定分類交給啟動器。不要傳遞網址、請求內容、服務訊息或例外原文。
export class AddressError extends Error {
  constructor(stage = "address") {
    super("專屬網址更新尚未確認。");
    this.stage = stage;
  }
}

export async function addressRejection(response, ip) {
  const {status} = response;
  if (status === 429) return new AddressError("addressLimit");
  if (status === 403)
    return new AddressError(privateIP(ip) ? "addressDenied" : "addressPublic");
  if (status === 503) {
    const reply = await response.json().catch(() => null);
    if (reply?.error === "dns_unavailable") {
      switch (reply.stage) {
        case "DNS":
        case "DNS_429": return new AddressError("addressLimit");
        case "Conflict":
        case "Zone":
        case "DNS_401":
        case "DNS_403": return new AddressError("addressConfig");
        default: return new AddressError("addressProvider");
      }
    }
  }
  return new AddressError(status >= 500 ? "addressService" : "address");
}

// 只在連線還沒建立時重連。已收到回應、讀取逾時或連線中斷都不能推定寫入失敗。
export function connectionFailure(error) {
  const code = error?.cause?.code;
  if (code === "EAI_AGAIN" || code === "UND_ERR_CONNECT_TIMEOUT" || code === "ECONNREFUSED")
    return new AddressError("addressConnect");
  return new AddressError();
}

export async function publishAddress({ip, update, progress, signal, pause, sameAdapter}) {
  for (let attempt = 0; ; attempt++) {
    signal?.throwIfAborted();
    progress("address");
    try {
      await update("address", ip);
      return;
    } catch (error) {
      const stage = error instanceof AddressError ? error.stage : "address";
      if (stage !== "addressConnect" || attempt > 0 || !privateIP(ip) || !sameAdapter) {
        progress(stage);
        throw error;
      }
      progress("addressReconnect");
      await pause(800, undefined, {signal});
      signal?.throwIfAborted();
      if (!sameAdapter()) {
        progress("adapter");
        throw new Error("網卡已變動，請重新偵測。");
      }
    }
  }
}
