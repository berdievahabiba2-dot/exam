
"use client";
import { useInfiniteQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import type { IssuePage } from "@/types/api";
import { issuesUrl } from "./hooks";
export function useFilters() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const filters = Object.fromEntries(params);
  function setFilter(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname);
  }
  const clear = () => router.replace(pathname);
  return { filters, setFilter, clear };
}
export function useIssues(slug: string, pid: string) {
  const { filters } = useFilters();
  return useInfiniteQuery({
    queryKey: ["issues", pid, filters],
    queryFn: ({ pageParam }) =>
      api
        .get<IssuePage>(issuesUrl(slug, pid), {
          params: { ...filters, cursor: pageParam },
        })
        .then((r) => r.data),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) => last.next_cursor ?? undefined,
  });
}
