"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth, type AuthData } from "@/store/auth";
import type { RegisterForm, LoginForm } from "./schema";

export function useRegister(inviteToken?: string) {
  const setAuth = useAuth((s) => s.setAuth);
  const router = useRouter();

  return useMutation({
    mutationFn: (body: RegisterForm) =>
      api
        .post<AuthData>(
          "/auth/register",
          inviteToken ? { ...body, invite_token: inviteToken } : body
        )
        .then((r) => r.data),
    onSuccess: (data) => {
      setAuth(data);
      router.push("/workspaces");
    },
  });
}

export function useLogin() {
  const setAuth = useAuth((s) => s.setAuth);
  const router = useRouter();

  return useMutation({
    mutationFn: (body: LoginForm) =>
      api.post<AuthData>("/auth/login", body).then((r) => r.data),
    onSuccess: (data) => {
      setAuth(data);
      router.push("/workspaces");
    },
  });
}

export function useLogout() {
  const { refreshToken, logout } = useAuth();
  const qc = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: () =>
      api.post("/auth/logout", { refresh_token: refreshToken }),
    onSettled: () => {
      logout();
      qc.clear();
      router.replace("/login");
    },
  });
}