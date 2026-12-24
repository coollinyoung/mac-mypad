// Loaded with the launcher UI. Use the normal mode/consent controls so this
// shortcut can never provision a name or start a classroom by itself.
function dedicatedAvailable() {
  return $("accessMode").querySelector('[value="dynv6"]')?.disabled === false;
}

function showSafariHelp(trusted) {
  $("safariHelp").hidden = trusted || $("trust").hidden;
  const eligible = dedicatedAvailable();
  $("prepareDedicated").hidden = !eligible;
  $("safariAdvice").textContent = eligible
    ? "Mac 和 iPad 都能使用專屬網址，無須安裝根憑證。請等下課後再切換。"
    : "請依校方規定核對憑證，或下課後改用支援專屬網址的區域網路。";
}

$("prepareDedicated").onclick = () => {
  if (!live || busy || !dedicatedAvailable()) return;
  const dialog = $("confirm");
  $("confirmTitle").textContent = "改用專屬網址";
  $("confirmBody").textContent = "停止看板會中斷連線，舊邀請也會失效。看板與教材會保留。下一步請確認網卡及使用條件，再手動啟動。啟動後，隨機名稱與選定的內網 IP 會寫入公開 DNS。";
  $("confirmYes").textContent = "停止看板並前往設定";
  dialog.returnValue = "";
  dialog.onclose = () => {
    if (dialog.returnValue === "yes" && live && !busy && dedicatedAvailable())
      execute("stop", "dedicated");
  };
  dialog.showModal();
};

function prepareDedicatedMode() {
  $("lanConsent").checked = false;
  // setup() has rescanned the network and checked the previous selection.
  if (!dedicatedAvailable()) {
    notice("網路狀態已變更。請重新確認網卡及連線方式。", true);
    return;
  }
  $("accessMode").value = "dynv6";
  input();
  notice("請核對網卡及使用條件，按「啟動並產生 QR Code」，再從「選擇瀏覽器」用 Safari 開啟新網址。");
}
