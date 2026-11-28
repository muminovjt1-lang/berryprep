import { ELITE_DROP, MONTH_TO_DROP_NAME } from "@/lib/examCodenames";

export const sourceBooks = ["Mathbook v2.0", "Mathbook v3.0", "Hard Book v1.0"] as const;

export function CollectionFilters({ drop, source, changeDrop, changeSource }: { drop: string; source: string; changeDrop: (value: string) => void; changeSource: (value: string) => void }) {
  return <div className="collection-filters">
    <label>Exam Drop<select value={drop} onChange={(event) => changeDrop(event.target.value)}><option value="">All Drops</option>{[...Object.values(MONTH_TO_DROP_NAME), ELITE_DROP].map((value) => <option key={value}>{value}</option>)}</select></label>
    <label>Source collection<select value={source} onChange={(event) => changeSource(event.target.value)}><option value="">All Sources</option>{sourceBooks.map((value) => <option key={value}>{value}</option>)}</select></label>
  </div>;
}
