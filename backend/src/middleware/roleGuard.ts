import { Request, Response, NextFunction } from "express";
import type { UserRole } from "../types/domain";

export function requireRoles(...allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const role = String(req.headers["x-user-role"] || "").toLowerCase() as UserRole;

    if (!role || !allowedRoles.includes(role)) {
      res.status(403).json({ message: "You do not have permission to perform this action." });
      return;
    }

    next();
  };
}
