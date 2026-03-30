"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const jobSchema = new mongoose_1.default.Schema({
    title: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    salary: { type: String, required: true, trim: true },
    type: { type: String, required: true, trim: true },
    managerName: { type: String, required: true, trim: true },
    isActive: { type: Boolean, required: true, default: true }
}, {
    versionKey: false,
    timestamps: { createdAt: true, updatedAt: false },
    collection: "jobs"
});
exports.JobModel = mongoose_1.default.model("Job", jobSchema);
