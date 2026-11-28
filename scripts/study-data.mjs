import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import vm from "node:vm";
import ts from "typescript";

const require = createRequire(import.meta.url);
const files = new Map([
  ["@/lib/question-types", "lib/question-types.ts"],
  ["@/data/questions", "data/questions.ts"],
  ["@/data/study", "data/study.ts"],
  ["@/lib/examCodenames", "lib/examCodenames.ts"],
  ["./extracted-books", "data/extracted-books.ts"],
  ["./monthly-forms", "data/monthly-forms.ts"],
  ["./mathbook-archive.json", "data/mathbook-archive.json"],
  ["./mathbook-layout.json", "data/mathbook-layout.json"],
  ["./book-questions", "data/book-questions.ts"],
  ["./questions", "data/questions.ts"],
  ["./expanded", "data/expanded.ts"],
  ["@/lib/skills", "lib/skills.ts"],
  ["./question-types", "lib/question-types.ts"],
  ["@/data/mock", "data/mock.ts"],
]);

export function load(specifier) {
  if (specifier === "server-only") return {};
  const file = files.get(specifier);
  if (!file) return require(specifier);
  const source = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
  if (file.endsWith(".json")) return JSON.parse(source);
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } });
  const exports = {};
  vm.runInNewContext(outputText, { exports, require: load }, { filename: file });
  return exports;
}

