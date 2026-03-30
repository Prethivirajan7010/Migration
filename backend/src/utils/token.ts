export function createToken() {
  return `token-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
