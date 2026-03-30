import mongoose from "mongoose";

const salaryBandSchema = new mongoose.Schema(
  {
    roleName: { type: String, required: true, trim: true },
    dailyBand: { type: String, required: true, trim: true },
    weeklyBand: { type: String, required: true, trim: true },
    monthlyBand: { type: String, required: true, trim: true }
  },
  {
    versionKey: false,
    timestamps: false,
    collection: "salary_bands"
  }
);

export const SalaryBandModel = mongoose.model("SalaryBand", salaryBandSchema);
