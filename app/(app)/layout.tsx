"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/store/auth";
export default function AppLayout({ children }: { children: React.ReactNode }) {
  const token = useAuth((s) => s.accessToken);
  const router = useRouter();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready && !token) {
      router.replace("/login");
    }
  }, [ready, token, router]);
  if (!ready || !token) return null;
  return <>{children}</>;
}
