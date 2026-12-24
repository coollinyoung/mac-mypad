// Appended to the launcher's existing script. Keep transfer state across panel changes.
{
  const status = $("updateStatus"), bar = $("updateBar");
  let active = "", generation = 0;
  const display = (message, kind="") => {
    status.dataset.result = kind;
    status.textContent = message;
  };
  function updateView(result) {
    if (result.current) $("macCurrent").textContent = "v" + result.current;
    $("macLatest").textContent = result.latest ? "v" + result.latest : "尚未檢查";
    $("latestVersion").textContent = $("macLatest").textContent;
    $("macDownload").hidden = !result.available || result.ready;
    $("macInstall").hidden = !result.ready;
    $("macCheck").classList.toggle("secondary", !!result.available);
  }
  const pendingText = {
    macCheck:"正在檢查正式版本…", macDownload:"正在下載更新…", macInstall:"等待確認及核對磁碟映像…"
  };
  async function act(cmd) {
    if (active) return;
    active = cmd;
    generation++;
    const download = cmd === "macDownload";
    $("macCancel").hidden = bar.hidden = !download;
    bar.value = 0;
    for (const id of ["macCheck","macDownload","macInstall","macFolder"]) $(id).disabled = true;
    if (pendingText[cmd]) display(pendingText[cmd]);
    try {
      const result = await window.pilot.call(cmd);
      if (result.current) updateView(result);
      if (result.stopped) {
        view(false);
        await execute("scan");
        navigate("Updates");
      }
      if (result.error) display(result.error,"error");
      else if (result.cancelled) display(download ? "已取消下載。" : "已取消安裝，保留已下載的更新檔。");
      else if (result.opened) display("已開啟 DMG，請將 MyPad 拖到「應用程式」。","ready");
      else if (cmd === "macFolder") return;
      else if (result.ready) display("下載完成，SHA-256 核對一致。下課並備份後即可安裝。","ready");
      else if (result.available) display("有新版本 v" + result.latest + "，現在可以下載。","ready");
      else display("目前已是最新正式版。","ready");
    } catch {
      display("無法完成更新作業，請稍後重試。","error");
    } finally {
      active = "";
      $("macCancel").hidden = bar.hidden = true;
      for (const id of ["macCheck","macDownload","macInstall","macFolder"]) $(id).disabled = false;
    }
  }
  for (const id of ["macCheck","macDownload","macInstall","macFolder"]) $(id).onclick = () => act(id);
  $("macCancel").onclick = () => window.pilot.call("macCancel").catch(()=>display("請再試一次。","error"));
  $("dataCheck").onclick = () => {
    navigate("Updates");
    act("macCheck");
  };
  window.pilot.change(m => {
    if (active === "macDownload" && Number.isInteger(m.macPercent)) {
      bar.value = m.macPercent;
      display(m.macPercent === 100 ? "核對檔案中…" : "正在下載更新　" + m.macPercent + "%");
    }
  });
  window.pilot.call("macVersion").then(r => {
    if (r.current && !generation) updateView(r);
  }).catch(()=>display("請按「檢查更新」重試。","error"));
}
