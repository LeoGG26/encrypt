"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
electron_1.contextBridge.exposeInMainWorld("electronAPI", {
    getFileInfo: (path) => electron_1.ipcRenderer.invoke("get-file-info", path),
    getPathForFile: (file) => electron_1.webUtils.getPathForFile(file),
    encryptFile: (path, password) => electron_1.ipcRenderer.invoke("encrypt-file", path, password),
    decryptFile: (path, password) => electron_1.ipcRenderer.invoke("decrypt-file", path, password)
});
