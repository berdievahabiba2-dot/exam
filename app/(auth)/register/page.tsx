
"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  registerSchema,
  type RegisterForm,
} from "@/features/auth/schema";

import { useRegister } from "@/features/auth/hooks";
import { getError } from "@/lib/utils";

function RegisterForm() {
  const searchParams = useSearchParams();
  const invite = searchParams.get("invite") ?? undefined;

  const { mutate, isPending, error } = useRegister(invite);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F8F3] p-4">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-[0_15px_60px_rgba(40,70,40,0.08)] md:grid-cols-2">

        {/* Left side */}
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
                <div className="w-40 rounded-3xl bg-white p-6 shadow-lg">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#426B4B]">
                      My Team
                    </span>
                    <span className="h-3 w-3 rounded-full bg-[#8CAF91]" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="h-8 w-8 rounded-full bg-[#D6E7D3]" />
                      <span className="h-2 w-20 rounded-full bg-[#EAF2E8]" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-8 w-8 rounded-full bg-[#BBD5B9]" />
                      <span className="h-2 w-16 rounded-full bg-[#EAF2E8]" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-8 w-8 rounded-full bg-[#E3DCC8]" />
                      <span className="h-2 w-24 rounded-full bg-[#EAF2E8]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-bold leading-tight text-[#304B36]">
              Ба дастаи мо
              <br />
              ҳамроҳ шав!
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#718575]">
              Аккаунти худро соз ва тамоми лоиҳаҳоятро
              дар як ҷой идора намо.
            </p>
          </div>

          <p className="text-xs text-[#8A9B8D]">
            © 2026 TaskFlow
          </p>
        </div>

        {/* Right side */}
        <div className="flex flex-col justify-center px-7 py-12 sm:px-14">
          <div className="mb-8">
            <span className="rounded-full bg-[#EAF2E8] px-4 py-2 text-xs font-semibold text-[#62836A]">
              CREATE ACCOUNT
            </span>

            <h2 className="mt-6 text-3xl font-bold text-[#26352B]">
              Сабти ном
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Барои оғоз маълумоти худро ворид кунед.
            </p>
          </div>

          <form
            onSubmit={handleSubmit((values) => mutate(values))}
            className="space-y-5"
          >
            <div>
              <label className="mb-2 block text-sm font-medium text-[#405345]">
                Ному насаб
              </label>

              <input
                {...register("display_name")}
                autoComplete="name"
                placeholder="Номи худро нависед"
                className="w-full rounded-xl border border-[#E1E9DF] bg-[#FAFCF9] px-4 py-4 text-sm outline-none transition focus:border-[#80A987] focus:ring-4 focus:ring-[#EAF2E8]"
              />

              {errors.display_name && (
                <p className="mt-2 text-xs text-red-500">
                  {errors.display_name.message}
                </p>
              )}
            </div>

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
                autoComplete="new-password"
                placeholder="Пароли худро нависед"
                className="w-full rounded-xl border border-[#E1E9DF] bg-[#FAFCF9] px-4 py-4 text-sm outline-none transition focus:border-[#80A987] focus:ring-4 focus:ring-[#EAF2E8]"
              />

              {errors.password && (
                <p className="mt-2 text-xs text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                {getError(error)}
              </p>
            )}

            <button
              disabled={isPending}
              className="w-full rounded-xl bg-[#6B9B76] py-4 text-sm font-semibold text-white shadow-md shadow-green-100 transition hover:bg-[#527F5D] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? "Интизор шавед..." : "Сохтани аккаунт →"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            Аллакай аккаунт доред?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#628C69] hover:underline"
            >
              Даромадан
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F5F8F3] text-[#62836A]">
          Бор шуда истодааст...
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}
