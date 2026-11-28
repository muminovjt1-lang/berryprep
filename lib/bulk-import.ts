import { parseQuestions } from "./questions";

export type BulkFormat = "json" | "csv" | "sql";

function csvRows(input: string): string[][] {
  const rows: string[][] = [];
  let field = "", row: string[] = [], quoted = false;
  const push = () => { row.push(field); field = ""; };
  for (let index = 0; index < input.length; index++) {
    const char = input[index];
    if (char === '"') {
      if (quoted && input[index + 1] === '"') { field += '"'; index++; }
      else quoted = !quoted;
    } else if (!quoted && char === ",") push();
    else if (!quoted && (char === "\n" || char === "\r")) {
      push();
      if (row.some(Boolean)) rows.push(row);
      row = [];
      if (char === "\r" && input[index + 1] === "\n") index++;
    } else field += char;
  }
  if (quoted) throw new Error("Close all quoted CSV fields.");
  push();
  if (row.some(Boolean)) rows.push(row);
  return rows;
}

function fromCsv(input: string) {
  const [header, ...rows] = csvRows(input);
  if (!header || new Set(header).size !== header.length) throw new Error("CSV needs one header row with unique columns.");
  const numeric = new Set(["exam_month", "exam_year", "source_page", "source_item"]);
  return rows.map((row, index) => {
    if (row.length !== header.length) throw new Error(`CSV row ${index + 2} has the wrong number of columns.`);
    const data = Object.fromEntries(header.flatMap((key, column) => {
      const value = row[column].trim();
      if (!value) return [];
      if (["choices", "explanation", "graph"].includes(key)) {
        try { return [[key, JSON.parse(value)]]; }
        catch { throw new Error(`CSV row ${index + 2} needs valid JSON in ${key}.`); }
      }
      return [[key, numeric.has(key) ? Number(value) : value]];
    }));
    if (data.type === "mcq") {
      if (!data.choices) data.choices = [data.choice_a, data.choice_b, data.choice_c, data.choice_d];
      data.answer = /^(?:A|B|C|D)$/i.test(data.answer) ? "ABCD".indexOf(data.answer.toUpperCase()) : Number(data.answer);
    }
    return data;
  });
}

function fromSql(input: string) {
  const statement = /^\s*insert\s+into\s+(?:public\.)?custom_questions\s*\(([^()]+)\)\s*values\b/i.exec(input);
  if (!statement) throw new Error("Paste one INSERT INTO public.custom_questions statement with literal VALUES.");
  const columns = statement[1].split(",").map((column) => column.trim().toLowerCase());
  if (new Set(columns).size !== columns.length || columns.some((column) => !/^[a-z_]+$/.test(column))) throw new Error("Use unique, unquoted column names.");
  const values = input.slice(statement[0].length);
  let offset = 0;
  const token = /\s*('(?:[^']|'')*'|[-+]?\d+(?:\.\d+)?|[a-z_]+|[(),\[\];])/iy;
  function read() {
    token.lastIndex = offset;
    const match = token.exec(values);
    if (!match) return "";
    offset = token.lastIndex;
    return match[1];
  }
  function peek() { const previous = offset; const next = read(); offset = previous; return next; }
  function expect(expected: string) { if (read().toLowerCase() !== expected) throw new Error(`Expected ${expected} in the SQL values.`); }
  function literal(arrayAllowed = true): unknown {
    const value = read();
    if (value.startsWith("'")) return value.slice(1, -1).replaceAll("''", "'");
    if (/^[-+]?\d+(?:\.\d+)?$/.test(value)) return Number(value);
    if (value.toLowerCase() === "null") return null;
    if (arrayAllowed && value.toLowerCase() === "array") {
      expect("[");
      const list: unknown[] = [];
      if (peek() !== "]") {
        list.push(literal(false));
        while (peek() === ",") { read(); list.push(literal(false)); }
      }
      expect("]");
      return list;
    }
    throw new Error("SQL imports accept strings, numbers, NULL, and literal ARRAY values.");
  }
  const rows: Record<string, unknown>[] = [];
  do {
    if (rows.length) expect(",");
    expect("(");
    const row: Record<string, unknown> = Object.fromEntries([]);
    for (const [index, key] of columns.entries()) {
      if (index) expect(",");
      const value = literal();
      if (value !== null) Object.defineProperty(row, key, { value, enumerable: true, writable: true });
    }
    expect(")");
    if (row.type === "mcq" && typeof row.answer === "string") row.answer = Number(row.answer);
    if (row.type === "spr" && typeof row.answer === "number") row.answer = String(row.answer);
    rows.push(row);
  } while (peek() === ",");
  if (!/^\s*(?:on\s+conflict\s*(?:\(\s*id\s*\))?\s+do\s+nothing\s*)?;?\s*$/i.test(values.slice(offset))) {
    throw new Error("Use a single literal INSERT. Only ON CONFLICT DO NOTHING may follow the values.");
  }
  return rows;
}

export function parseBulkQuestions(input: string, format: BulkFormat, reserved: Iterable<string> = []) {
  if (input.length > 600_000) throw new Error("Import must be 600,000 characters or fewer.");
  if (format === "json") return parseQuestions(input, reserved);
  const rows = format === "csv" ? fromCsv(input.replace(/^\uFEFF/, "")) : fromSql(input);
  return parseQuestions(JSON.stringify(rows), reserved);
}
