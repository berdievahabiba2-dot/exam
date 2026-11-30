
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "@/types/api";
export type AuthData = {
  access_token: string;
  refresh_token: string;
  user: User;
};
type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
  setAuth: (data: AuthData) => void;
  setUser: (user: User | null) => void;
  logout: () => void;
};
export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      setAuth: (d) =>
        set({
          accessToken: d.access_token,
          refreshToken: d.refresh_token,
          user: d.user,
        }),
      setUser: (user) => set({ user }),
      logout: () => set({ accessToken: null, refreshToken: null, user: null }),
    }),
    { name: "taskflow-auth" }
  )
);
