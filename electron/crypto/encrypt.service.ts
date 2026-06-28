import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";

const ALGORITHM = "aes-256-gcm";

export function encryptFile(
    inputPath: string,
    password: string
) {
    const salt = crypto.randomBytes(16);
    const iv = crypto.randomBytes(12);
    const key = crypto.pbkdf2Sync(
        password,
        salt,
        100000,
        32,
        "sha256"
    );

    const cipher = crypto.createCipheriv(
        ALGORITHM,
        key,
        iv
    );

    const data = fs.readFileSync(inputPath);

    const encrypted = Buffer.concat([
        cipher.update(data),
        cipher.final()
    ]);

    const authTag = cipher.getAuthTag();

    const output = Buffer.concat([
        salt,
        iv,
        authTag,
        encrypted
    ]);

    const outputPath =
        inputPath + ".enc";

    fs.writeFileSync(outputPath, output);

    return outputPath;
}