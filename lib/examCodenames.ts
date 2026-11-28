export const MONTH_TO_DROP_NAME = {
  1: "Drop Jacobian", 2: "Drop Factorial", 3: "Drop Pi", 4: "Drop Axiom",
  5: "Drop Mean", 6: "Drop Juxtapose", 7: "Drop Jordan", 8: "Drop Axis",
  9: "Drop Sigma", 10: "Drop Octant", 11: "Drop Node", 12: "Drop Delta",
} as const;

export const BERRYPREP_RELEASE_MONTHS = [3, 5, 6, 8, 9, 10, 11, 12] as const;
export const ELITE_DROP = "Drop Elite Hard";
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function getDropCodename(month: number, year?: number): string {
  if (year !== undefined && (!Number.isInteger(year) || year < 2000 || year > 2099)) return "Drop Practice";
  return MONTH_TO_DROP_NAME[month as keyof typeof MONTH_TO_DROP_NAME] ?? "Drop Practice";
}

type DatedExam = { exam_year?: number | null; exam_month?: number | null; year?: number; month?: number };

export function sortExamsChronologically<T extends DatedExam>(exams: readonly T[], ordering: "asc" | "desc" = "asc"): T[] {
  const direction = ordering === "asc" ? 1 : -1;
  return [...exams].sort((a, b) => direction * (
    ((a.exam_year ?? a.year ?? 0) - (b.exam_year ?? b.year ?? 0)) ||
    ((a.exam_month ?? a.month ?? 0) - (b.exam_month ?? b.month ?? 0))
  ));
}

export function studyTitle(title: string, canonical?: string) {
  if (canonical) {
    const split = title.indexOf(" · Full adaptive test") >= 0 ? title.indexOf(" · Full adaptive test") : title.search(/ · Module [12]/);
    return split < 0 ? canonical : canonical + title.slice(split);
  }
  const edition = /^Drop (Asymptote|Nabla|[1-8])(?=$|[\s·:–-])/i.exec(title);
  if (edition) {
    const value = edition[1].toLowerCase();
    const index = value === "asymptote" ? 3 : value === "nabla" ? 6 : Number(value) - 1;
    return getDropCodename(BERRYPREP_RELEASE_MONTHS[index]) + title.slice(edition[0].length);
  }
  const legacy = /^(?:Drop\s+)?(January|February|March|April|May|June|July|August|September|October|November|December)(?:\s+(?:US|International))?(?:\s+(20\d{2}))?(?=$|[\s·:–-])/i.exec(title);
  if (!legacy) return title;
  const month = months.findIndex((value) => value.toLowerCase() === legacy[1].toLowerCase()) + 1;
  return getDropCodename(month, legacy[2] ? Number(legacy[2]) : undefined) + title.slice(legacy[0].length);
}
