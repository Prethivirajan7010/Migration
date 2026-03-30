import { locations } from "../data/mockStore";
import { LocationInsightModel } from "../models/LocationInsightModel";
import type { LocationInsight } from "../types/domain";
import { executeQuery } from "./queryRunner";

function mapLocation(document: any): LocationInsight {
  return {
    id: parseInt(String(document._id).slice(-6), 16) || Date.now(),
    area: document.area,
    city: document.city,
    activeJobs: Number(document.activeJobs),
    demand: document.demand,
    notes: document.notes
  };
}

export async function getLocations(city?: string): Promise<LocationInsight[]> {
  return executeQuery(async () => {
    const query = city ? { city: { $regex: city, $options: "i" } } : {};
    const result = await LocationInsightModel.find(query).sort({ activeJobs: -1 }).lean();
    return result.map(mapLocation);
  }, () => locations.filter((item) => !city || item.city.toLowerCase().includes(city.toLowerCase())));
}

