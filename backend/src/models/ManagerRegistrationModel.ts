import mongoose from "mongoose";

const managerRegistrationSchema = new mongoose.Schema(
  {
    companyName: { type: String, required: true, trim: true },
    contactPerson: { type: String, required: true, trim: true },
    mobileNumber: { type: String, required: true, trim: true },
    hiringLocation: { type: String, required: true, trim: true },
    openRoles: { type: Number, required: true, default: 0 },
    status: { type: String, required: true, default: "Active", trim: true }
  },
  {
    versionKey: false,
    timestamps: { createdAt: true, updatedAt: false },
    collection: "manager_registrations"
  }
);

export const ManagerRegistrationModel = mongoose.model("ManagerRegistration", managerRegistrationSchema);
