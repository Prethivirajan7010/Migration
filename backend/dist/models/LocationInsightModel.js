"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationInsightModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const locationInsightSchema = new mongoose_1.default.Schema({
    area: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    activeJobs: { type: Number, required: true },
    demand: { type: String, required: true, trim: true },
    notes: { type: String, required: true, trim: true }
}, {
    versionKey: false,
    timestamps: false,
    collection: "location_insights"
});
exports.LocationInsightModel = mongoose_1.default.model("LocationInsight", locationInsightSchema);
