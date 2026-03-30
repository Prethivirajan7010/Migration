"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = loginUser;
const userRepository_1 = require("../repositories/userRepository");
const password_1 = require("../utils/password");
const token_1 = require("../utils/token");
async function loginUser(input) {
    const username = input.username?.trim();
    if (!username || !input.password) {
        throw new Error("Username and password are required.");
    }
    const user = await (0, userRepository_1.findUserByUsername)(username);
    if (!user || user.status !== "Active") {
        throw new Error("Invalid username or inactive account.");
    }
    if (!(0, password_1.verifyPassword)(input.password, user.passwordHash)) {
        throw new Error("Invalid password.");
    }
    if (user.role !== input.role) {
        throw new Error("Selected role does not match this account.");
    }
    return {
        id: user.id,
        name: user.name,
        username: user.username,
        role: user.role,
        language: input.language,
        token: (0, token_1.createToken)()
    };
}
