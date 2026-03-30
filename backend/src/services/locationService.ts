import { getLocations } from "../repositories/locationRepository";

export async function listLocations(city?: string) {
  return getLocations(city);
}
