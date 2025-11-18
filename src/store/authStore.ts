import { create } from "zustand";
import { persist } from "zustand/middleware";

type User = { id: number; first_name: string; last_name: string; email: string; role: string; };

type AuthState = {
  user: User | null;
  accessToken: string | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  hydrateMe: () => Promise<void>;
  setUser: (u: User | null) => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      isLoading: false,
      error: null,
      setUser: (u) => set({ user: u }),

      login: async (email, password) => {
        try {
          set({ isLoading: true, error: null });
          const res = await fetch("/api/sessions/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
            credentials: "include",
          });
          const json = await res.json();
          if (!res.ok || json?.status === "error") throw new Error(json?.message || "Error al iniciar sesión");
          set({ user: json.payload.user, accessToken: json.payload.accessToken });
          return true;
        } catch (e: any) {
          set({ error: e?.message || "Error al iniciar sesión" });
          return false;
        } finally {
          set({ isLoading: false });
        }
      },

      logout: async () => {
        try { await fetch("/api/sessions/logout", { method: "POST", credentials: "include" }); }
        finally { set({ user: null, accessToken: null, error: null }); }
      },

      hydrateMe: async () => {
        const token = get().accessToken;
        if (!token) return;
        try {
          const res = await fetch("/api/sessions/me", { headers: { Authorization: `Bearer ${token}` }, credentials: "include" });
          const json = await res.json();
          if (!res.ok || json?.status === "error") throw new Error();
          set({ user: json.payload.user });
        } catch {
          set({ user: null, accessToken: null });
        }
      },
    }),
    { name: "auth-store" }
  )
);
