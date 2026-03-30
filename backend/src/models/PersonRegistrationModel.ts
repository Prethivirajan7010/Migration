import mongoose from "mongoose";

const personRegistrationSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    mobileNumber: { type: String, required: true, trim: true },
    nativeLanguage: { type: String, required: true, trim: true },
    preferredJob: { type: String, required: true, trim: true },
    preferredLocation: { type: String, required: true, trim: true },
    experienceYears: { type: Number, required: true, default: 0 },
    status: { type: String, required: true, default: "Active", trim: true }
  },
  {
    versionKey: false,
    timestamps: { createdAt: true, updatedAt: false },
    collection: "people_registrations"
  }
);

export const PersonRegistrationModel = mongoose.model("PersonRegistration", personRegistrationSchema);
