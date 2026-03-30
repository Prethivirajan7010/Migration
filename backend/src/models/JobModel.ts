import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    salary: { type: String, required: true, trim: true },
    type: { type: String, required: true, trim: true },
    managerName: { type: String, required: true, trim: true },
    isActive: { type: Boolean, required: true, default: true }
  },
  {
    versionKey: false,
    timestamps: { createdAt: true, updatedAt: false },
    collection: "jobs"
  }
);

export const JobModel = mongoose.model("Job", jobSchema);
