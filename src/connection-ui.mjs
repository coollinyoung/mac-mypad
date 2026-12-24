function input() {
  roles.controls();
  const row = selectedRow();
  const eligible = !!row && !row.hotspot && !row.restricted && snapshot?.local !== false;
  const needsConsent = eligible && !snapshot.lanAccepted;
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
      ? "請選擇學生裝置可連到的實體 Wi-Fi 或有線內網網卡。"
      : ($("ipad").value.trim() ? "僅限教師主機與指定的 iPad。" : "同網段及可達的跨網段皆可掃碼。") +
        "重啟後請重掃新碼。首次簽發需稍候，之後會自動續期。";
}
