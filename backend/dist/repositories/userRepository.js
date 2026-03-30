"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findUserByUsername = findUserByUsername;
exports.ensureDefaultUsers = ensureDefaultUsers;
const mockStore_1 = require("../data/mockStore");
const UserModel_1 = require("../models/UserModel");
const queryRunner_1 = require("./queryRunner");
function mapUser(document) {
    return {
        id: String(document._id || document.id),
        name: document.name,
        username: document.username,
        mobileNumber: document.mobileNumber,
        passwordHash: document.passwordHash,
        role: document.role,
        status: document.status,
        createdAt: document.createdAt ? new Date(document.createdAt).toISOString() : new Date().toISOString()
    };
}
async function findUserByUsername(username) {
    return (0, queryRunner_1.executeQuery)(async () => {
        const record = await UserModel_1.UserModel.findOne({ username }).lean();
        return record ? mapUser(record) : null;
    }, () => mockStore_1.mockUsers.find((user) => user.username === username) || null);
}
async function ensureDefaultUsers() {
    await (0, queryRunner_1.executeQuery)(async () => {
        const count = await UserModel_1.UserModel.countDocuments({});
        if (count === 0) {
            await UserModel_1.UserModel.insertMany(mockStore_1.mockUsers.map((user) => ({
                name: user.name,
                username: user.username,
                mobileNumber: user.mobileNumber,
                passwordHash: user.passwordHash,
                role: user.role,
                status: user.status
            })));
        }
    }, async () => undefined);
}
