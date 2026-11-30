
"use client";
import { useParams } from "next/navigation";
import { useUI } from "@/store/ui";
import { Board } from "@/features/board/Board";
import { IssueDrawer } from "@/features/issues/IssueDrawer";
import { CreateIssueModal } from "@/features/issues/CreateIssueModal";
export default function BoardPage() {
  const { slug, pid } = useParams<{ slug: string; pid: string }>();
  const openModal = useUI((s) => s.openModal);
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Board</h1>
        <button onClick={() => openModal("create-issue")} className="btn">+ Вазифа</button>
      </div>
      <Board slug={slug} pid={pid} />
      <IssueDrawer slug={slug} pid={pid} />
      <CreateIssueModal slug={slug} pid={pid} />
    </div>
  );
}
