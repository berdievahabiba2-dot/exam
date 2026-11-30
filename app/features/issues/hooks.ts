
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toIso } from "@/lib/utils";
import type { Issue } from "@/types/api";
import type { IssueForm } from "./schema";
export const issuesUrl = (slug: string, pid: string) =>
  `/workspaces/${slug}/projects/${pid}/issues/`;
export function useIssue(slug: string, pid: string, id: string) {
  return useQuery({
    queryKey: ["issue", id],
    queryFn: () => api.get<Issue>(issuesUrl(slug, pid) + id).then((r) => r.data),
    enabled: !!id,
  });
}
export function useCreateIssue(slug: string, pid: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: IssueForm) =>
      api.post(issuesUrl(slug, pid), {
        ...v,
        due_date: toIso(v.due_date),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["issues", pid] }),
  });
}
export function useUpdateIssue(slug: string, pid: string, id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: Partial<IssueForm>) =>
      api.patch(issuesUrl(slug, pid) + id, {
        ...v,
        ...(v.due_date !== undefined ? { due_date: toIso(v.due_date) } : {}),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["issue", id] });
      qc.invalidateQueries({ queryKey: ["issues", pid] });
    },
  });
}
export function useDeleteIssue(slug: string, pid: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete(issuesUrl(slug, pid) + id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["issues", pid] }),
  });
}
export function useToggleAssignee(slug: string, pid: string, id: string) {
  const qc = useQueryClient();
  const url = `${issuesUrl(slug, pid)}${id}/assignees`;
  return useMutation({
    mutationFn: ({ userId, add }: { userId: string; add: boolean }) =>
      add ? api.post(url, { user_id: userId }) : api.delete(`${url}/${userId}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["issue", id] });
      qc.invalidateQueries({ queryKey: ["issues", pid] });
    },
  });
}
export function useToggleLabel(slug: string, pid: string, id: string) {
  const qc = useQueryClient();
  const url = `${issuesUrl(slug, pid)}${id}/labels`;
  return useMutation({
    mutationFn: ({ labelId, add }: { labelId: string; add: boolean }) =>
      add ? api.post(url, { label_id: labelId }) : api.delete(`${url}/${labelId}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["issue", id] });
      qc.invalidateQueries({ queryKey: ["issues", pid] });
    },
  });
}
