function input() {
  roles.controls();
  const row = selectedRow();
  const eligible = !!row && !row.hotspot && !row.restricted && snapshot?.local !== false;
  $("mode").hidden = !eligible;
  $("singleDevice").hidden = !eligible;
  $("ipad").disabled = busy || !eligible;
  $("launch").disabled = $("start").disabled =
    busy || live || !eligible;
  $("padSave").disabled = $("padLoad").disabled = busy || !live;
  $("openData").disabled = busy || !hasData;
  $("openUpdateBackup").disabled = busy || !hasData;
  if (!live && snapshot?.local === false) state("這間教室無法啟動，原有教材已保留。");
}
