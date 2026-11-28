import { estimatedScore } from "./progress";
import type { PublicQuestion } from "./question-types";
import type { Answer, Attempt, Progress } from "./study-types";

type LegacyState = { entries?: Record<string, Answer>; results?: Record<string, Answer["feedback"]>; index?: number };

function read(mode: "practice" | "mock", suffix: string): LegacyState | null {
  try {
    const state = JSON.parse(localStorage.getItem(`berryprep.session.v1.${mode}${suffix}`) ?? "null");
    return typeof state?.entries === "object" && state.entries !== null ? state as LegacyState : null;
  } catch { return null; }
}

export function recoverLegacyProgress(accountId: string | undefined, bank: PublicQuestion[], mock: PublicQuestion[]): Progress {
  const suffix = accountId ? `.${accountId}` : "";
  const practice = read("practice", suffix);
  const exam = read("mock", suffix);
  const attempts: Attempt[] = [];
  const results: Progress["results"] = [];
  const original = bank.filter(({ id }) => /^(alg|adv|data|geo)-[1-3]$/.test(id));

  if (practice) {
    for (const { id } of original) {
      const entry = practice.entries?.[id];
      if (entry?.response && entry.feedback) attempts.push({ id: `legacy-practice:${id}`, questionId: id, date: 0, response: entry.response, feedback: entry.feedback });
    }
  }

  if (exam?.results && typeof exam.results === "object") {
    const entries: Record<string, Answer> = {};
    const scored = mock.map((question) => {
      const response = exam.entries?.[question.id]?.response;
      const feedback = exam.results?.[question.id];
      if (response && feedback) {
        entries[question.id] = { response, feedback };
        attempts.push({ id: `legacy-mock:${question.id}`, questionId: question.id, date: 0, response, feedback });
      }
      return { question, correct: feedback?.isCorrect ?? false };
    });
    if (mock.length) results.push({
      id: "legacy-mock", title: "Original BerryPrep full test", ids: mock.map(({ id }) => id),
      entries, date: 0, seconds: 0, correct: scored.filter(({ correct }) => correct).length,
      score: estimatedScore(scored) ?? 200, test: true,
    });
  }

  const entries = Object.fromEntries(original.flatMap(({ id }) => {
    const entry = practice?.entries?.[id];
    return entry && (entry.response || entry.flagged) ? [[id, entry]] : [];
  }));
  const hasDraft = original.some(({ id }) => entries[id] && !entries[id].feedback);
  return { attempts, results, session: hasDraft ? {
    id: crypto.randomUUID(), title: "Saved practice", ids: original.map(({ id }) => id),
    index: Math.min(Math.max(practice?.index ?? 0, 0), original.length - 1), module: 1, minutes: 0,
    entries, started: Date.now(), scratch: "", reveal: "instant",
  } : undefined };
}
