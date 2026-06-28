"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
function createWindow() {
    const win = new electron_1.BrowserWindow({
        width: 900,
        height: 700,
        webPreferences: {
            preload: path_1.default.join(__dirname, "preload.js")
        }
    });
    win.loadURL("http://localhost:5173");
}
electron_1.app.whenReady().then(createWindow);
electron_1.ipcMain.handle("get-file-info", async (_, filePath) => {
    const stats = fs_1.default.statSync(filePath);
    return {
        name: path_1.default.basename(filePath),
        path: filePath,
        extension: path_1.default.extname(filePath),
        size: stats.size,
        created: stats.birthtime,
        modified: stats.mtime
    };
});
