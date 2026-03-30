import { findUserByUsername } from "../repositories/userRepository";
import type { LoginRequest, AuthUser } from "../types/domain";
import { verifyPassword } from "../utils/password";
import { createToken } from "../utils/token";

export async function loginUser(input: LoginRequest): Promise<AuthUser> {
  const username = input.username?.trim();
  if (!username || !input.password) {
    throw new Error("Username and password are required.");
  }

  const user = await findUserByUsername(username);
  if (!user || user.status !== "Active") {
    throw new Error("Invalid username or inactive account.");
  }

  if (!verifyPassword(input.password, user.passwordHash)) {
    throw new Error("Invalid password.");
  }

  if (user.role !== input.role) {
    throw new Error("Selected role does not match this account.");
  }

  return {
    id: user.id,
    name: user.name,
    username: user.username,
    role: user.role,
    language: input.language,
    token: createToken()
  };
}
