export type StudyGoal = { targetScore: number; examDate: string | null };
export const targetScores = Array.from({ length: 21 }, (_, index) => 600 + index * 10);
export const examDates = ["2026-12-05", "2027-03-06", "2027-05-01", "2027-06-05"] as const;

export function isExamDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^20\d{2}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function isStudyGoal(value: unknown): value is StudyGoal {
  if (!value || typeof value !== "object" || !("targetScore" in value) || !("examDate" in value)) return false;
  return typeof value.targetScore === "number" && targetScores.includes(value.targetScore) &&
    (value.examDate === null || isExamDate(value.examDate));
}

export function daysToExam(date: string, now = new Date()) {
  const today = Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tashkent", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  return Math.round((Date.parse(date + "T00:00:00Z") - Date.parse(today + "T00:00:00Z")) / 86400000);
}
