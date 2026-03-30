import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, trim: true },
    mobileNumber: { type: String, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, required: true, enum: ["admin", "manager", "operator"] },
    status: { type: String, required: true, default: "Active", enum: ["Active", "Inactive"] }
  },
  {
    versionKey: false,
    timestamps: { createdAt: true, updatedAt: false },
    collection: "users"
  }
);

export const UserModel = mongoose.model("User", userSchema);
