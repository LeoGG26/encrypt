import { FileData } from "./types";

export {};

declare global {
    interface Window {
        electronAPI: {
            getFileInfo(path: string): Promise<FileData>;

            encryptFile(
                path: string,
                password: string
            ): Promise<string>;

            decryptFile(
                path: string,
                password: string
            ): Promise<string>;

            getPathForFile(file: File): string;
        };
    }
}