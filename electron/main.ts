import { app, BrowserWindow, ipcMain } from "electron";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

import { encryptFile } from "./crypto/encrypt.service.js";
import { decryptFile } from "./crypto/decrypt.service.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function createWindow() {
    const win = new BrowserWindow({
        width: 900,
        height: 700,
        icon: path.join(process.cwd(), "assets/icon.ico"),
        webPreferences: {
            preload: path.join(__dirname, "preload.cjs"),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: false
        }
    });
    win.loadURL("http://localhost:5173");
}

app.whenReady().then(
    createWindow
    
);

ipcMain.handle("get-file-info", async (_, filePath) => {
    const stats = fs.statSync(filePath);

    return {
        name: path.basename(filePath),
        path: filePath,
        extension: path.extname(filePath),
        size: stats.size,
        created: stats.birthtime.toLocaleString(),
        modified: stats.mtime.toLocaleString()
    };
});
ipcMain.handle(
    "encrypt-file",
    (_, path, password) => {
        return encryptFile(
            path,
            password
        );
    }
);

ipcMain.handle(
    "decrypt-file",
    (_, path, password) => {
        return decryptFile(
            path,
            password
        );
    }
);