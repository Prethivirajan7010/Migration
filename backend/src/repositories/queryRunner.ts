import { connectDb } from "../config/db";
import { env } from "../config/env";

export async function executeQuery<T>(builder: () => Promise<T>, fallback: () => T | Promise<T>): Promise<T> {
  if (env.useMockData) {
    return fallback();
  }

  try {
    await connectDb();
    return await builder();
  } catch (error) {
    console.warn("Database unavailable, falling back to mock data", error);
    return fallback();
  }
}
