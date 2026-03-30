import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import dashboardRoutes from "./routes/dashboardRoutes";
import jobRoutes from "./routes/jobRoutes";
import locationRoutes from "./routes/locationRoutes";
import registrationRoutes from "./routes/registrationRoutes";
import salaryRoutes from "./routes/salaryRoutes";
import { errorHandler } from "./middleware/errorHandler";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/dashboard", dashboardRoutes);
  app.use("/api/jobs", jobRoutes);
  app.use("/api/locations", locationRoutes);
  app.use("/api/salary", salaryRoutes);
  app.use("/api/registrations", registrationRoutes);

  app.use(errorHandler);
  return app;
}
