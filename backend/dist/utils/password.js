"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashPassword = hashPassword;
exports.verifyPassword = verifyPassword;
const crypto_1 = require("crypto");
function hashPassword(password) {
    const salt = (0, crypto_1.randomBytes)(16).toString("hex");
    const hash = (0, crypto_1.createHash)("sha256").update(`${salt}:${password}`).digest("hex");
    return `${salt}:${hash}`;
}
function verifyPassword(password, stored) {
    const [salt, originalHash] = stored.split(":");
    if (!salt || !originalHash) {
        return false;
    }
    const candidateHash = (0, crypto_1.createHash)("sha256").update(`${salt}:${password}`).digest("hex");
    return (0, crypto_1.timingSafeEqual)(Buffer.from(originalHash), Buffer.from(candidateHash));
}
