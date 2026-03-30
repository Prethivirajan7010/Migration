"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const dashboardRoutes_1 = __importDefault(require("./routes/dashboardRoutes"));
const jobRoutes_1 = __importDefault(require("./routes/jobRoutes"));
const locationRoutes_1 = __importDefault(require("./routes/locationRoutes"));
const registrationRoutes_1 = __importDefault(require("./routes/registrationRoutes"));
const salaryRoutes_1 = __importDefault(require("./routes/salaryRoutes"));
const errorHandler_1 = require("./middleware/errorHandler");
function createApp() {
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)());
    app.use(express_1.default.json());
    app.get("/api/health", (_req, res) => {
        res.json({ status: "ok" });
    });
    app.use("/api/auth", authRoutes_1.default);
    app.use("/api/dashboard", dashboardRoutes_1.default);
    app.use("/api/jobs", jobRoutes_1.default);
    app.use("/api/locations", locationRoutes_1.default);
    app.use("/api/salary", salaryRoutes_1.default);
    app.use("/api/registrations", registrationRoutes_1.default);
    app.use(errorHandler_1.errorHandler);
    return app;
}
