
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { issuesUrl } from "@/features/issues/hooks";
import type { Issue, IssuePage } from "@/types/api";
const boardKey = (pid: string) => ["issues", pid, "board"] as const;
export function useBoardIssues(slug: string, pid: string) {
  return useQuery({
    queryKey: boardKey(pid),
    queryFn: async () => {
      const res = await api.get<IssuePage>(issuesUrl(slug, pid), {
        params: { limit: 100, sort_by: "sort_order" },
      });
      return res.data.data;
    },
  });
}
export function useMoveIssue(slug: string, pid: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, state_id }: { id: string; state_id: string }) =>
      api.patch(`${issuesUrl(slug, pid)}${id}`, { state_id }),
    onMutate: async ({ id, state_id }) => {
      await qc.cancelQueries({ queryKey: boardKey(pid) });
      const prev = qc.getQueryData<Issue[]>(boardKey(pid));
      qc.setQueryData<Issue[]>(boardKey(pid), (old = []) =>
        old.map((i) => (i.id === id ? { ...i, state_id } : i))
      );
      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      qc.setQueryData(boardKey(pid), ctx?.prev);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["issues", pid] });
    },
  });
}
