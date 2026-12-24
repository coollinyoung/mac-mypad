import { join } from "node:path";
import { macUpdates } from "./mac-updates.mjs";

export function launcherUpdates({app, win, host, dialog, shell, directory, smoke}) {
  const updates = macUpdates({
    current: app.getVersion(),
    cache: join(directory, "updates"),
    progress: macPercent => {
      if (!win.isDestroyed()) win.webContents.send("change", {macPercent});
    },
    async confirm(version) {
      const {response} = await dialog.showMessageBox(win, {
        type:"warning", title:"MyPad 軟體更新", message:"安裝 MyPad v" + version + "？",
        detail:(host.running() ? "確認後將自動停止看板並中斷全班連線。" : "") +
          "請先備份。核對通過後將開啟 DMG 並退出 MyPad，請將 MyPad 拖入「應用程式」。本版未經 Apple 公證，若系統阻擋請停止安裝。",
        buttons:["取消",host.running() ? "停止看板並安裝" : "開啟安裝檔"], cancelId:0,defaultId:0
      });
      return response === 1 && !win.isDestroyed();
    },
    stop: () => host.stopForUpdate(),
    async open(file) { if (await shell.openPath(file)) throw Error("open"); },
    async reveal(folder, file) {
      if (file) shell.showItemInFolder(file);
      else if (await shell.openPath(folder)) throw Error("folder");
    },
    quit: () => app.quit()
  });
  return cmd => smoke && cmd !== "macVersion" ? {error:"自測不連線更新。"} : updates(cmd);
}
