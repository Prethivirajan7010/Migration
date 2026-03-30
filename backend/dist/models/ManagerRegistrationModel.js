"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManagerRegistrationModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const managerRegistrationSchema = new mongoose_1.default.Schema({
    companyName: { type: String, required: true, trim: true },
    contactPerson: { type: String, required: true, trim: true },
    mobileNumber: { type: String, required: true, trim: true },
    hiringLocation: { type: String, required: true, trim: true },
    openRoles: { type: Number, required: true, default: 0 },
    status: { type: String, required: true, default: "Active", trim: true }
}, {
    versionKey: false,
    timestamps: { createdAt: true, updatedAt: false },
    collection: "manager_registrations"
});
exports.ManagerRegistrationModel = mongoose_1.default.model("ManagerRegistration", managerRegistrationSchema);
