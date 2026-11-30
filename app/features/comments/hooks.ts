
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { issuesUrl } from "@/features/issues/hooks";
import type { IssueComment } from "@/types/api";
const url = (slug: string, pid: string, id: string) =>
  `${issuesUrl(slug, pid)}${id}/comments/`;
export function useComments(slug: string, pid: string, id: string) {
  return useQuery({
    queryKey: ["comments", id],
    queryFn: () => api.get<IssueComment[]>(url(slug, pid, id)).then((r) => r.data),
  });
}
export function useAddComment(slug: string, pid: string, id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: string) => api.post(url(slug, pid, id), { body }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["comments", id] }),
  });
}
export function useEditComment(slug: string, pid: string, id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ commentId, body }: { commentId: string; body: string }) =>
      api.patch(url(slug, pid, id) + commentId, { body }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["comments", id] }),
  });
}
export function useDeleteComment(slug: string, pid: string, id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (commentId: string) => api.delete(url(slug, pid, id) + commentId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["comments", id] }),
  });
}
export function useActivity(slug: string, pid: string, id: string) {
  return useQuery({
    queryKey: ["activity", id],
    queryFn: () =>
      api.get(`${issuesUrl(slug, pid)}${id}/activity/`).then((r) => r.data.data),
  });
}
