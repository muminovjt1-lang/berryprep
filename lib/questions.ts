import { ELITE_DROP, getDropCodename } from "@/lib/examCodenames";
import { difficulties, domains, type Question } from "@/lib/question-types";
import { graphConfig, imageSource } from "@/lib/figures";
import katex from "katex";

export const mathPattern = /((?<!\\)\$\$[\s\S]+?(?<!\\)\$\$|(?<!\\)\$(?:\\.|[^$\n])+?(?<!\\)\$)/g;
export const normalizeMath = (input: string) => input.replace(/\\\[([\s\S]+?)\\\]/g, (_, math: string) => "$$" + math + "$$").replace(/\\\(([^\n]+?)\\\)/g, (_, math: string) => "$" + math + "$");

export function numericValue(input: string): number | null {
  const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;
  const parts = input.trim().split("/").map((part) => part.trim());
  if (parts.length > 2 || parts.some((part) => !decimal.test(part))) return null;
  const value = parts.length === 2 ? Number(parts[0]) / Number(parts[1]) : Number(parts[0]);
  return Number.isFinite(value) ? value : null;
}

export function isCorrect(question: Question, response: string): boolean {
  if (question.type === "mcq") return response === String(question.answer);
  const value = numericValue(response);
  if (value === null) return false;
  return [question.answer, ...(question.accepted_answers ?? [])].some((answer) => matchesNumeric(value, response, answer));
}

function matchesNumeric(value: number, response: string, answer: string) {
  const expected = numericValue(answer);
  if (expected === null) return false;
  if (Math.abs(value - expected) <= Number.EPSILON * 8 * Math.max(Math.abs(value), Math.abs(expected))) return true;
  const normalized = response.trim().replace(/^\+/, "");
  if (!/^-?(?:\d*\.\d+)$/.test(normalized)) return false;
  const characters = expected < 0 ? 6 : 5;
  if (normalized.length !== characters) return false;
  const scale = 10 ** normalized.split(".")[1].length;
  return Math.trunc(expected * scale) / scale === value || Math.round(expected * scale) / scale === value;
}

function plainObject(input: unknown): input is Record<string, unknown> {
  return typeof input === "object" && input !== null && !Array.isArray(input);
}

function mathText(input: unknown): input is string {
  if (typeof input !== "string" || !input.trim() || input.length > 3000) return false;
  const parts = normalizeMath(input).split(mathPattern);
  try {
    return parts.every((part, index) => {
      if (index % 2 === 0) return !part.replaceAll("\\$", "").includes("$") && !/<\/?[a-z!]/i.test(part);
      const delimiter = part.startsWith("$$") ? 2 : 1;
      const formula = part.slice(delimiter, -delimiter);
      if (/\\(?:href|url|includegraphics|htmlClass|htmlId|htmlStyle|htmlData)\b/.test(formula)) return false;
      katex.renderToString(formula, { maxExpand: 200, maxSize: 20, trust: false, throwOnError: true });
      return true;
    });
  } catch {
    return false;
  }
}

