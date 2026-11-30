
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "@/components/ui/Modal";
import { useUI } from "@/store/ui";
import { getError } from "@/lib/utils";
import { useStates } from "@/features/states/hooks";
import { useLabels } from "@/features/labels/hooks";
import { useProjectMembers } from "@/features/members/hooks";
import { issueSchema, PRIORITIES, type IssueForm } from "./schema";
import { useCreateIssue } from "./hooks";
export function CreateIssueModal({ slug, pid }: { slug: string; pid: string }) {
  const { data: states = [] } = useStates(slug, pid);
  const { data: labels = [] } = useLabels(slug, pid);
  const { data: members = [] } = useProjectMembers(slug, pid);
  const closeModal = useUI((s) => s.closeModal);
  const create = useCreateIssue(slug, pid);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<IssueForm>({
    resolver: zodResolver(issueSchema),
    defaultValues: { priority: "none" },
  });
  const onSubmit = (v: IssueForm) =>
    create.mutate(v, {
      onSuccess: () => {
        reset({ priority: "none" });
        closeModal();
      },
    });
  return (
    <Modal name="create-issue" title="Вазифаи нав">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input {...register("title")} placeholder="Сарлавҳа" className="input" />
        <p className="error">{errors.title?.message}</p>
        <textarea {...register("description")} placeholder="Тавсиф" className="input" rows={3} />
        <select {...register("state_id")} className="input">
          <option value="">Статус…</option>
          {states.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <p className="error">{errors.state_id?.message}</p>
        <select {...register("priority")} className="input">
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        {members.length > 0 && (
          <select multiple {...register("assignee_ids")} className="input">
            {members.map((m) => (
              <option key={m.user_id} value={m.user_id}>{m.user.display_name}</option>
            ))}
          </select>
        )}
        {labels.length > 0 && (
          <select multiple {...register("label_ids")} className="input">
            {labels.map((l) => (
              <option key={l.id} value={l.id}>{l.name}</option>
            ))}
          </select>
        )}
        <input type="date" {...register("due_date")} className="input" />
        <p className="error">{getError(create.error)}</p>
        <button disabled={create.isPending} className="btn">Сохтан</button>
      </form>
    </Modal>
  );
}
