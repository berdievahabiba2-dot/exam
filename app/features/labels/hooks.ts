import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Label } from "@/types/api";

export function useLabels(slug: string, pid: string) {
  return useQuery({
    queryKey: ["labels", slug, pid],
    queryFn: async () => {
      const res = await api.get<Label[]>(
        `/workspaces/${slug}/projects/${pid}/labels/`
      );

      return res.data;
    },
  });
}