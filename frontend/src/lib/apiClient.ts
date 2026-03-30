import { getSession } from "./session";
import type { UserSession } from "../types/app";

const API_BASE_URL = "http://localhost:4000/api";

type RequestOptions = {
  method?: string;
  body?: unknown;
};

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const session = getSession<UserSession>();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(session?.role ? { "x-user-role": session.role } : {}),
      ...(session?.id ? { "x-user-id": session.id } : {}),
      ...(session?.name ? { "x-user-name": session.name } : {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(errorBody.message || "Request failed");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}
