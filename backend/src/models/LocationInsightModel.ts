import mongoose from "mongoose";

const locationInsightSchema = new mongoose.Schema(
  {
    area: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    activeJobs: { type: Number, required: true },
    demand: { type: String, required: true, trim: true },
    notes: { type: String, required: true, trim: true }
  },
  {
    versionKey: false,
    timestamps: false,
    collection: "location_insights"
  }
);

export const LocationInsightModel = mongoose.model("LocationInsight", locationInsightSchema);
