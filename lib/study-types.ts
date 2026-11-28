import type { Feedback, PublicQuestion } from "./question-types";

export const formats = ["adaptive", "first", "hard", "easy"] as const;
export type Format = typeof formats[number];
export type Branch = "hard" | "easy";
export type TestForm = { id: string; title: string; dropId: string; archived?: boolean; year: number; month: number; first: PublicQuestion[]; hard: PublicQuestion[]; easy: PublicQuestion[] };
export type Attempt = { id: string; questionId: string; response: string; feedback: Feedback; date: number };
export type Highlight = { start: number; end: number; text: string };
export type Answer = { highlights?: Highlight[]; notes?: string; response?: string; flagged?: boolean; eliminated?: number[]; feedback?: Feedback; requestId?: string; seconds?: number };
export type Session = {
  id: string; title: string; source?: string; test?: string; format?: Format; branch?: Branch;
  ids: string[]; index: number; module: number; minutes: number; remaining?: number; deadline?: number;
  reveal: "instant" | "end"; entries: Record<string, Answer>; started: number; scratch: string;
};
export type Result = {
  id: string; title: string; ids: string[]; entries: Record<string, Answer>;
  startIndex?: number; date: number; seconds: number; correct: number; score: number; test: boolean; route?: Branch; formId?: string; format?: Format;
};
export type Progress = { attempts: Attempt[]; results: Result[]; session?: Session; drafts?: Record<string, Session>; updatedAt?: number };
