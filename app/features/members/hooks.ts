
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Member } from "@/types/api";

export function useProjectMembers(slug: string, pid: string) {
  return useQuery({
    queryKey: ["members", slug, pid],
    queryFn: async () => {
      const res = await api.get<Member[]>(
        `/workspaces/${slug}/projects/${pid}/members/`
      );

      return res.data;
    },
  });
}
