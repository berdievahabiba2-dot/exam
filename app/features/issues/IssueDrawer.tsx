"use client";
import Link from "next/link";
import { useUI } from "@/store/ui";
import { useStates } from "@/features/states/hooks";
import { Comments } from "@/features/comments/Comments";
import { Attachments } from "@/features/attachments/Attachments";
import type { Priority } from "@/types/api";
import { PRIORITIES } from "./schema";
import { useDeleteIssue, useIssue, useUpdateIssue } from "./hooks";
export function IssueDrawer({ slug, pid }: { slug: string; pid: string }) {
  const { issueId, openIssue } = useUI();
  const { data: issue } = useIssue(slug, pid, issueId ?? "");
  const { data: states = [] } = useStates(slug, pid);
  const update = useUpdateIssue(slug, pid, issueId ?? "");
  const del = useDeleteIssue(slug, pid);
  if (!issueId) return null;
  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-black/30"
      onClick={() => openIssue(null)}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col gap-4 overflow-y-auto bg-white p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b pb-3">
          <Link
            href={`/${slug}/projects/${pid}/issues/${issueId}`}
            className="text-xs text-brand hover:underline"
          >
            {issue ? `#${issue.sequence_id}` : "Кушодани саҳифа"}
          </Link>
          <button onClick={() => openIssue(null)} className="btn-ghost px-2 py-1">✕</button>
        </div>
        {!issue ? (
          <p className="text-sm text-gray-500">Бор шуда истодааст…</p>
        ) : (
          <>
            <h2 className="text-lg font-semibold">{issue.title}</h2>
            {issue.description && <p className="text-sm text-gray-600">{issue.description}</p>}
            <div className="grid grid-cols-2 gap-2">
              <select
                value={issue.state_id}
                onChange={(e) => update.mutate({ state_id: e.target.value })}
                className="input"
              >
                {states.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
              <select
                value={issue.priority}
                onChange={(e) => update.mutate({ priority: e.target.value as Priority })}
                className="input"
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div className="border-t pt-4">
              <h3 className="mb-2 text-sm font-semibold">Файлҳо</h3>
              <Attachments slug={slug} pid={pid} issueId={issue.id} />
            </div>
            <div className="border-t pt-4">
              <h3 className="mb-2 text-sm font-semibold">Комментҳо</h3>
              <Comments slug={slug} pid={pid} issueId={issue.id} />
            </div>
            <div className="border-t pt-4">
              <button
                disabled={del.isPending}
                onClick={() => del.mutate(issue.id, { onSuccess: () => openIssue(null) })}
                className="btn bg-red-600"
              >
                Нест кардани вазифа
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
