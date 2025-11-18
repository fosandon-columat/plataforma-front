import { useAuthStore } from "../store/authStore";

export async function gFetch(path: string, init: RequestInit = {}) {
  const token = useAuthStore.getState().accessToken;
  const headers = new Headers(init.headers || {});
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (!headers.has("Content-Type") && init.body && !(init.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }
  const res = await fetch(path, { ...init, headers, credentials: init.credentials ?? "include" });
  const text = await res.text();
  const json = text ? JSON.parse(text) : {};
  if (!res.ok || json?.status === "error") throw new Error(json?.message || json?.error || `HTTP ${res.status}`);
  return json;
}
