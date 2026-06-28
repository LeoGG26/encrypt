import { contextBridge, ipcRenderer } from "electron";
console.log("Preload cargado");
contextBridge.exposeInMainWorld("electronAPI", {
    getFileInfo: (path) => ipcRenderer.invoke("get-file-info", path)
});
