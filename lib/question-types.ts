import type { Graph } from "./figures";

export const domains = [
  "Algebra",
  "Advanced Math",
  "Problem-Solving & Data Analysis",
  "Geometry & Trigonometry",
] as const;

export type Domain = (typeof domains)[number];
export const difficulties = ["Easy", "Medium", "Hard"] as const;
export type Difficulty = (typeof difficulties)[number];

export type QuestionImage = { image: string; alt: string; zoom?: boolean };
export type QuestionPresentation = {
  stem: (string | QuestionImage)[];
  choices?: [string, string, string, string];
  optionMedia?: Partial<Record<number, QuestionImage>>;
};

type CommonQuestion = {
  id: string;
  domain: Domain;
  difficulty: Difficulty;
  prompt: string;
  explanation: string[];
  drop_name?: string;
  exam_month?: number;
  exam_year?: number;
  subtopic?: string;
  source_book?: string;
  source_crop?: string;
  presentation?: QuestionPresentation;
  accepted_answers?: string[];
  source_page?: number;
  source_item?: number;
  diagram?: "triangle" | "circle" | "linear-graph";
  image_url?: string;
  figure_alt?: string;
  graph?: Graph;
};

export type Question = CommonQuestion & (
  | { type: "mcq"; choices: [string, string, string, string]; answer: number }
  | { type: "spr"; answer: string }
);

export type PublicQuestion = Omit<CommonQuestion, "explanation" | "accepted_answers"> & (
  | { type: "mcq"; choices: [string, string, string, string] }
  | { type: "spr" }
);

export type Feedback = {
  isCorrect: boolean;
  answer: string | number;
  explanation: string[];
};

export const MOCK_MINUTES_PER_MODULE = 35;

export function publicQuestion(question: Question): PublicQuestion {
  const { id, domain, difficulty, type, prompt, diagram, image_url, figure_alt, graph, drop_name, exam_month, exam_year, subtopic, source_book, source_crop, source_page, source_item, presentation } = question;
  const shared = { id, domain, difficulty, prompt, diagram, image_url, figure_alt, graph, drop_name, exam_month, exam_year, subtopic, source_book, source_crop, source_page, source_item, presentation };
  return type === "mcq" ? { ...shared, type, choices: presentation?.choices ?? question.choices } : { ...shared, type };
}
