import { ELITE_DROP, MONTH_TO_DROP_NAME } from "@/lib/examCodenames";

export function CollectionFilters({ drop, changeDrop }: { drop: string; changeDrop: (value: string) => void }) {
  return <div className="collection-filters">
    <label>Exam Drop<select value={drop} onChange={(event) => changeDrop(event.target.value)}><option value="">All Drops</option>{[...Object.values(MONTH_TO_DROP_NAME), ELITE_DROP].map((value) => <option key={value}>{value}</option>)}</select></label>
  </div>;
}
