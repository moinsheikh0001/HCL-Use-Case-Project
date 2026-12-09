import dotenv = require("dotenv");
import path = require("node:path");

dotenv.config({ path: path.resolve(__dirname, "../env/qa.env") });

export function requiredEnv(name: string): string {
    const value = process.env[name]?.trim();
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}
