
"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginForm } from "@/features/auth/schema";
import { useLogin } from "@/features/auth/hooks";
import { getError } from "@/lib/utils";

export default function LoginPage() {
  const { mutate, isPending, error } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F8F3] p-4">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-[0_15px_60px_rgba(40,70,40,0.08)] md:grid-cols-2">

        {/* Left */}
        <div className="flex flex-col justify-between bg-[#EAF2E8] p-10 md:p-14">
          <div>
            <h1 className="text-3xl font-bold text-[#426B4B]">
              TaskFlow<span className="text-[#8CAF91]">.</span>
            </h1>
            <p className="mt-2 text-sm text-[#718575]">
              Work better. Live easier.
            </p>
          </div>

          <div className="my-12">
            <div className="mb-8 flex items-center justify-center">
              <div className="flex h-56 w-56 items-center justify-center rounded-full bg-[#D6E7D3]">
                <div className="flex h-40 w-40 flex-col justify-center rounded-3xl bg-white p-6 shadow-lg">
                  <div className="mb-4 h-2 w-16 rounded-full bg-[#B8D3B4]" />
                  <div className="mb-3 h-3 w-full rounded-full bg-[#EAF2E8]" />
                  <div className="mb-3 h-3 w-4/5 rounded-full bg-[#EAF2E8]" />
                  <div className="mt-3 flex items-center gap-2">
                    <span className="h-7 w-7 rounded-full bg-[#8CAF91]" />
                    <span className="h-2 w-20 rounded-full bg-[#DCE9D9]" />
                  </div>
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-bold leading-tight text-[#304B36]">
              Ҳамаи корҳоятро
              <br />
              дар як ҷо идора кун.
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#718575]">
              Лоиҳаҳо, вазифаҳо ва кори гурӯҳатро
              ба осонӣ идора намо.
            </p>
          </div>

          <p className="text-xs text-[#8A9B8D]">
            © 2026 TaskFlow
          </p>
        </div>

        {/* Right */}
        <div className="flex flex-col justify-center px-7 py-14 sm:px-14">
          <div className="mb-9">
            <span className="rounded-full bg-[#EAF2E8] px-4 py-2 text-xs font-semibold text-[#62836A]">
              ХУШ ОМАДЕД
            </span>

            <h2 className="mt-6 text-3xl font-bold text-[#26352B]">
              Ворид шудан
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Барои идома маълумоти худро ворид кунед.
            </p>
          </div>

          <form
            onSubmit={handleSubmit((values) => mutate(values))}
            className="space-y-5"
          >
            <div>
              <label className="mb-2 block text-sm font-medium text-[#405345]">
                Email
              </label>
              <input
                {...register("email")}
                type="email"
                autoComplete="email"
                placeholder="example@gmail.com"
                className="w-full rounded-xl border border-[#E1E9DF] bg-[#FAFCF9] px-4 py-4 text-sm outline-none transition focus:border-[#80A987] focus:ring-4 focus:ring-[#EAF2E8]"
              />
              {errors.email && (
                <p className="mt-2 text-xs text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#405345]">
                Парол
              </label>
              <input
                {...register("password")}
                type="password"
                autoComplete="current-password"
                placeholder="Пароли худро ворид кунед"
                className="w-full rounded-xl border border-[#E1E9DF] bg-[#FAFCF9] px-4 py-4 text-sm outline-none transition focus:border-[#80A987] focus:ring-4 focus:ring-[#EAF2E8]"
              />
              {errors.password && (
                <p className="mt-2 text-xs text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {getError(error)}
              </p>
            )}

            <button
              disabled={isPending}
              className="w-full rounded-xl bg-[#6B9B76] py-4 text-sm font-semibold text-white shadow-md shadow-green-100 transition hover:bg-[#527F5D] disabled:opacity-50"
            >
              {isPending ? "Интизор шавед..." : "Ворид шудан →"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            Аккаунт надоред?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#628C69] hover:underline"
            >
              Сабти ном
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
