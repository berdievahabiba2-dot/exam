
"use client";
import type { State } from "@/types/api";
import { useFilters } from "./filters";
import { PRIORITIES } from "./schema";
export function FilterBar({ states }: { states: State[] }) {
  const { filters, setFilter, clear } = useFilters();
  function onSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFilter("search", String(new FormData(e.currentTarget).get("q") ?? ""));
  }
  return (
    <div className="flex flex-wrap gap-2">
      <form onSubmit={onSearch}>
        <input name="q" defaultValue={filters.search} placeholder="Ҷустуҷӯ…" className="input" />
      </form>
      <select
        value={filters.state ?? ""}
        onChange={(e) => setFilter("state", e.target.value)}
        className="input w-auto"
      >
        <option value="">Ҳама статусҳо</option>
        {states.map((s) => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>
      <select
        value={filters.priority ?? ""}
        onChange={(e) => setFilter("priority", e.target.value)}
        className="input w-auto"
      >
        <option value="">Ҳама приоритетҳо</option>
        {PRIORITIES.map((p) => (
          <option key={p} value={p}>{p}</option>
        ))}
      </select>
      <select
        value={filters.group_by ?? ""}
        onChange={(e) => setFilter("group_by", e.target.value)}
        className="input w-auto"
      >
        <option value="">Бе гурӯҳ</option>
        <option value="state">Аз рӯи статус</option>
        <option value="priority">Аз рӯи приоритет</option>
        <option value="assignee">Аз рӯи иҷрокунанда</option>
      </select>
      <button onClick={clear} className="btn-ghost">Тоза кардан</button>
    </div>
  );
}
