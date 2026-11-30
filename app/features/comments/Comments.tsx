
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/store/auth";
import {
  useAddComment,
  useComments,
  useDeleteComment,
} from "./hooks";

const schema = z.object({
  body: z.string().min(1),
});

type Props = {
  slug: string;
  pid: string;
  issueId: string;
};

export function Comments({ slug, pid, issueId }: Props) {
  const { data: comments = [] } = useComments(slug, pid, issueId);
  const add = useAddComment(slug, pid, issueId);
  const remove = useDeleteComment(slug, pid, issueId);
  const me = useAuth((s) => s.user);

  const { register, handleSubmit, reset } = useForm<{ body: string }>({
    resolver: zodResolver(schema),
  });

  return (
    <div className="space-y-4 rounded-2xl bg-gradient-to-br from-rose-50 to-sky-50 p-4">

      <h3 className="font-semibold text-slate-700">
        Шарҳҳо
      </h3>

      {comments.map((c) => (
        <div
          key={c.id}
          className="space-y-2 rounded-xl border border-pink-100 bg-white p-4 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 font-semibold text-sky-600">
              {c.author.display_name.charAt(0)}
            </div>

            <b className="text-sm text-slate-700">
              {c.author.display_name}
            </b>
          </div>

          {c.deleted_at ? (
            <p className="text-sm italic text-slate-400">
              Коммент нест карда шуд
            </p>
          ) : (
            <p className="text-sm text-slate-600">
              {c.body}
            </p>
          )}

          {c.author.id === me?.id && !c.deleted_at && (
            <button
              onClick={() => remove.mutate(c.id)}
              disabled={remove.isPending}
              className="text-xs font-medium text-pink-500 hover:text-pink-700 disabled:opacity-50"
            >
              Нест кардан
            </button>
          )}
        </div>
      ))}

      <form
        onSubmit={handleSubmit((v) =>
          add.mutate(v.body, {
            onSuccess: () => reset(),
          })
        )}
        className="flex gap-2"
      >
        <input
          {...register("body")}
          placeholder="Коммент нависед..."
          className="min-w-0 flex-1 rounded-xl border border-sky-100 bg-white px-3 py-3 text-sm outline-none focus:border-pink-300 focus:ring-2 focus:ring-pink-100"
        />

        <button
          disabled={add.isPending}
          className="rounded-xl bg-pink-300 px-4 py-2 text-sm font-semibold text-white transition hover:bg-pink-400 disabled:opacity-50"
        >
          {add.isPending ? "..." : "Фиристодан"}
        </button>
      </form>

    </div>
  );
}
