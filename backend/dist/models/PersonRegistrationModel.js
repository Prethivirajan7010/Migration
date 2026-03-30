"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PersonRegistrationModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const personRegistrationSchema = new mongoose_1.default.Schema({
    fullName: { type: String, required: true, trim: true },
    mobileNumber: { type: String, required: true, trim: true },
    nativeLanguage: { type: String, required: true, trim: true },
    preferredJob: { type: String, required: true, trim: true },
    preferredLocation: { type: String, required: true, trim: true },
    experienceYears: { type: Number, required: true, default: 0 },
    status: { type: String, required: true, default: "Active", trim: true }
}, {
    versionKey: false,
    timestamps: { createdAt: true, updatedAt: false },
    collection: "people_registrations"
});
exports.PersonRegistrationModel = mongoose_1.default.model("PersonRegistration", personRegistrationSchema);
