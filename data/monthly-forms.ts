import "server-only";
import { type BookCandidate, bookCandidates } from "./extracted-books";
import { BERRYPREP_RELEASE_MONTHS, getDropCodename } from "@/lib/examCodenames";
import { domains } from "@/lib/question-types";

const sizes = [6, 7, 5, 4];

function overlaps(a: BookCandidate, b: BookCandidate) {
  if (a.fingerprint === b.fingerprint || a.shape === b.shape) return true;
  if (a.question.subtopic !== b.question.subtopic || a.words.size < 10 || b.words.size < 10) return false;
  const common = [...a.words].filter((word) => b.words.has(word)).length;
  return common / (a.words.size + b.words.size - common) >= .84;
}

function select(pool: BookCandidate[], used: BookCandidate[], track: "first" | "easy" | "hard") {
  const selected: BookCandidate[] = [];
  for (const [index, domain] of domains.entries()) {
    const spread = new Map<string, number>();
    const candidates = pool.filter(({ question }) => question.domain === domain);
    for (let count = 0; count < sizes[index]; count++) {
      const next = candidates.filter((candidate) => !used.some((existing) => overlaps(candidate, existing)) && !selected.some((existing) => overlaps(candidate, existing)))
        .sort((a, b) => {
          const topic = (spread.get(a.question.subtopic ?? "") ?? 0) - (spread.get(b.question.subtopic ?? "") ?? 0);
          const score = track === "hard" ? b.complexity - a.complexity : track === "easy" ? a.complexity - b.complexity :
            Math.abs(a.complexity - 11) - Math.abs(b.complexity - 11);
          return topic || score || a.question.id.localeCompare(b.question.id);
        })[0];
      if (!next) break;
      selected.push(next);
      const subtopic = next.question.subtopic ?? "";
      spread.set(subtopic, (spread.get(subtopic) ?? 0) + 1);
    }
  }
  // Interleave the four domains instead of bunching related items together.
  const groups = domains.map((domain) => selected.filter(({ question }) => question.domain === domain));
  const ordered = [];
  for (let i = 0; i < 7; i++) for (const group of groups) if (group[i]) ordered.push(group[i]);
  return ordered;
}

export const monthlyTestForms = BERRYPREP_RELEASE_MONTHS.flatMap((month, index) => {
  const pool = bookCandidates.filter(({ question }) => question.exam_month === month);
  if (pool.length < 44) return [];
  const first = select(pool, [], "first");
  const hard = select(pool, first, "hard");
  let easy = select(pool, [...first, ...hard], "easy");
  if (easy.length < 22) easy = select(pool, first, "easy");
  if ([first, hard, easy].some((module) => module.length !== 22)) return [];
  return [{
    id: `month-exam-${month}`, dropId: `drop-${index + 1}`, year: Math.max(...pool.map(({ question }) => question.exam_year ?? 0)),
    month, title: `${getDropCodename(month)} · Full test`, archived: false,
    first: first.map(({ question }) => question), hard: hard.map(({ question }) => question), easy: easy.map(({ question }) => question),
  }];
});
