
"use client";

import { useUI } from "@/store/ui";
import type { Issue } from "@/types/api";
import { useIssues } from "./filters";

export function IssueList({
  slug,
  pid,
}: {
  slug: string;
  pid: string;
}) {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useIssues(slug, pid);

  const openIssue = useUI((s) => s.openIssue);

  if (isLoading) {
    return (
      <p className="rounded-xl bg-sky-50 p-5 text-center text-sky-600">
        Бор шуда истодааст...
      </p>
    );
  }

  const issues: Issue[] = [];

  for (const page of data?.pages ?? []) {
    issues.push(...page.data);
  }

  if (issues.length === 0) {
    return (
      <div className="rounded-2xl border border-pink-100 bg-rose-50 p-8 text-center text-pink-500">
        Вазифа ёфт нашуд 🌸
      </div>
    );
  }

  return (
    <div className="space-y-3 rounded-2xl bg-gradient-to-br from-rose-50 via-white to-sky-50 p-4">

      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-slate-700">
          Ҳамаи вазифаҳо
        </h2>

        <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-600">
          {issues.length} вазифа
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-pink-100 bg-white">

        {issues.map((i) => (
          <button
            key={i.id}
            onClick={() => openIssue(i.id)}
            className="flex w-full items-center gap-3 border-b border-pink-50 px-4 py-4 text-left text-sm transition hover:bg-rose-50 last:border-0"
          >
            <span className="rounded-lg bg-sky-50 px-2 py-1 text-xs font-medium text-sky-600">
              #{i.sequence_id}
            </span>

            <span className="flex-1 font-medium text-slate-700">
              {i.title}
            </span>

            <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold uppercase text-pink-600">
              {i.priority}
            </span>
          </button>
        ))}

      </div>

      {hasNextPage && (
        <button
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
          className="w-full rounded-xl bg-sky-100 py-3 text-sm font-semibold text-sky-700 transition hover:bg-sky-200 disabled:opacity-50"
        >
          {isFetchingNextPage ? "Бор шуда истодааст..." : "Боз дидан"}
        </button>
      )}

    </div>
  );
}
