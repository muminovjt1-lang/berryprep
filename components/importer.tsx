"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Braces, Check, ChevronLeft, ChevronRight, CircleAlert, Eye, Upload } from "lucide-react";
import type { Question } from "@/lib/question-types";
import { message, postJson } from "@/lib/client-http";
import { parseBulkQuestions, type BulkFormat } from "@/lib/bulk-import";
import { MONTH_TO_DROP_NAME } from "@/lib/examCodenames";
import { MathText } from "./math-text";
import { FigureViewer } from "./figure-viewer";

const sample: Question[] = [
  {
    id: "custom-algebra-1",
    type: "mcq",
    domain: "Algebra",
    difficulty: "Easy",
    prompt: "If $2x+3=11$, what is the value of $x$?",
    choices: ["$2$", "$3$", "$4$", "$7$"],
    answer: 2,
    explanation: ["Subtract $3$ to get $2x=8$.", "Divide by $2$ to get $x=4$."],
  },
  {
    id: "custom-graph-1",
    type: "mcq",
    domain: "Advanced Math",
    difficulty: "Easy",
    prompt: "What is the minimum value of the function shown?",
    choices: ["$-2$", "$0$", "$2$", "$4$"],
    answer: 2,
    explanation: ["The minimum is the smallest $y$-value on the graph.", "The lowest point is $(0,2)$, so the minimum is $2$."],
    graph: { x: [-4, 4], y: [0, 10], alt: "An upward-opening parabola with vertex (0, 2).",
      points: Array.from({ length: 33 }, (_, index): [number, number] => {
        const x = (index - 16) / 4;
        return [x, 2 + x*x/2];
      }),
    },
  },
  {
    id: "custom-data-1",
    type: "spr",
    domain: "Problem-Solving & Data Analysis",
    difficulty: "Medium",
    prompt: "Of $12$ marbles, $9$ are blue. What fraction of the marbles are blue?",
    answer: "3/4",
    explanation: ["Divide the number of blue marbles by the total.", "Simplify $\\frac{9}{12}$ to $\\frac34$."],
  },
];

