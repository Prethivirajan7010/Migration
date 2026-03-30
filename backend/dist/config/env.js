"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.env = {
    port: Number(process.env.PORT || 4000),
    useMockData: process.env.USE_MOCK_DATA !== "false",
    mongoUri: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/migrationworks",
    defaultAdminUsername: process.env.DEFAULT_ADMIN_USERNAME || "admin",
    defaultAdminPassword: process.env.DEFAULT_ADMIN_PASSWORD || "Admin@123"
};
