import { contextBridge, ipcRenderer, webUtils } from "electron";

contextBridge.exposeInMainWorld(
    "electronAPI",
    {
        getFileInfo: (path: string) =>
            ipcRenderer.invoke(
                "get-file-info",
                path
            ),
        getPathForFile: (file: File) =>
            webUtils.getPathForFile(
                file
            ),

        encryptFile: (
            path: string,
            password: string
        ) =>
            ipcRenderer.invoke(
                "encrypt-file",
                path,
                password
            ),

        decryptFile: (
            path: string,
            password: string
        ) =>
            ipcRenderer.invoke(
                "decrypt-file",
                path,
                password
            )
    }
);