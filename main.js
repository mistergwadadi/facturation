const { app, BrowserWindow, shell } = require("electron");
function ouvre() {
  const w = new BrowserWindow({ width: 1000, height: 800, icon: __dirname + "/icon-512.png" });
  w.setMenuBarVisibility(false);
  w.loadFile("index.html");
  // e-mail et liens web : ouvrir dans l'appli du système, jamais dans la fenêtre
  w.webContents.on("will-navigate", (e, u) => { if (!u.startsWith("file:")) { e.preventDefault(); shell.openExternal(u); } });
  w.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: "deny" }; });
}
app.whenReady().then(ouvre);
app.on("window-all-closed", () => app.quit());
