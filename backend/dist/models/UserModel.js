"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const userSchema = new mongoose_1.default.Schema({
    name: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, trim: true },
    mobileNumber: { type: String, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, required: true, enum: ["admin", "manager", "operator"] },
    status: { type: String, required: true, default: "Active", enum: ["Active", "Inactive"] }
}, {
    versionKey: false,
    timestamps: { createdAt: true, updatedAt: false },
    collection: "users"
});
exports.UserModel = mongoose_1.default.model("User", userSchema);
