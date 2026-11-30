"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema, useMe, useUpdateMe, type ProfileForm } from "@/features/profile/hooks";
import { ChangePasswordModal } from "@/features/profile/ChangePasswordModal";
import { useUI } from "@/store/ui";
import { getError } from "@/lib/utils";
export default function ProfilePage() {
  const { data: me } = useMe();
  const update = useUpdateMe();
  const openModal = useUI((s) => s.openModal);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    values: {
      display_name: me?.display_name ?? "",
      avatar_url: me?.avatar_url ?? "",
    },
  });
  return (
    <div className="mx-auto w-full max-w-md space-y-4 p-6">
      <Link href="/workspaces" className="text-xs text-gray-500 hover:underline">
        ← Бозгашт ба Workspace-ҳо
      </Link>
      <h1 className="text-xl font-semibold">Профил</h1>
      <form onSubmit={handleSubmit((v) => update.mutate(v))} className="space-y-3">
        <input {...register("display_name")} placeholder="Ном" className="input" />
        <p className="error">{errors.display_name?.message}</p>
        <input {...register("avatar_url")} placeholder="https://…" className="input" />
        <p className="error">{errors.avatar_url?.message}</p>
        <input value={me?.email ?? ""} disabled className="input opacity-60" />
        <p className="error">{getError(update.error)}</p>
        <div className="flex gap-2">
          <button disabled={update.isPending} className="btn">
            Нигоҳ доштан
          </button>
          <button type="button" onClick={() => openModal("password")} className="btn-ghost">
            Иваз кардани парол
          </button>
        </div>
      </form>
      <ChangePasswordModal />
    </div>
  );
}
