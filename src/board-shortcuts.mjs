// The browser viewing a Mac-hosted board may be on a different device.
export function shortcutHints(device) {
  const platform = device.userAgentData?.platform || device.platform || "";
  const touch = /Android|iPhone|iPad|iPod|iOS/i.test(platform + " " + device.userAgent) ||
    (/^Mac/i.test(platform) && device.maxTouchPoints > 1);
  const mac = /^Mac/i.test(platform) || (!platform && /Macintosh/i.test(device.userAgent));
  const copy = touch ? "長按選取內容" : mac ? "按 ⌘C " : "按 Ctrl+C ";
  return {
    ai: "已選取，請" + copy + "複製。",
    presentation: "請" + copy + "複製網址。",
    invitation: "已選取最新分享文字，請" + copy + "複製。",
    share: "請" + copy + "複製。",
    undo: touch ? "復原" : mac ? "復原 (⌘Z)" : "復原 (Ctrl+Z)",
    redo: touch ? "重做" : mac ? "重做 (⇧⌘Z)" : "重做 (Ctrl+Y)",
  };
}

export const boardHints = shortcutHints(navigator);
