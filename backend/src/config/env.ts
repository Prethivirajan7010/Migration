import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 4000),
  useMockData: process.env.USE_MOCK_DATA !== "false",
  mongoUri: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/migrationworks",
  defaultAdminUsername: process.env.DEFAULT_ADMIN_USERNAME || "admin",
  defaultAdminPassword: process.env.DEFAULT_ADMIN_PASSWORD || "Admin@123"
};
