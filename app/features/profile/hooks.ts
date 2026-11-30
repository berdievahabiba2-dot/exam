
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { api } from "@/lib/api";
import { useAuth } from "@/store/auth";
import type { User } from "@/types/api";
export const profileSchema = z.object({
  display_name: z.string().min(1, "Ном лозим"),
  avatar_url: z.string().url("Линк нодуруст").or(z.literal("")),
});
export const passwordSchema = z
  .object({
    current_password: z.string().min(1, "Пароли ҳозираро нависед"),
    new_password: z.string().min(8, "Камаш 8 аломат"),
    confirm: z.string(),
  })
  .refine((v) => v.new_password === v.confirm, {
    message: "Паролҳо мувофиқ нестанд",
    path: ["confirm"],
  });
export type ProfileForm = z.infer<typeof profileSchema>;
export type PasswordForm = z.infer<typeof passwordSchema>;
export const useMe = () =>
  useQuery({
    queryKey: ["me"],
    queryFn: () => api.get<User>("/auth/me").then((r) => r.data),
  });
export function useUpdateMe() {
  const qc = useQueryClient();
  const setUser = useAuth((s) => s.setUser);
  return useMutation({
    mutationFn: (v: ProfileForm) =>
      api
        .patch<User>("/auth/me", {
          display_name: v.display_name,
          avatar_url: v.avatar_url || null,
        })
        .then((r) => r.data),
    onSuccess: (user) => {
      setUser(user);
      qc.invalidateQueries({ queryKey: ["me"] });
    },
  });
}
export function useChangePassword() {
  const logout = useAuth((s) => s.logout);
  const router = useRouter();
  return useMutation({
    mutationFn: (v: { current_password: string; new_password: string }) =>
      api.post("/auth/change-password", v),
    onSuccess: () => {
      logout();
      router.replace("/login");
    },
  });
}
