import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";

const ALGORITHM = "aes-256-gcm";

export function decryptFile(
    inputPath: string,
    password: string
) {
    const data = fs.readFileSync(inputPath);
    const salt = data.subarray(0, 16);
    const iv = data.subarray(16, 28);
    const authTag = data.subarray(28, 44);
    const encrypted = data.subarray(44);
    const key = crypto.pbkdf2Sync(
        password,
        salt,
        100000,
        32,
        "sha256"
    );

    const decipher = crypto.createDecipheriv(
        ALGORITHM,
        key,
        iv
    );

    decipher.setAuthTag(authTag);

    const decrypted = Buffer.concat([
        decipher.update(encrypted),
        decipher.final()
    ]);

    const outputPath =
        inputPath.replace(".enc", "");

    fs.writeFileSync(
        outputPath,
        decrypted
    );

    return outputPath;
}