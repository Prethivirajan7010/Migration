"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createToken = createToken;
function createToken() {
    return `token-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
