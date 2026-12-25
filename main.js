const { app, BrowserWindow, shell } = require("electron");
// seuls les liens web et e-mail sortent de l'appli, tout le reste est bloqué
const ouvreDehors = u => { try { if (["https:", "http:", "mailto:"].includes(new URL(u).protocol)) shell.openExternal(u); } catch {} };
function ouvre() {
  const w = new BrowserWindow({ width: 1000, height: 800, icon: __dirname + "/icon-512.png" });
  w.setMenuBarVisibility(false);
  w.loadFile("index.html");
  w.webContents.on("will-navigate", (e, u) => {
    if (u.split(/[?#]/)[0] !== w.webContents.getURL().split(/[?#]/)[0]) { e.preventDefault(); ouvreDehors(u); }
  });
  w.webContents.setWindowOpenHandler(({ url }) => { ouvreDehors(url); return { action: "deny" }; });
}
app.whenReady().then(ouvre);
app.on("window-all-closed", () => app.quit());
