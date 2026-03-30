import type { UserRole } from "../types/app";
import { getSession } from "./session";

export function getCurrentRole(): UserRole | null {
  return getSession<{ role: UserRole }>()?.role || null;
}

export function hasAnyRole(...roles: UserRole[]) {
  const currentRole = getCurrentRole();
  return currentRole ? roles.includes(currentRole) : false;
}
