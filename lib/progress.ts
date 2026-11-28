import type { PublicQuestion } from "./question-types";
import { skillFor, skills } from "./skills";
import type { Attempt, Branch, Progress } from "./study-types";

export const emptyProgress: Progress = { attempts: [], results: [] };
export const personas = ["Score Climber", "CR7 Calculator", "Siuuu-per Mathematician", "Ronaldo Mentality", "CR7 Vector", "Goat of Geometry", "7-Factor Finisher", "CR7 Precision", "Clutch Equationist"];

export function dateKey(value: Date | number) {
  const date = typeof value === "number" ? new Date(value) : value;
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

export function monday(value: Date) {
  const date = new Date(value);
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - (date.getDay() + 6) % 7);
  return date;
}

export function weekDays(value: Date) {
  const first = monday(value);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(first);
    date.setDate(date.getDate() + index);
    return date;
  });
}

export function streak(attempts: Attempt[], now: Date) {
  const days = new Set(attempts.map((entry) => dateKey(entry.date)));
  const day = new Date(now);
  if (!days.has(dateKey(day))) day.setDate(day.getDate() - 1);
  let total = 0;
  while (days.has(dateKey(day))) {
    total++;
    day.setDate(day.getDate() - 1);
  }
  return { days, total };
}

export function summarize(attempts: Attempt[], catalog: Map<string, PublicQuestion>) {
  const bySkill = skills.map((skill) => ({ ...skill, total: 0, correct: 0, percent: 0 }));
  const byQuestion = new Map<string, { latest: Attempt; missed: number }>();
  let correct = 0;
  for (const entry of attempts) {
    const right = entry.feedback.isCorrect;
    if (right) correct++;
    const question = catalog.get(entry.questionId);
    if (question) {
      const skill = bySkill[skillFor(question.id, question.domain, question.subtopic)];
      if (skill) { skill.total++; if (right) skill.correct++; }
    }
    const previous = byQuestion.get(entry.questionId);
    const latest = !previous || entry.date >= previous.latest.date ? entry : previous.latest;
    byQuestion.set(entry.questionId, { latest, missed: (previous?.missed ?? 0) + (right ? 0 : 1) });
  }
  for (const skill of bySkill) skill.percent = skill.total ? Math.round(skill.correct / skill.total * 100) : 0;
  return { correct, percent: attempts.length ? Math.round(correct / attempts.length * 100) : 0, bySkill, byQuestion };
}

export function estimatedScore(items: { question: PublicQuestion; correct: boolean }[], branch?: Branch) {
  if (!items.length) return null;
  let value = 0;
  let weights = 0;
  for (const { question, correct } of items) {
    const weight = question.difficulty === "Hard" ? 1.25 : question.difficulty === "Medium" ? 1.1 : 1;
    weights += weight;
    if (correct) value += weight;
  }
  const scale = branch === "easy" ? 500 : 600;
  return Math.min(800, Math.max(200, Math.round((200 + scale * value / weights) / 10) * 10));
}

export function recentScore(attempts: Attempt[], catalog: Map<string, PublicQuestion>) {
  return estimatedScore(attempts.slice(-30).flatMap((entry) => {
    const question = catalog.get(entry.questionId);
    return question ? [{ question, correct: entry.feedback.isCorrect }] : [];
  }));
}

export function durationLabel(total: number) {
  return `${Math.floor(total / 60)}m ${String(total % 60).padStart(2, "0")}s`;
}
