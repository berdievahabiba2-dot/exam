"use client";
import Link from "next/link";
import { useMe } from "@/features/profile/hooks";
import { useLogout } from "./hooks";
export function UserMenu() {
  const { data: me } = useMe();
  const logout = useLogout();
  return (
    <div className="flex items-center gap-3 text-sm">
      <Link href="/profile" className="hover:underline">
        {me?.display_name ?? "Профил"}
      </Link>
      <button onClick={() => logout.mutate()} disabled={logout.isPending} className="btn-ghost">
        Баромадан
      </button>
    </div>
  );
}
