
"use client";

import {
  DndContext,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";

import { useStates } from "@/features/states/hooks";
import { useUI } from "@/store/ui";
import type { Issue, State } from "@/types/api";
import { useBoardIssues, useMoveIssue } from "./hooks";

export function Board({ slug, pid }: { slug: string; pid: string }) {
  const { data: states = [] } = useStates(slug, pid);
  const { data: issues = [] } = useBoardIssues(slug, pid);
  const move = useMoveIssue(slug, pid);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  const byState: Record<string, Issue[]> = {};

  for (const issue of issues) {
    if (!byState[issue.state_id]) byState[issue.state_id] = [];
    byState[issue.state_id].push(issue);
  }

  function onDragEnd({ active, over }: DragEndEvent) {
    if (over && active.data.current?.stateId !== over.id) {
      move.mutate({
        id: String(active.id),
        state_id: String(over.id),
      });
    }
  }

  return (
    <div className="min-h-screen rounded-2xl bg-gradient-to-br from-rose-50 via-white to-sky-50 p-5">

      <div className="mb-6">
        <p className="text-sm text-slate-400">Workspace / Project</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-700">
          My Board
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage your tasks in one place
        </p>
      </div>

      <DndContext sensors={sensors} onDragEnd={onDragEnd}>
        <div className="flex gap-5 overflow-x-auto pb-4">
          {states.map((s) => (
            <Column
              key={s.id}
              state={s}
              issues={byState[s.id] ?? []}
            />
          ))}
        </div>
      </DndContext>
    </div>
  );
}

function Column({
  state,
  issues,
}: {
  state: State;
  issues: Issue[];
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: state.id,
  });

  return (
    <div
      ref={setNodeRef}
      className={`w-72 shrink-0 rounded-2xl border p-4 transition-all ${
        isOver
          ? "border-pink-300 bg-pink-100/70"
          : "border-sky-100 bg-white/80"
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold text-slate-700">
          {state.name}
        </h3>

        <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-600">
          {issues.length}
        </span>
      </div>

      <div className="space-y-3">
        {issues.map((i) => (
          <Card key={i.id} issue={i} />
        ))}
      </div>
    </div>
  );
}

function Card({ issue }: { issue: Issue }) {
  const openIssue = useUI((s) => s.openIssue);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
  } = useDraggable({
    id: issue.id,
    data: { stateId: issue.state_id },
  });

  const style = transform
    ? {
        transform: `translate(${transform.x}px, ${transform.y}px)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      onClick={() => openIssue(issue.id)}
      className="cursor-grab rounded-xl border border-pink-100 bg-white p-4 text-sm text-slate-700 shadow-sm transition-all hover:-translate-y-1 hover:border-sky-200 hover:shadow-md active:cursor-grabbing"
    >
      <p className="font-medium">{issue.title}</p>
    </div>
  );
}
