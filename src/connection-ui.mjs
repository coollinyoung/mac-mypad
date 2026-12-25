function input() {
  roles.controls();
  const row = selectedRow();
  const eligible = !!row && !row.hotspot && !row.restricted && snapshot?.local !== false;
  const needsConsent = eligible && (row.publicAddress || !snapshot.lanAccepted);
  $("enrollment").hidden = live || !needsConsent;
  $("lanConsent").disabled = live || busy || !needsConsent;
  $("mode").hidden = !eligible;
  $("singleDevice").hidden = !eligible;
  $("ipad").disabled = busy || !eligible;
  $("launch").disabled = $("start").disabled =
    busy || live || !eligible || (needsConsent && !$("lanConsent").checked);
  $("padSave").disabled = $("padLoad").disabled = busy || !live;
  $("openData").disabled = busy || !hasData;
  $("openUpdateBackup").disabled = busy || !hasData;
  $("scope").textContent = snapshot?.local === false
    ? "這間教室不支援專屬網址。原有教室和教材已保留。"
    : !eligible
      ? "請選擇學生裝置可連到的實體 Wi-Fi 或有線網卡（真實 IP 或虛擬 IP）。"
      : (row.publicAddress ? "真實 IP 可能從校外連到。請確認允許公開此位址，僅向班級提供邀請。" : "") + ($("ipad").value.trim() ? "僅限教師主機與指定的 iPad。" : "同網段及可達的跨網段皆可掃碼。") +
        "重啟後請重掃新碼。首次簽發需稍候，之後會自動續期。";
}
