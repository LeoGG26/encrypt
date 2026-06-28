import { encryptFile } from '../electron/crypto/encrypt.service';
import { decryptFile } from '../electron/crypto/decrypt.service';

interface Window {
    electronAPI: {
        getFileInfo(path: string): Promise<any>;
        getPathForFile(file: File): string;
        encryptFile(
            path: string,
            password: string
        ): Promise<string>;

        decryptFile(
            path: string,
            password: string
        ): Promise<string>;
    };
}