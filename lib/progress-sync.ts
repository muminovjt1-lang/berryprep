import type { Progress, Session } from "./study-types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function identified(value: unknown): value is Record<string, unknown> & { id: string } {
  return isRecord(value) && typeof value.id === "string" && value.id.length <= 160;
}
function sessionShape(value: unknown): value is Session {
  return identified(value) && isRecord(value) && Array.isArray(value.ids) && value.ids.every((id) => typeof id === "string") &&
    typeof value.title === "string" && Number.isInteger(value.index) && isRecord(value.entries);
}

export function validProgress(value: unknown): value is Progress {
  if (!isRecord(value) || !Array.isArray(value.attempts) || value.attempts.length > 1600 ||
      !Array.isArray(value.results) || value.results.length > 60) return false;
  if (!value.attempts.every((item) => identified(item) && isRecord(item) && typeof item.questionId === "string" &&
      typeof item.response === "string" && Number.isFinite(item.date) && isRecord(item.feedback) && typeof item.feedback.isCorrect === "boolean")) return false;
  if (!value.results.every((item) => identified(item) && isRecord(item) && Array.isArray(item.ids) && item.ids.length > 0 &&
      item.ids.every((id) => typeof id === "string") && typeof item.title === "string" && Number.isFinite(item.date) && isRecord(item.entries))) return false;
  if (value.session !== undefined && !sessionShape(value.session)) return false;
  if (value.drafts !== undefined && (!isRecord(value.drafts) || Object.keys(value.drafts).length > 12 ||
      !Object.values(value.drafts).every(sessionShape))) return false;
  return value.updatedAt === undefined || (typeof value.updatedAt === "number" && Number.isFinite(value.updatedAt) && value.updatedAt >= 0);
}

export function mergeProgress(local: Progress, remote: Progress): Progress {
  const localLatest = (local.updatedAt ?? 0) >= (remote.updatedAt ?? 0);
  const [previous, latest] = localLatest ? [remote, local] : [local, remote];
  const attempts = new Map([...previous.attempts, ...latest.attempts].map((entry) => [entry.id, entry]));
  const results = new Map([...previous.results, ...latest.results].map((entry) => [entry.id, entry]));
  const drafts = new Map<string, Session>();
  for (const entry of [...Object.values(previous.drafts ?? {}), previous.session, ...Object.values(latest.drafts ?? {}), latest.session]) {
    if (entry && !results.has(entry.id)) drafts.set(entry.id, entry);
  }
  const session = latest.session && drafts.get(latest.session.id);
  if (session) drafts.delete(session.id);
  return {
    attempts: [...attempts.values()].sort((a, b) => a.date - b.date).slice(-1600),
    results: [...results.values()].sort((a, b) => b.date - a.date).slice(0, 60),
    session, drafts: Object.fromEntries([...drafts].slice(-12)), updatedAt: latest.updatedAt ?? 0,
  };
}
