export function saveSession(session: unknown) {
  localStorage.setItem("migration-works-session", JSON.stringify(session));
}

export function getSession<T>() {
  const raw = localStorage.getItem("migration-works-session");
  return raw ? (JSON.parse(raw) as T) : null;
}

export function clearSession() {
  localStorage.removeItem("migration-works-session");
}
