import type { Domain } from "./question-types";

export type Inspector = {
  profile: {
    id: string; full_name: string; email: string; role: "student" | "admin"; created_at: string;
    last_active: string | null; email_confirmed_at: string | null; last_sign_in_at: string | null;
  };
  domains: { domain: Domain; solved: number; correct: number }[];
  attempts: {
    id: number; question_id: string; domain: Domain; response: string; correct_answer: string | null;
    is_correct: boolean; time_spent_seconds: number; created_at: string; type: "mcq" | "spr" | null;
  }[];
  total: number;
  page_size: number;
};

export const identifier = /^[a-z0-9][a-z0-9_-]{0,79}$/i;
export const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
