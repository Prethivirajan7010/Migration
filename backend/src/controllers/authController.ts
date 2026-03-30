import { Request, Response } from "express";
import { loginUser } from "../services/authService";
import { listAuditLogs } from "../services/auditService";
import type { UserRole } from "../types/domain";

export async function login(req: Request, res: Response) {
  const { username, language, loginType, role, password } = req.body;

  if (!language || !role || (!username && loginType !== "google") || !password) {
    res.status(400).json({ message: "Username, password, language, and role are required." });
    return;
  }

  try {
    const user = await loginUser({
      username,
      mobileNumber: undefined,
      password,
      language,
      loginType: loginType || "manual",
      role: role as UserRole
    });
    res.json({ message: "Login successful", user });
  } catch (error) {
    res.status(401).json({ message: error instanceof Error ? error.message : "Login failed." });
  }
}

export async function getAuditLogsController(_req: Request, res: Response) {
  const records = await listAuditLogs();
  res.json(records);
}
