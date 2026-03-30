"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalaryBandModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const salaryBandSchema = new mongoose_1.default.Schema({
    roleName: { type: String, required: true, trim: true },
    dailyBand: { type: String, required: true, trim: true },
    weeklyBand: { type: String, required: true, trim: true },
    monthlyBand: { type: String, required: true, trim: true }
}, {
    versionKey: false,
    timestamps: false,
    collection: "salary_bands"
});
exports.SalaryBandModel = mongoose_1.default.model("SalaryBand", salaryBandSchema);