export function parseQuestions(source: string, reservedIds: Iterable<string> = []): Question[] {
  if (source.length > 600_000) throw new Error("Import must be 600,000 characters or fewer.");
  let value: unknown;
  try { value = JSON.parse(source); } catch { throw new Error("Invalid JSON. Check quotes, commas, and brackets."); }
  if (!Array.isArray(value) || value.length > 250) throw new Error("Use a JSON array with up to 250 questions.");
  const seen = new Set(reservedIds);
  return value.map((entry: unknown, index) => {
    const invalid = (message: string): never => { throw new Error(`Question ${index + 1}. ${message}`); };
    if (!plainObject(entry)) return invalid("Use a JSON object.");
    const { id, domain, difficulty, type, prompt, explanation, answer, choices, diagram } = entry;
    if (typeof id !== "string" || !/^[a-z0-9][a-z0-9_-]{0,79}$/i.test(id)) return invalid("Use a unique id with letters, numbers, dashes, or underscores.");
    if (id in Object.prototype || /^(mock|exam)-/i.test(id) || seen.has(id)) return invalid(`The id “${id}” is already in use.`);
    seen.add(id);
    if (!domains.some((item) => item === domain)) return invalid("Choose a valid SAT Math domain.");
    if (!difficulties.some((item) => item === difficulty)) return invalid("Difficulty must be Easy, Medium, or Hard.");
    if (!mathText(prompt)) return invalid("Add a prompt with valid math and matching dollar delimiters.");
    if (!Array.isArray(explanation) || explanation.length < 1 || explanation.length > 12 || !explanation.every(mathText)) return invalid("Add 1 to 12 explanation steps with valid math.");
    if (diagram !== undefined && diagram !== "triangle" && diagram !== "circle" && diagram !== "linear-graph") return invalid("Use a supported diagram key or omit diagram.");
    const image = imageSource(entry.image_url);
    const graph = graphConfig(entry.graph);
    if (entry.image_url !== undefined && !image) return invalid("Use an HTTPS image URL from a public hostname.");
    if (entry.graph !== undefined && !graph) return invalid("Graphs need increasing x/y ranges, 2–600 in-range points, and descriptive alt text.");
    if ([diagram, image, graph].filter(Boolean).length > 1) return invalid("Choose one figure format per question.");
    if (image && (typeof entry.figure_alt !== "string" || !entry.figure_alt.trim() || entry.figure_alt.length > 300)) return invalid("Add figure_alt for an image.");
    const figure = { diagram, image_url: image, figure_alt: image ? (entry.figure_alt as string).trim() : undefined, graph };
    const metadata: Pick<Question, "drop_name" | "exam_month" | "exam_year" | "subtopic" | "source_book" | "source_page" | "source_item"> = {};
    const { exam_month, exam_year } = entry;
    if (exam_month !== undefined || exam_year !== undefined) {
      if (typeof exam_month !== "number" || !Number.isInteger(exam_month) || exam_month < 1 || exam_month > 12 ||
        typeof exam_year !== "number" || !Number.isInteger(exam_year) || exam_year < 2000 || exam_year > 2099) {
        return invalid("Enter both a valid numeric exam_month and exam_year, or omit both.");
      }
      Object.assign(metadata, { exam_month, exam_year, drop_name: getDropCodename(exam_month, exam_year) });
    } else if (entry.drop_name === ELITE_DROP && difficulty === "Hard") metadata.drop_name = ELITE_DROP;
    for (const key of ["subtopic", "source_book"] as const) {
      const value = entry[key];
      if (value !== undefined) {
        if (typeof value !== "string" || !value.trim() || value.length > 120 || /[<>\u0000-\u001f]/.test(value)) return invalid(`${key} must be plain text.`);
        metadata[key] = value.trim();
      }
    }
    for (const key of ["source_page", "source_item"] as const) {
      const value = entry[key];
      if (value !== undefined) {
        if (!metadata.source_book || typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > 10000) return invalid(`Add a source_book and a valid ${key}.`);
        metadata[key] = value;
      }
    }
    if (type === "mcq") {
      if (!Array.isArray(choices) || choices.length !== 4 || !choices.every(mathText) || new Set(choices).size !== 4) return invalid("Multiple choice requires four distinct choices with valid math.");
      if (typeof answer !== "number" || !Number.isInteger(answer) || answer < 0 || answer > 3) return invalid("Multiple-choice answer must be an index from 0 to 3.");
      return { id, domain, difficulty, type, prompt, explanation, answer, choices, ...figure, ...metadata } as Question;
    }
    if (type !== "spr" || typeof answer !== "string" || answer.length > 30 || numericValue(answer) === null) return invalid("Use type spr with a numeric answer string, or type mcq.");
    return { id, domain, difficulty, type, prompt, explanation, answer, ...figure, ...metadata } as Question;
  });
}
