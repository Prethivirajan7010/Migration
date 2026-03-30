"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeQuery = executeQuery;
const db_1 = require("../config/db");
const env_1 = require("../config/env");
async function executeQuery(builder, fallback) {
    if (env_1.env.useMockData) {
        return fallback();
    }
    try {
        await (0, db_1.connectDb)();
        return await builder();
    }
    catch (error) {
        console.warn("Database unavailable, falling back to mock data", error);
        return fallback();
    }
}
