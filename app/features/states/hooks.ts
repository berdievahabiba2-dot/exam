import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { State } from "@/types/api";

export function useStates(slug: string, pid: string) {
  return useQuery<State[]>({
    queryKey: ["states", slug, pid],
    queryFn: async () => {
      const res = await api.get<State[]>(
        `/workspaces/${slug}/projects/${pid}/states/`
      );

      return res.data;
    },
  });
}