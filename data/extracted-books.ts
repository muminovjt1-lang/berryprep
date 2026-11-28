import "server-only";
import archive from "./mathbook-archive.json";
import layout from "./mathbook-layout.json";
import { bookQuestions as curated } from "./book-questions";
import { getDropCodename } from "@/lib/examCodenames";
import { domains, type Domain, type Question, type Difficulty, type QuestionPresentation } from "@/lib/question-types";

type ArchiveItem = {
  id: string; book: string; edition: string; page: number | null; item: number; group: string; domain: string;
  month: number | null; year: number | null; key: string | null; text: string | null; status: string;
  type: string | null; answers: string[]; fingerprint: string | null; shape: string | null; complexity: number; crop: string | null;
};

type LayoutRow = [QuestionPresentation["stem"], QuestionPresentation["choices"] | null, QuestionPresentation["optionMedia"] | null];
const layouts = layout as unknown as Record<string, LayoutRow | undefined>;
const custom = new Map(curated.map((question) => [question.id, question]));

export type BookCandidate = { question: Question; fingerprint: string; shape: string; complexity: number; words: Set<string> };
export const bookCandidates: BookCandidate[] = [];
for (const item of archive as ArchiveItem[]) {
  if (!item.crop || !item.page || !item.type || !item.answers.length || !item.fingerprint || !item.shape ||
      (item.status !== "ready" && item.status !== "curated")) continue;
  const domain = domains.find((value): value is Domain => value === item.domain);
  if (!domain) continue;
  const metadata = {
    id: item.id, domain, source_book: item.book, source_page: item.page, source_item: item.item, subtopic: item.group,
    exam_month: item.month ?? undefined, exam_year: item.year ?? undefined,
    drop_name: item.month ? getDropCodename(item.month, item.year ?? undefined) : "Drop Elite Hard",
  };
  const difficulty: Difficulty = item.edition === "hard" || item.complexity >= 18 ? "Hard" : item.complexity < 6 ? "Easy" : "Medium";
  const answer = item.answers[0];
  const description = `${item.book}, page ${item.page}, question ${item.item}.`;
  const native = layouts[item.id];
  const presentation = native ? { stem: native[0], choices: native[1] ?? undefined, optionMedia: native[2] ?? undefined } : undefined;
  const common = {
    ...metadata, difficulty, prompt: presentation?.stem.map((block) => typeof block === "string" ? block : block.alt).join(" ") || description, source_crop: item.crop, presentation,
    figure_alt: item.text?.replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").slice(0, 1500) || description,
    explanation: [`The published answer key lists ${item.type === "mcq" ? "choice " + item.key?.toUpperCase() : item.answers.map((value) => "$" + value + "$").join(" or ")}. ${description}`],
  };
  const edited = custom.get(item.id);
  const question: Question = edited ? { ...edited, ...metadata } : item.type === "mcq"
    ? { ...common, type: "mcq", answer: Number(answer), choices: ["Choice A", "Choice B", "Choice C", "Choice D"] }
    : { ...common, type: "spr", answer, accepted_answers: item.answers };
  const stem = item.text?.split(/\nA(?:\)|\.|\s)/, 1)[0] ?? "";
  const words = new Set(stem.toLowerCase().replace(/[\d.,]+/g, "#").match(/[a-z]+|#/g) ?? []);
  bookCandidates.push({ question, fingerprint: item.fingerprint, shape: item.shape, complexity: item.complexity, words });
}

export const extractedBookQuestions = bookCandidates.map(({ question }) => question);
