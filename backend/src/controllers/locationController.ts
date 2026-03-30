import { Request, Response } from "express";
import { listLocations } from "../services/locationService";

export async function getLocationsController(req: Request, res: Response) {
  const city = typeof req.query.city === "string" ? req.query.city : undefined;
  const locations = await listLocations(city);
  res.json(locations);
}
