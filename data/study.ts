import "server-only";
import type { Question } from "@/lib/question-types";
import { questions } from "./questions";
import { makeSkillQuestions } from "./expanded";
import { bookQuestions } from "./book-questions";
import { extractedBookQuestions } from "./extracted-books";
import { monthlyTestForms } from "./monthly-forms";
import { BERRYPREP_RELEASE_MONTHS as releaseMonths, getDropCodename, sortExamsChronologically } from "@/lib/examCodenames";

const releaseYear = (index: number) => index < 4 ? 2025 : 2026;
const testDrops = [8, 7, 7, 4, 6, 5];

function mix(bank: Question[]) {
  return [...bank].sort((a, b) => {
    const hash = (id: string) => Array.from(id).reduce((value, char) => Math.imul(value ^ char.charCodeAt(0), 16777619), 2166136261);
    return (hash(a.id) >>> 0) - (hash(b.id) >>> 0);
  });
}

export const archivedTestForms = sortExamsChronologically(testDrops.map((drop, index) => {
  const id = `test-${index + 1}`;
  const year = releaseYear(drop - 1);
  const month = releaseMonths[drop - 1];
  const title = `${getDropCodename(month, year)} · Practice ${index === 2 ? 2 : 1}`;
  const bank = mix(makeSkillQuestions([index * 2 + 4, index * 2 + 5], `exam-${index + 1}`));
  const hard = bank.filter((item) => item.difficulty === "Hard");
  const easy = bank.filter((item) => item.difficulty === "Easy");
  const medium = bank.filter((item) => item.difficulty === "Medium");
  const first = mix([...easy.slice(0, 7), ...medium.slice(0, 9), ...hard.slice(0, 6)]);
  return {
    id, title, archived: true, dropId: `drop-${drop}`, year, month, first,
    hard: hard.slice(6, 28),
    easy: mix([...easy.slice(7, 19), ...medium.slice(9, 19)]),
  };
}), "asc");

export const testForms = [...monthlyTestForms, ...archivedTestForms];
export const basePracticeQuestions = [...questions, ...bookQuestions];
export const practiceQuestions = new Map([...basePracticeQuestions, ...extractedBookQuestions].map((question) => [question.id, question]));

export const drops = sortExamsChronologically(releaseMonths.map((month, pack) => {
  const sourced = extractedBookQuestions.filter((question) => question.exam_month === month);
  const year = sourced.length ? Math.max(...sourced.map((question) => question.exam_year ?? 0)) : releaseYear(pack);
  const title = getDropCodename(month);
  return { id: `drop-${pack + 1}`, title, codename: title.slice(5), year, month, ids: sourced.map(({ id }) => id) };
}), "desc").sort((a, b) => b.month - a.month);

export const bonusSets = [
  { id: "desmos", title: "Desmos Hacks & Shortcuts", detail: "Practice intersections, equivalent expressions, and graph-based checks.", filter: (q: Question) => ["Algebra", "Advanced Math"].includes(q.domain) && q.difficulty === "Medium" },
  { id: "hard", title: "Hardest Module 2 Traps", detail: "Work through tougher modeling, algebra, and geometry questions.", filter: (q: Question) => q.difficulty === "Hard" },
  { id: "geometry", title: "Geometry & Circle Theorems", detail: "Review angles, similarity, circles, and right-triangle ratios.", filter: (q: Question) => q.domain === "Geometry & Trigonometry" },
].map(({ filter, ...set }) => ({ ...set, ids: questions.filter(filter).slice(0, 14).map(({ id }) => id) }));