export function Importer({ savedCount, reservedIds }: { savedCount: number | null; reservedIds: string[] }) {
  const [format, setFormat] = useState<BulkFormat>("json");
  const [assignment, setAssignment] = useState("");
  const [year, setYear] = useState("");
  const [source, setSource] = useState("");
  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [replaceExisting, setReplaceExisting] = useState(false);
  const [status, setStatus] = useState<{ kind: "error" | "success"; text: string }>();
  const router = useRouter();
  const parsed = useMemo(() => {
    if (!source.trim()) return { questions: [] };
    try {
      const questions = parseBulkQuestions(source, format, reservedIds);
      if (!assignment) return { questions };
      const date = Number(year);
      if (!Number.isInteger(date) || date < 2000 || date > 2099) return { questions, error: "Enter the source exam year for this batch." };
      return { questions: questions.map((item) => ({ ...item, exam_month: Number(assignment), exam_year: date, drop_name: MONTH_TO_DROP_NAME[Number(assignment) as keyof typeof MONTH_TO_DROP_NAME] })) };
    }
    catch (error) { return { questions: [], error: error instanceof Error ? error.message : "Invalid question data." }; }
  }, [source, format, reservedIds, assignment, year]);
  const question = parsed.questions[index];

  function edit(value: string) {
    setSource(value);
    setIndex(0);
    setStatus(undefined);
  }

  async function save() {
    if (!parsed.questions.length || parsed.error || busy) return;
    setBusy(true);
    setStatus(undefined);
    try {
      const { count } = await postJson<{ count: number }>("/api/admin/import", { source: JSON.stringify(parsed.questions), replaceExisting });
      setStatus({ kind: "success", text: `Saved ${count} ${count === 1 ? "question" : "questions"} to the Practice Bank.` });
      router.refresh();
    } catch (error) {
      setStatus({ kind: "error", text: message(error) });
    } finally {
      setBusy(false);
    }
  }

  return <div className="app-page">
    <main className="shell study-main">
      <div className="study-title">
        <div><span className="eyebrow section-tag">QUESTION BANK</span><h1>Admin Import</h1><p>Import JSON, CSV, or literal SQL values and verify the math before saving.</p></div>
        <Link className="button button-outline" href="/admin">Back to Dashboard</Link>
      </div>
      <div className="notice import-notice"><CircleAlert size={18} /><span>Imported questions are available to signed-in students. {savedCount !== null && <strong>{savedCount} imported {savedCount === 1 ? "question" : "questions"}</strong>}</span></div>
      <div className="import-grid">
        <section className="panel import-panel" aria-labelledby="json-label">
          <div className="import-heading"><span className="preview-icon"><Braces size={19} /></span><h2 id="json-label">Question data</h2><button className="button button-outline" disabled={busy} onClick={() => { setFormat("json"); edit(JSON.stringify(sample, null, 2)); }}>Load example</button></div>
          <div className="collection-filters"><label>Format<select value={format} onChange={(event) => { setFormat(event.target.value as BulkFormat); setIndex(0); setStatus(undefined); }}><option value="json">JSON</option><option value="csv">CSV</option><option value="sql">SQL INSERT values</option></select></label>
            <label>Assign batch to Drop<select value={assignment} onChange={(event) => { setAssignment(event.target.value); setStatus(undefined); }}><option value="">Use each item’s metadata</option>{Object.entries(MONTH_TO_DROP_NAME).map(([month,name]) => <option key={month} value={month}>{name}</option>)}</select></label>
            {assignment && <label>Source exam year<input type="number" min="2000" max="2099" value={year} onChange={(event) => setYear(event.target.value)} /></label>}</div>
          <textarea aria-labelledby="json-label" aria-describedby="import-format" aria-invalid={Boolean(parsed.error)} value={source} disabled={busy} onChange={(event) => edit(event.target.value)} spellCheck={false} maxLength={600_000} placeholder={'[\n  { "id": "custom-1", ... }\n]'} />
          <p id="import-format" className="secondary">Use <code>$...$</code> for inline math and <code>$$...$$</code> for display math. Escape LaTeX backslashes in JSON. Use <code>image_url</code> with <code>figure_alt</code> or provide a <code>graph</code> object with x/y ranges, points, and alt text.</p>
          {parsed.error && <p className="text-wrong" role="status">{parsed.error}</p>}
          {status && <p className={status.kind === "success" ? "text-correct" : "text-wrong"} role="status">{status.text}</p>}
          <label className="replace-import"><input type="checkbox" checked={replaceExisting} disabled={busy} onChange={(event) => { setReplaceExisting(event.target.checked); setStatus(undefined); }} /> Replace imported questions with matching IDs</label>
          <button className="button button-primary" disabled={busy || !parsed.questions.length || status?.kind === "success"} onClick={save}><Upload size={17} /> {busy ? "Saving…" : "Save to Practice Bank"}</button>
        </section>
        <section className="panel import-panel" aria-labelledby="preview-label">
          <div className="import-heading"><span className="preview-icon"><Eye size={19} /></span><h2 id="preview-label">Live preview</h2>{question && <span className="badge badge-domain">{index + 1} / {parsed.questions.length}</span>}</div>
          {!question ? <div className="empty-preview"><Eye size={28} /><p>Valid question data will show your preview here.</p></div> : <>
            <div className="exam-badges"><span className="badge badge-domain">{question.domain}</span><span className={`badge badge-${question.difficulty.toLowerCase()}`}>{question.difficulty}</span></div>
            <FigureViewer key={question.id} figure={question} />
            <div className="question-prompt import-prompt"><MathText>{question.prompt}</MathText></div>
            {question.type === "mcq" ? <ol className="import-choices">{question.choices.map((choice, choiceIndex) => <li className={choiceIndex === question.answer ? "correct" : ""} key={choiceIndex}><span className="option-letter">{String.fromCharCode(65 + choiceIndex)}</span><MathText>{choice}</MathText>{choiceIndex === question.answer && <Check size={18} aria-label="Correct answer" />}</li>)}</ol> : <p className="expected">Correct answer <MathText>{`$${question.answer}$`}</MathText></p>}
            <div className="import-solution"><h3>Solution</h3><ol>{question.explanation.map((step, stepIndex) => <li key={stepIndex}><MathText>{step}</MathText></li>)}</ol></div>
            {parsed.questions.length > 1 && <div className="exam-pagination"><button className="button button-outline" disabled={index === 0} onClick={() => setIndex((item) => item - 1)}><ChevronLeft size={17} /> Previous</button><button className="button button-outline" disabled={index === parsed.questions.length - 1} onClick={() => setIndex((item) => item + 1)}>Next <ChevronRight size={17} /></button></div>}
          </>}
        </section>
      </div>
    </main>
  </div>;
}
