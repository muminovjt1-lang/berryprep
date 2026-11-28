import { readFileSync, writeFileSync } from "node:fs";
import { load } from "./study-data.mjs";

const forms = load("@/data/study").archivedTestForms;
const questions = [...load("@/data/questions").questions, ...load("@/data/mock").mockModules.flat(), ...forms.flatMap((form) => [...form.first, ...form.easy, ...form.hard])];
const quote = (value) => "'" + String(value).replaceAll("'", "''") + "'";
const groups = new Map();
for (const { id, domain, type, answer } of questions) {
  if (!/^[a-z0-9-]+$/.test(id) || !/^[+-]?[0-9./]+$/.test(String(answer))) {
    throw new Error(`Unsupported built-in key format: ${id}`);
  }
  const prefix = id.match(/^(?:exam-\d+-|mock-\d+-|skill-)/)?.[0] ?? "";
  const key = [prefix, domain, type].map(quote).join(", ");
  const entries = groups.get(key) ?? [];
  entries.push(`${id.slice(prefix.length)}=${answer}`);
  groups.set(key, entries);
}
const literals = [...groups].map(([key, entries]) => `  (${key}, ${quote(entries.join(" "))})`);
const seed = "insert into berry_private.builtin_keys (id, domain, kind, answer)\n" +
  "select prefix || split_part(pair, '=', 1), domain, kind, split_part(pair, '=', 2)\n" +
  "from (values\n" + literals.join(",\n") + "\n) as grouped(prefix, domain, kind, pairs)\n" +
  "cross join lateral unnest(string_to_array(pairs, ' ')) as keys(pair)\n" +
  "on conflict (id) do update set domain = excluded.domain, kind = excluded.kind, answer = excluded.answer;\n";
const schema = new URL("../supabase/schema.sql", import.meta.url);
const source = readFileSync(schema, "utf8");
const updated = source.replace(/(-- BEGIN BUILT-IN ANSWER KEYS[^\n]*\n)[\s\S]*?(-- END BUILT-IN ANSWER KEYS)/, (_, opening, closing) => opening + seed + closing);
if (process.argv.includes("--check")) {
  if (source !== updated) {
    console.error("The database answer keys have drifted. Run npm run sync:answer-keys.");
    process.exitCode = 1;
  }
} else {
  writeFileSync(schema, updated);
}
