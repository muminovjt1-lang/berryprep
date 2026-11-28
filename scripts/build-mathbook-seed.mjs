import { readFileSync, writeFileSync } from "node:fs";
import { load } from "./study-data.mjs";

const migrationPath = new URL("../supabase/migrations/20261128_berryprep_complete_fix.sql", import.meta.url);
const seedPath = new URL("../supabase/seed_all_mathbook_questions.sql", import.meta.url);
const archive = JSON.parse(readFileSync(new URL("../data/mathbook-archive.json", import.meta.url), "utf8"));
const { extractedBookQuestions } = load("./extracted-books");
const { testForms } = load("@/data/study");
const text = (value) => String(value).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, "").replaceAll("'", "''");
function quote(value) {
  if (value === undefined || value === null) return "null";
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") return String(value);
  if (Array.isArray(value)) return `array[${value.map(quote).join(", ")}]::text[]`;
  return "'" + text(value) + "'";
}
function insert(table, columns, rows, conflict) {
  let result = "";
  for (let start = 0; start < rows.length; start += 175) {
    const values = rows.slice(start, start + 175).map((row) => `  (${Array.from(row, quote).join(", ")})`).join(",\n");
    result += `insert into ${table} (${columns.join(", ")})\nvalues\n${values}\n${conflict};\n\n`;
  }
  return result;
}

const migration = readFileSync(migrationPath, "utf8").replace(/\ncommit;\s*$/, "");
let sql = migration + "\n\nset local standard_conforming_strings = on;\n\n";
sql += insert("berry_private.mathbook_source_items",
  ["source_id","canonical_question_id","edition","source_page","source_item","subtopic","domain","exam_month","exam_year","source_exam_label","answer_key","extracted_text","crop_path","fingerprint","status"],
  archive.map((row) => [row.id,row.canonical,row.book,row.page,row.item,row.group,row.domain,row.month,row.year,row.tag,row.key,row.text,row.crop,row.fingerprint,row.status]),
  "on conflict (source_id) do nothing");
sql += insert("public.custom_questions",
  ["id","domain","difficulty","type","prompt","choices","answer","explanation","drop_name","exam_month","exam_year","subtopic","source_book","source_page","source_item","source_crop","figure_alt","accepted_answers"],
  extractedBookQuestions.map((q) => [q.id,q.domain,q.difficulty,q.type,q.prompt,q.choices,String(q.answer),q.explanation,q.drop_name,q.exam_month,q.exam_year,q.subtopic,q.source_book,q.source_page,q.source_item,q.source_crop,q.figure_alt,q.accepted_answers]),
  "on conflict (id) do nothing");
sql += insert("public.tests", ["id","title","drop_name","exam_month","exam_year","question_count","module_count","difficulty","source_book","archived"],
  testForms.map((form) => [form.id,form.title,form.title.split(" · ")[0],form.month,form.year,44,2,"Medium",form.archived ? "BerryPrep" : "Mathbook",form.archived]),
  "on conflict (id) do update set title=excluded.title, drop_name=excluded.drop_name, exam_month=excluded.exam_month, exam_year=excluded.exam_year, archived=excluded.archived");
sql += insert("berry_private.mathbook_test_slots", ["test_id","track","ordinal","question_id"],
  testForms.filter((form) => !form.archived).flatMap((form) => ["first", "easy", "hard"].flatMap((track) =>
    form[track].map((q, index) => [form.id, track, index + 1, q.id]))),
  "on conflict (test_id, track, ordinal) do nothing");
sql += "commit;\n";
writeFileSync(seedPath, sql);
const counts = Object.fromEntries(testForms.filter((form) => !form.archived).map((form) => [form.title, [form.first.length, form.easy.length, form.hard.length]]));
console.log(JSON.stringify({ archive: archive.length, playable: extractedBookQuestions.length, tests: counts }, null, 2));
