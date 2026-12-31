const { app, BrowserWindow, systemPreferences } = require('electron');
const path = require('path');
app.setPath('userData', path.join(app.getPath('appData'), 'fruity-studio'));
function createWindow(){
  const win = new BrowserWindow({
    width: 1500, height: 980, minWidth: 900, minHeight: 650,
    title: 'MIKAMONSTRRS STUDIO 0.4.8',
    backgroundColor: '#222427',
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}
app.whenReady().then(async()=>{
  if(process.platform==='darwin') await systemPreferences.askForMediaAccess('microphone');
  createWindow();
});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});
app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});
