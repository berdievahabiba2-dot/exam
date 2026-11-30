"use client";
import { useParams } from "next/navigation";
import { useUI } from "@/store/ui";
import { useStates } from "@/features/states/hooks";
import { FilterBar } from "@/features/issues/FilterBar";
import { IssueList } from "@/features/issues/IssueList";
import { IssueDrawer } from "@/features/issues/IssueDrawer";
import { CreateIssueModal } from "@/features/issues/CreateIssueModal";
export default function IssuesPage() {
  const { slug, pid } = useParams<{ slug: string; pid: string }>();
  const { data: states = [] } = useStates(slug, pid);
  const openModal = useUI((s) => s.openModal);
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Вазифаҳо</h1>
        <button onClick={() => openModal("create-issue")} className="btn">+ Вазифа</button>
      </div>
      <FilterBar states={states} />
      <IssueList slug={slug} pid={pid} />
      <IssueDrawer slug={slug} pid={pid} />
      <CreateIssueModal slug={slug} pid={pid} />
    </div>
  );
}
