
"use client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useStates } from "@/features/states/hooks";
import { Comments } from "@/features/comments/Comments";
import { Attachments } from "@/features/attachments/Attachments";
import { PRIORITIES } from "@/features/issues/schema";
import { useDeleteIssue, useIssue, useUpdateIssue } from "@/features/issues/hooks";
import type { Priority } from "@/types/api";
export default function IssueDetailPage() {
  const { slug, pid, id } = useParams<{ slug: string; pid: string; id: string }>();
  const router = useRouter();
  const { data: issue, isLoading } = useIssue(slug, pid, id);
  const { data: states = [] } = useStates(slug, pid);
  const update = useUpdateIssue(slug, pid, id);
  const del = useDeleteIssue(slug, pid);
  if (isLoading) return <p>Бор шуда истодааст…</p>;
  if (!issue) return <p>Вазифа ёфт нашуд.</p>;
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <Link href={`/${slug}/projects/${pid}/issues`} className="text-xs text-gray-500 hover:underline">
          ← Бозгашт ба вазифаҳо
        </Link>
        <h1 className="mt-1 text-xl font-semibold">
          <span className="mr-2 text-gray-400">#{issue.sequence_id}</span>
          {issue.title}
        </h1>
        {issue.description && <p className="mt-2 text-sm text-gray-600">{issue.description}</p>}
      </div>
      <div className="grid max-w-md grid-cols-2 gap-2">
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
      <section className="border-t pt-4">
        <h2 className="mb-2 font-semibold">Файлҳо</h2>
        <Attachments slug={slug} pid={pid} issueId={issue.id} />
      </section>
      <section className="border-t pt-4">
        <h2 className="mb-2 font-semibold">Комментҳо</h2>
        <Comments slug={slug} pid={pid} issueId={issue.id} />
      </section>
      <section className="border-t pt-4">
        <button
          disabled={del.isPending}
          onClick={() =>
            del.mutate(issue.id, { onSuccess: () => router.replace(`/${slug}/projects/${pid}/issues`) })
          }
          className="btn bg-red-600"
        >
          Нест кардани вазифа
        </button>
      </section>
    </div>
  );
}
