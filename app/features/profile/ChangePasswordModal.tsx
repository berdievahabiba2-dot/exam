
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "@/components/ui/Modal";
import { getError } from "@/lib/utils";
import { passwordSchema, useChangePassword, type PasswordForm } from "./hooks";
export function ChangePasswordModal() {
  const change = useChangePassword();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PasswordForm>({
    resolver: zodResolver(passwordSchema),
  });
  return (
    <Modal name="password" title="Иваз кардани парол">
      <form
        onSubmit={handleSubmit(({ current_password, new_password }) =>
          change.mutate({ current_password, new_password })
        )}
        className="space-y-3"
      >
        <input
          type="password"
          {...register("current_password")}
          placeholder="Пароли ҳозира"
          className="input"
        />
        <p className="error">{errors.current_password?.message}</p>
        <input
          type="password"
          {...register("new_password")}
          placeholder="Пароли нав"
          className="input"
        />
        <p className="error">{errors.new_password?.message}</p>
        <input
          type="password"
          {...register("confirm")}
          placeholder="Такрори пароли нав"
          className="input"
        />
        <p className="error">{errors.confirm?.message}</p>
        <p className="error">{getError(change.error)}</p>
        <button disabled={change.isPending} className="btn">
          Иваз кардан
        </button>
      </form>
    </Modal>
  );
}
