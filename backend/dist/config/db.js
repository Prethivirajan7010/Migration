"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDb = connectDb;
const mongoose_1 = __importDefault(require("mongoose"));
const env_1 = require("./env");
let connectionPromise = null;
async function connectDb() {
    if (!connectionPromise) {
        connectionPromise = mongoose_1.default.connect(env_1.env.mongoUri, {
            serverSelectionTimeoutMS: 10000
        });
    }
    return connectionPromise;
}
