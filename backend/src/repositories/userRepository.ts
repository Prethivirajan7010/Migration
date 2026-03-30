import { mockUsers } from "../data/mockStore";
import { UserModel } from "../models/UserModel";
import type { StoredUser } from "../types/domain";
import { executeQuery } from "./queryRunner";

function mapUser(document: any): StoredUser {
  return {
    id: String(document._id || document.id),
    name: document.name,
    username: document.username,
    mobileNumber: document.mobileNumber,
    passwordHash: document.passwordHash,
    role: document.role,
    status: document.status,
    createdAt: document.createdAt ? new Date(document.createdAt).toISOString() : new Date().toISOString()
  };
}

export async function findUserByUsername(username: string): Promise<StoredUser | null> {
  return executeQuery(async () => {
    const record = await UserModel.findOne({ username }).lean();
    return record ? mapUser(record) : null;
  }, () => mockUsers.find((user) => user.username === username) || null);
}

export async function ensureDefaultUsers(): Promise<void> {
  await executeQuery(async () => {
    const count = await UserModel.countDocuments({});
    if (count === 0) {
      await UserModel.insertMany(mockUsers.map((user) => ({
        name: user.name,
        username: user.username,
        mobileNumber: user.mobileNumber,
        passwordHash: user.passwordHash,
        role: user.role,
        status: user.status
      })));
    }
  }, async () => undefined);
}
