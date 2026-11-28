"use client";

import dynamic from "next/dynamic";
import { ArrowLeft, ArrowRight, Check, ChartNoAxesCombined, ChevronDown, Ellipsis, Flag, Focus, Highlighter, Maximize, MapPin, Minimize, NotebookPen, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type RefObject } from "react";
import { message, postJson } from "@/lib/client-http";
import { estimatedScore } from "@/lib/progress";
import { numericValue } from "@/lib/questions";
import type { Feedback, PublicQuestion } from "@/lib/question-types";
import type { Answer, Attempt, Branch, Result, Session, TestForm } from "@/lib/study-types";
import { MathText } from "./math-text";
import { ModuleReview } from "./module-review";
import { FigureViewer } from "./figure-viewer";
import { LineReader } from "./line-reader";
import { MathReference } from "./math-reference";
import { desmosTip } from "@/lib/desmos-tips";
import { FeedbackDialog, Modal } from "./study-views";
import { paintHighlights, selectedHighlight } from "./exam-notes";
import { skillFor, skills } from "@/lib/skills";
import { ExamFooter, ExamHeader, QuestionMap, QuestionTransition } from "./exam-frame";
import { motion } from "framer-motion";

const CalculatorWindow = dynamic(() => import("./calculator-window").then((module) => module.CalculatorWindow), { ssr: false, loading: () => <p className="calculator-loading" role="status">Loading Desmos…</p> });
const letters = ["A","B","C","D"];
const empty: Answer = {};

function whenValid(question: PublicQuestion, answer?: string): answer is string {
  return answer !== undefined && (question.type === "mcq" ? /^[0-3]$/.test(answer) : numericValue(answer) !== null);
}
function timeLabel(seconds: number) {
  return `${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`;
}

function AnswerContent({ question, index }: { question: Extract<PublicQuestion, { type: "mcq" }>; index: number }) {
  const media = question.presentation?.optionMedia?.[index];
  if (media) return <img className="answer-art" src={media.image} alt={media.alt} draggable={false} />;
  return question.presentation ? question.choices[index] : <MathText>{question.choices[index]}</MathText>;
}

function Solution({ question, entry, review = false }: { question: PublicQuestion; entry: Answer; review?: boolean }) {
  const feedback = entry.feedback;
  if (!feedback) return <div className="solution-card"><strong>No answer submitted</strong><p>Submit a response during a session to unlock its worked solution.</p></div>;
  const tip = desmosTip(question.id);
  return <div className="solution-card" aria-live="polite">
    <div className="solution-header"><span className="feature-icon blue-icon"><Highlighter size={18} /></span><h3>Solution &amp; Explanation</h3><span className={`difficulty ${feedback.isCorrect ? "easy" : "hard"}`}>{!entry.response ? "Unanswered" : feedback.isCorrect ? "Correct" : "Incorrect"}</span></div>
    <p className="correct-answer"><strong>Correct answer</strong> {question.type === "mcq" ? letters[Number(feedback.answer)] + " · " : ""}{question.type === "mcq" ? <AnswerContent question={question} index={Number(feedback.answer)} /> : <MathText>{`$${feedback.answer}$`}</MathText>}</p>
    <ol>{feedback.explanation.map((step,index) => <li key={index}><MathText>{step}</MathText></li>)}</ol>
    {review && tip && <p className="desmos-tip"><strong><ChartNoAxesCombined size={16} /> Desmos Tip</strong><span>{tip}</span></p>}
    {review && question.type === "mcq" && <details className="review-distractors" open><summary>Why the other options don’t work</summary><ul>{question.choices.map((_, index) => index !== feedback.answer &&
      <li key={index}><strong>{letters[index]}.</strong> <AnswerContent question={question} index={index} /> differs from the correct answer.{entry.response === String(index) && " You selected this option."}</li>)}</ul></details>}
    {!feedback.isCorrect && entry.response && <p className="solution-trap">{question.type === "mcq" ? `You chose ${letters[Number(entry.response)]}. Compare that value with the result in the last step.` : `You entered ${entry.response}. Compare it with the value obtained in the last step.`}</p>}
  </div>;
}

function Controls({ question, entry, locked, busy, eliminate, patch, submit, formId, hide = false, review = false }: {
  question: PublicQuestion; entry: Answer; locked: boolean; busy?: boolean; eliminate?: boolean; formId?: string;
  patch?: (value: Answer) => void; submit?: (event: FormEvent<HTMLFormElement>) => void; hide?: boolean; review?: boolean;
}) {
  const solution = hide ? undefined : entry.feedback;
  const savedResponse = review && hide ? undefined : entry.response;
  return <form id={formId} className="exam-answer" onSubmit={submit ?? ((event) => event.preventDefault())}>
    {question.type === "mcq" ? <fieldset><legend>Choose one answer</legend>
      {question.choices.map((_,index) => {
        const selected = savedResponse === String(index);
        const struck = entry.eliminated?.includes(index);
        const state = solution?.answer === index ? "correct" : solution && selected ? "wrong" : selected ? "selected" : "";
        const badge = review && !hide ? (state === "correct" ? selected ? "Your Answer • Correct" : "Correct Answer" : selected ? "Your Answer" : "") : "";
        return <div className="answer-option-row" key={index}>
          <motion.label whileTap={locked ? undefined : { scale: .98 }} className={`answer-option ${state} ${struck ? "eliminated" : ""}`}>
            <input type="radio" name={`answer-${question.id}`} checked={selected} disabled={locked || busy || !!struck} onChange={() => patch?.({ response: String(index), requestId: undefined })} />
            <span className="option-letter">{letters[index]}</span><span className="answer-text"><AnswerContent question={question} index={index} /></span>{state === "correct" && <Check size={17} />}{badge ? <span className="review-answer-badge">{badge}</span> : state === "wrong" && <X size={17} />}
          </motion.label>
          {eliminate && (!locked || review) && <button className="eliminate-button" type="button" aria-label={`${struck ? "Undo elimination of" : "Eliminate"} option ${letters[index]}`} data-eliminated={!!struck} disabled={busy} onClick={() => {
            const eliminated = entry.eliminated ?? [];
            patch?.({
              eliminated: struck ? eliminated.filter((item) => item !== index) : [...eliminated, index],
              ...(!review && selected && !struck ? { response: undefined, requestId: undefined } : {}),
            });
          }}>{struck ? "Undo" : <span aria-hidden="true">{letters[index]}</span>}</button>}
        </div>;
      })}
    </fieldset> : review && !hide ? <div className="review-responses">
      <div className={savedResponse ? solution ? solution.isCorrect ? "correct" : "wrong" : "" : ""}><strong>Your Response</strong><span>{savedResponse ? <MathText>{`$${savedResponse}$`}</MathText> : "Unanswered"}</span></div>
      <div className={solution ? "correct" : ""}><strong>Accepted Correct Answer</strong><span>{solution ? <MathText>{`$${solution.answer}$`}</MathText> : "Unavailable"}</span></div>
    </div> : <label className="exam-spr"><strong>Enter your answer</strong><input type="text" autoComplete="off" inputMode="text" maxLength={30} value={savedResponse ?? ""} readOnly={locked || busy} onChange={(event) => patch?.({ response: event.target.value, requestId: undefined })} placeholder="e.g. 3.5, -2, or 7/2" /></label>}
  </form>;
}

function ResponseDirections() {
  return <aside className="numeric-directions" aria-labelledby="numeric-directions-heading">
    <h2 id="numeric-directions-heading">Student-produced response</h2>
    <ul>
      <li>Enter one answer as an integer, decimal, or fraction.</li>
      <li>If a fraction is too long, use its decimal equivalent.</li>
      <li>Write a mixed number as an improper fraction or decimal.</li>
      <li>Leave out units, commas, percent signs, and currency symbols.</li>
    </ul>
    <table><caption>Response examples</caption><thead><tr><th scope="col">Value</th><th scope="col">You can enter</th></tr></thead>
      <tbody><tr><td>3.5</td><td>3.5 or 7/2</td></tr><tr><td>2/3</td><td>2/3 or .6667</td></tr></tbody>
    </table>
  </aside>;
}

function QuestionStem({ question, prompt, toolbar }: { question: PublicQuestion; prompt: RefObject<HTMLDivElement | null>; toolbar: React.ReactNode }) {
  return <section className="math-question-pane">
    <div className="exam-question-top math-question-toolbar">{toolbar}</div>
    {!question.source_crop && <FigureViewer figure={question} />}
    <div className="exam-prompt" ref={prompt}>
      {question.presentation ? question.presentation.stem.map((part, index) => typeof part === "string"
        ? <p className="stem-copy" key={index}>{part}</p>
        : part.zoom ? <FigureViewer key={index} figure={{ figure_alt: part.alt }} bookImage={part.image} />
        : <img className="stem-art" key={index} src={part.image} alt={part.alt} draggable={false} />)
        : question.source_crop ? <img className="source-book-question" src={question.source_crop} alt={question.figure_alt ?? question.prompt} />
        : <MathText>{question.prompt}</MathText>}
    </div>
    {question.source_book && <p className="exam-source">{question.source_book}{question.source_page ? ` · p. ${question.source_page}` : ""}{question.source_item ? `, Q${question.source_item}` : ""}</p>}
  </section>;
}

export function Exam({ session, lookup, test, update, record, complete, saveExit, student, signedIn }: {
  student: string; signedIn: boolean;
  session: Session; lookup: Map<string,PublicQuestion>; test?: TestForm;
  update: (change: (previous: Session) => Session) => void;
  record: (entry: Attempt) => void; complete: (result: Result, entries: Attempt[], unsynced: boolean) => void; saveExit: () => void;
}) {
  const [clock,setClock] = useState(() => Date.now());
  const [hideTimer,setHideTimer] = useState(false);
  const [eliminate,setEliminate] = useState(false);
  const [lineReader, setLineReader] = useState(false);
  const prompt = useRef<HTMLDivElement>(null);
  const directions = useRef<HTMLDetailsElement>(null);
  const [fullscreen,setFullscreen] = useState(false);
  const [report,setReport] = useState(false);
  const [notesTab,setNotesTab] = useState<"question" | "scratch">("question");
  const fullOwner = useRef(false);
  const more = useRef<HTMLDetailsElement>(null);
  function closeLineReader() {
    setLineReader(false);
    more.current?.querySelector("summary")?.focus({ preventScroll: true });
  }
  const [scratch,setScratch] = useState(false);
  const [reference,setReference] = useState(false);
  const [calculator,setCalculator] = useState({ opened: false, visible: false });
  const [exit,setExit] = useState(false);
  const [grid,setGrid] = useState(false);
  const [moduleReview,setModuleReview] = useState(false);
  const [transition,setTransition] = useState(false);
  const [busy,setBusy] = useState(false);
  const [notice,setNotice] = useState("");
  const [unsynced,setUnsynced] = useState(false);
  const working = useRef(false);
  const timedOut = useRef<number | undefined>(undefined);
  const focusFlag = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const opened = useRef(Date.now());
  const moduleIds = session.module === 2 && session.format === "adaptive" ? session.ids.slice(22) : session.ids;
  const id = moduleIds[session.index];
  const question = lookup.get(id);
  const entry = session.entries[id] ?? empty;
  const remaining = session.deadline === undefined ? undefined : Math.max(0,Math.ceil((session.deadline-clock)/1000));
  const expired = remaining === 0;
  const stream = !session.test && session.reveal === "instant";
  const firstAdaptive = session.format === "adaptive" && session.module === 1;
  const label = session.test ? test?.title ?? session.title : session.title;
  const moduleNumber = session.format === "hard" || session.format === "easy" ? 2 : session.module;

  useEffect(() => {
    if (prompt.current) paintHighlights(prompt.current, entry.highlights ?? []);
    return () => { CSS.highlights?.delete("berryprep-annotation"); };
  }, [id, entry.highlights]);

  useEffect(() => {
    const change = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", change);
    return () => {
      document.removeEventListener("fullscreenchange", change);
      if (fullOwner.current && document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    };
  }, []);

  useEffect(() => {
    if (!session.deadline) return;
    const timer = window.setInterval(() => setClock(Date.now()), 500);
    return () => clearInterval(timer);
  },[session.deadline]);
  useEffect(() => {
    if (focusFlag.current) {
      heading.current?.focus();
      focusFlag.current = false;
      performance.clearMeasures("berryprep:question");
      performance.measure("berryprep:question", "berryprep:question-start");
      performance.clearMarks("berryprep:question-start");
    }
  },[id]);
  useEffect(() => {
    if (!expired || !session.deadline || timedOut.current === session.deadline || busy) return;
    timedOut.current = session.deadline;
    void finish(false);
    // The deadline is consumed once. Explicit submit remains available after a network failure.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[expired,session.deadline,busy]);

  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      if (lineReader && event.key === "Escape" && !event.defaultPrevented && !document.querySelector("dialog[open],details[open]")) {
        event.preventDefault();
        closeLineReader();
      }
    }
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [lineReader]);

  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if (!question || busy || grid || moduleReview || exit || transition || reference || report || calculator.visible ||
        event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.defaultPrevented ||
        document.querySelector("details[open]") || (event.target instanceof HTMLElement && (event.target.isContentEditable ||
          event.target.closest('textarea,select,input:not([type="radio"])')))) return;
      const key = event.key.toLowerCase();
      if (key === "arrowleft" || key === "arrowright") {
        event.preventDefault();
        navigate(session.index + (key === "arrowright" ? 1 : -1));
      } else if (key === "m") {
        event.preventDefault();
        patch({ flagged: !entry.flagged });
      } else if (/^[a-d]$/.test(key) && question.type === "mcq" && !entry.feedback && !expired) {
        const choice = key.charCodeAt(0) - 97;
        if (entry.eliminated?.includes(choice)) return;
        event.preventDefault();
        patch({ response: String(choice), requestId: undefined });
      }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  });

  function patch(value: Answer) {
    update((previous) => ({ ...previous, entries: { ...previous.entries, [id]: { ...previous.entries[id], ...value } } }));
  }
  function timeSpent() { return (entry.seconds ?? 0) + Math.floor(Math.max(0,Date.now()-opened.current)/1000); }
  function navigate(index: number) {
    if (index < 0 || index >= moduleIds.length || index === session.index) return;
    const seconds = timeSpent();
    performance.clearMarks("berryprep:question-start");
    performance.mark("berryprep:question-start");
    focusFlag.current = true;
    opened.current = Date.now();
    setNotice("");
    update((previous) => ({ ...previous, index, entries: { ...previous.entries, [id]: { ...previous.entries[id], seconds } } }));
  }
  async function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!stream || !question || entry.feedback || working.current || expired || !whenValid(question,entry.response)) return;
    const response = entry.response;
    const requestId = entry.requestId ?? crypto.randomUUID();
    const seconds = timeSpent();
    working.current = true;
    setBusy(true);
    setNotice("");
    patch({ requestId });
    try {
      const { results, unsynced } = await postJson<{ results: Record<string,Feedback>; unsynced: boolean }>("/api/study", {
        action: "grade", instant: true, retry: session.source === "mistakes", requestId, entries: [{ id,response,seconds }],
      });
      const feedback = results[id];
      if (!feedback) throw new Error("No grade returned for this question.");
      const date = Date.now();
      patch({ feedback,requestId,seconds });
      opened.current = date;
      record({ id: `${requestId}:${id}`, questionId: id,response,feedback,date });
      if (unsynced) setUnsynced(true);
    } catch (cause) { setNotice(message(cause)); }
    finally { working.current = false; setBusy(false); }
  }

  async function finish(early: boolean) {
    if (working.current || transition || !question) return;
    const seconds = timeSpent();
    const current = { ...session.entries, [id]: { ...entry, seconds } };
    const ids = session.ids;
    const valid = ids.flatMap((questionId) => {
      const question = lookup.get(questionId);
      const entry = current[questionId];
      return question && whenValid(question,entry?.response) ? [{ id: questionId, response: entry.response, seconds: entry.seconds ?? 0 }] : [];
    });
    working.current = true;
    setBusy(true);
    setNotice("");
    setExit(false);
    setGrid(false);
    setReference(false);
    setReport(false);
    if (directions.current) directions.current.open = false;
    try {
      if (firstAdaptive && !early && test) {
        const { branch } = await postJson<{ branch: Branch }>("/api/study", { action: "route", test: test.id, requestId: session.id, entries: valid });
        update((previous) => ({ ...previous, entries: current, branch, deadline: undefined, remaining: 35*60_000, module: 2, index: 0, ids: [...ids,...test[branch].map((question) => question.id)] }));
        setCalculator((value) => ({ ...value, visible: false }));
        setModuleReview(false);
        setTransition(true);
        return;
      }
      const ungraded = stream ? valid.filter(({ id }) => !current[id].feedback) : valid;
      const answered = new Set(valid.map(({ id }) => id));
      const omitted = ids.filter((key) => !answered.has(key));
      const response = ungraded.length || omitted.length ? await postJson<{ results: Record<string, Feedback>; solutions: Record<string, Feedback>; unsynced: boolean }>("/api/study", {
        action: "grade", retry: session.source === "mistakes", test: session.test, format: firstAdaptive && early ? "first" : session.format,
        requestId: session.id, entries: ungraded, omitted,
      }) : { results: {}, solutions: {}, unsynced: false };
      for (const [key, feedback] of Object.entries(response.solutions ?? {})) {
        current[key] = { ...current[key], response: undefined, feedback };
      }
      const date = Date.now();
      const history = Object.entries(response.results).flatMap(([id,feedback]): Attempt[] => {
        const answer = current[id];
        if (!answer?.response) return [];
        current[id] = { ...answer, feedback };
        return [{ id: `${session.id}:${id}`, questionId: id, response: answer.response, feedback,date }];
      });
      const scored = ids.flatMap((id) => { const question = lookup.get(id); return question ? [{ question, correct: current[id]?.feedback?.isCorrect ?? false }] : []; });
      const branch = session.branch ?? (session.format === "hard" ? "hard" : session.format === "easy" ? "easy" : undefined);
      complete({ id: session.id, title: session.title, ids, entries: current, date,
        seconds: Object.values(current).reduce((sum,answer) => sum+(answer.seconds ?? 0),0),
        correct: scored.filter(({ correct }) => correct).length, score: estimatedScore(scored,branch) ?? 200, test: session.format === "adaptive" && session.module === 2, route: branch, formId: session.test, format: session.format },history,unsynced || response.unsynced);
    } catch (cause) { setNotice(message(cause)); }
    finally { working.current = false; setBusy(false); }
  }

  function beginNext() {
    opened.current=Date.now();
    const deadline = Date.now()+35*60_000;
    setClock(Date.now());
    update((previous) => ({ ...previous,deadline,remaining:undefined }));
    setTransition(false);
  }

  function pause() { patch({ seconds: timeSpent() }); saveExit(); }

  if (!question) return <div className="workspace-loading"><p>This question is no longer available.</p><button className="button button-outline" onClick={saveExit}>Back to dashboard</button></div>;

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) { await document.exitFullscreen(); return; }
      if (!document.documentElement.requestFullscreen) throw new Error("Unavailable");
      await document.documentElement.requestFullscreen();
      fullOwner.current = true;
    } catch { setNotice("Full screen is unavailable in this browser."); }
  }

  function highlightSelection() {
    const highlight = prompt.current && selectedHighlight(prompt.current);
    if (!highlight) { setNotice("Select text in the question to highlight it."); return; }
    if ((entry.highlights ?? []).some((item) => item.start === highlight.start && item.end === highlight.end)) return;
    patch({ highlights: [...(entry.highlights ?? []), highlight].slice(-24) });
    window.getSelection()?.removeAllRanges();
    setNotice("");
  }

  if (moduleReview) return <ModuleReview current={session.index} busy={busy} isTest={!!session.test} continueTest={firstAdaptive} notice={notice}
    back={() => { setModuleReview(false); requestAnimationFrame(() => heading.current?.focus()); }}
    jump={(index) => { navigate(index); setModuleReview(false); requestAnimationFrame(() => heading.current?.focus()); }}
    finish={() => void finish(false)}
    items={moduleIds.map((key) => {
      const item = lookup.get(key);
      const state = session.entries[key];
      return { id: key, answered: !!item && whenValid(item, state?.response), flagged: !!state?.flagged };
    })} />;

  return <main className="exam-shell exam-compact exam-math">
    <ExamHeader title={session.test ? `${label.split(" · ")[0]} · Module ${moduleNumber}` : label}
      calculator={calculator.visible} toggleCalculator={() => setCalculator(({ visible }) => ({ opened: true, visible: !visible }))} openReference={() => setReference(true)}
      center={<><strong>{remaining === undefined ? "Untimed" : hideTimer ? "—:—" : timeLabel(remaining)}</strong>{remaining !== undefined && <button onClick={() => setHideTimer(!hideTimer)}>{hideTimer ? "Show" : "Hide"}</button>}</>}
      details={<details className="exam-directions-popover" ref={directions}><summary className="direction-trigger">Directions <ChevronDown size={14} /></summary><div className="exam-directions"><p>For multiple-choice questions, choose the best answer from the four options. For questions with an input field, enter an integer, decimal, or fraction.</p><p>Use Desmos and the reference sheet at any time. You can flag a question and return to it before submitting {session.test ? "the module" : "the drill"}.</p><p>Keyboard shortcuts: A–D select an option, arrow keys move between questions, and M toggles the review flag.</p></div></details>} tools={<details className="exam-more" ref={more}><summary><Ellipsis size={20} /><span>More</span></summary><div className="exam-menu"><button onClick={() => { if (more.current) more.current.open = false; void toggleFullscreen(); }}>{fullscreen ? <Minimize size={17} /> : <Maximize size={17} />} {fullscreen ? "Exit full screen" : "Full screen"}</button><button aria-pressed={scratch} onClick={() => { setScratch(!scratch); if (more.current) more.current.open = false; }}><NotebookPen size={17} /> Highlights &amp; Notes</button><button aria-pressed={lineReader} onClick={() => { setLineReader(!lineReader); if (more.current) more.current.open = false; }}><Focus size={17} /> Line Reader</button><button onClick={() => { setExit(true); if (more.current) more.current.open = false; }} disabled={busy}><X size={17} /> Exit</button></div></details>} />
    {notice && <p className="exam-notice text-wrong" role="alert">{notice}</p>}
    <QuestionTransition id={id} layout={question.type === "spr" ? "numeric" : undefined}>
      {question.type === "spr" && <ResponseDirections />}
      <div className="question-work">
      <QuestionStem question={question} prompt={prompt} toolbar={<>
          <h1 ref={heading} tabIndex={-1}><span aria-hidden="true">{session.index+1}</span><span className="sr-only">Question {session.index+1}</span></h1>
          <button className="exam-mark" aria-pressed={!!entry.flagged} onClick={() => patch({ flagged:!entry.flagged })}><Flag size={17} fill={entry.flagged ? "currentColor" : "none"} /> Mark for Review</button>
          <button className="report-problem" onClick={() => setReport(true)}><Flag size={15} /> Report</button>
          {question.type === "mcq" && <button className="exam-mark abc-mark" aria-pressed={eliminate} onClick={() => setEliminate(!eliminate)} aria-label="Option eliminator" title="Option eliminator">ABC</button>}
      </>} />
      <section className="math-answer-pane">
        <Controls question={question} entry={entry} locked={!!entry.feedback || expired || transition} busy={busy} eliminate={eliminate} patch={patch} submit={stream ? check : undefined} formId={stream ? `drill-response-${id}` : undefined} />
        {entry.feedback && <Solution question={question} entry={entry} />}
      </section>
      </div>
    </QuestionTransition>
    <ExamFooter student={student} index={session.index} count={moduleIds.length} open={grid} map={() => setGrid(true)}>
      <button className="button button-outline" disabled={session.index === 0 || busy} onClick={() => navigate(session.index-1)}>Back</button>
      {stream && !entry.feedback && <button type="submit" form={`drill-response-${id}`} className="button button-primary exam-footer-check"
        disabled={busy || expired || !whenValid(question, entry.response)}>{busy ? "Checking…" : "Check answer"}</button>}
      <button className={`button ${stream && !entry.feedback ? "button-outline" : "button-primary"}`} disabled={busy}
        onClick={() => session.index < moduleIds.length-1 && !expired ? navigate(session.index+1) : setModuleReview(true)}>{session.index < moduleIds.length-1 && !expired ? "Next" : "Review"}</button>
    </ExamFooter>
    {lineReader && !moduleReview && <LineReader key={id} prompt={prompt} close={closeLineReader} />}
    {calculator.opened && <CalculatorWindow open={calculator.visible} close={() => setCalculator((value) => ({ ...value, visible:false }))} />}
    {scratch && <aside className="scratch-drawer" aria-label="Highlights and notes">
      <div className="modal-heading"><h2>Highlights &amp; Notes</h2><button className="icon-button" onClick={() => setScratch(false)} aria-label="Close highlights and notes"><X size={18} /></button></div>
      <div className="seg-tabs" aria-label="Notes scope"><button aria-pressed={notesTab === "question"} onClick={() => setNotesTab("question")}>This question</button><button aria-pressed={notesTab === "scratch"} onClick={() => setNotesTab("scratch")}>Scratchpad</button></div>
      {notesTab === "question" ? <>
        <p className="secondary">Select text in the question to highlight it.</p>
        <button className="button button-outline" onPointerDown={(event) => event.preventDefault()} onClick={highlightSelection}><Highlighter size={16} /> Add highlight</button>
        {!!entry.highlights?.length && <ul className="exam-highlights">{entry.highlights.map((highlight, index) => <li key={`${highlight.start}:${highlight.end}`}><span>{highlight.text}</span><button className="icon-button" aria-label={`Remove highlight ${index + 1}`} onClick={() => patch({ highlights: entry.highlights?.filter((_, i) => i !== index) })}><X size={14} /></button></li>)}</ul>}
        <label><strong>Question notes</strong><textarea aria-label="Question notes" maxLength={2500} value={entry.notes ?? ""} onChange={(event) => patch({ notes: event.target.value })} placeholder="Write a note about this question…" /></label>
      </> : <label><strong>Session scratchpad</strong><textarea aria-label="Session scratchpad" maxLength={8000} value={session.scratch} onChange={(event) => update((previous) => ({ ...previous, scratch:event.target.value }))} placeholder="Write equations or notes…" /></label>}
    </aside>}
    {report && <FeedbackDialog account={signedIn} question={question.id} close={() => setReport(false)} />}
    {reference && <MathReference close={() => setReference(false)} />}
    {grid && <QuestionMap title={session.test ? `Section 2 · Module ${moduleNumber} questions` : `${label} questions`} close={() => setGrid(false)}
      legend={<><span><MapPin size={16} /> Current</span><span><i /> Unanswered</span><span><Flag size={16} /> For Review</span></>}
      actions={<button className="button button-outline nav-review-button" onClick={() => { setGrid(false); setModuleReview(true); }}>Go to Review Page</button>}>
      {moduleIds.map((key,index) => {
        const item = lookup.get(key);
        const state = session.entries[key];
        const answered = !!item && whenValid(item,state?.response);
        const selected = index === session.index;
        return <button key={key} className={`nav-tile ${answered ? "answered" : ""} ${selected ? "current" : ""}`} aria-current={selected ? "step" : undefined} aria-label={`Question ${index+1}, ${answered ? "answered" : "unanswered"}${state?.flagged ? ", flagged" : ""}`} onClick={() => { navigate(index); setModuleReview(false); setGrid(false); }}>{index+1}{selected && <MapPin size={13} className="nav-current-pin" />}{state?.flagged && <Flag size={13} className="nav-review-flag" />}</button>;
      })}
    </QuestionMap>}
    {exit && <Modal title="Exit this session?" close={() => setExit(false)}><p className="secondary">Save your place or turn in the answers you have now.</p><div className="exit-actions"><button className="button button-primary" onClick={pause}>Save & Exit (Resume later)</button><button className="button button-outline" onClick={() => void finish(true)}>Submit & Grade Now</button><button className="button button-outline" onClick={() => setExit(false)}>Cancel</button></div></Modal>}
    {transition && <Modal title="Module 2 is ready" close={() => { setTransition(false); saveExit(); }}><p className="secondary">You have 35 minutes for the next 22 questions.</p><button className="button button-primary grid-submit" onClick={beginNext}>Start Module 2</button></Modal>}
  </main>;
}

export function Review({ result, lookup, student, close }: { result: Result; lookup: Map<string, PublicQuestion>; student: string; close: () => void }) {
  const [index, setIndex] = useState(result.startIndex ?? 0);
  const [wrong, setWrong] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [grid, setGrid] = useState(false);
  const [reference, setReference] = useState(false);
  const [reader, setReader] = useState(false);
  const [eliminate, setEliminate] = useState(false);
  const [eliminated, setEliminated] = useState<Record<string, number[]>>({});
  const [calculator, setCalculator] = useState({ opened: false, visible: false });
  const prompt = useRef<HTMLDivElement>(null);
  const readerTrigger = useRef<HTMLButtonElement>(null);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);
  const second = result.format === "adaptive" && index >= 22;
  const pageIds = result.format === "adaptive" ? (second ? result.ids.slice(22) : result.ids.slice(0, 22)) : result.ids;
  const module = second || result.format === "hard" || result.format === "easy" ? 2 : 1;
  const offsets = (wrong ? result.ids.map((key, i) => result.entries[key]?.response && result.entries[key]?.feedback?.isCorrect === false ? i : -1).filter((i) => i >= 0) : result.ids.map((_, i) => i));
  const id = result.ids[index];
  const question = offsets.includes(index) ? lookup.get(id) : undefined;
  const entry = { ...result.entries[id], eliminated: eliminated[id] ?? [] };
  const position = offsets.indexOf(index);

  function jump(next: number | undefined) {
    if (next !== undefined && next !== index) { moveFocus.current = true; setIndex(next); }
  }

  function closeReader() { setReader(false); readerTrigger.current?.focus({ preventScroll: true }); }

  useEffect(() => {
    if (moveFocus.current) { questionHeading.current?.focus({ preventScroll: true }); moveFocus.current = false; }
  }, [id]);

  useEffect(() => {
    function keys(event: KeyboardEvent) {
      if (event.defaultPrevented || grid || reference || calculator.visible || document.querySelector("dialog[open]")) return;
      if (event.key === "Escape" && reader) { event.preventDefault(); closeReader(); }
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        const next = offsets[position + (event.key === "ArrowLeft" ? -1 : 1)];
        if (next !== undefined) { event.preventDefault(); jump(next); }
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  });

  function status(key: string) {
    const entry = result.entries[key];
    return !entry?.response ? "unanswered" : entry.feedback?.isCorrect ? "correct" : "incorrect";
  }

  return <main className="exam-shell exam-compact exam-math unified-review">
    <ExamHeader title={result.title.split(" · ")[0]} details={<small>Module {module}</small>} center={<span className="badge badge-domain">Review Mode</span>}
      calculator={calculator.visible} toggleCalculator={() => setCalculator(({ visible }) => ({ opened: true, visible: !visible }))} openReference={() => setReference(true)}
      tools={<><button ref={readerTrigger} aria-pressed={reader} onClick={() => reader ? closeReader() : setReader(true)}><Focus size={17} /><span>Line Reader</span></button>
        <button aria-pressed={eliminate} onClick={() => setEliminate(!eliminate)} aria-label="Option eliminator"><strong>ABC</strong></button>
        <button onClick={close}><X size={17} /><span>Exit Review</span></button></>} />
    <div className="math-column review-mode-controls"><div className="seg-tabs" role="group" aria-label="Review filter">
      <button aria-pressed={!wrong} onClick={() => setWrong(false)}>All</button>
      <button aria-pressed={wrong} onClick={() => { setWrong(true); if (status(id) !== "incorrect") { const first = result.ids.findIndex((key) => status(key) === "incorrect"); if (first >= 0) jump(first); } }}>Wrong</button>
    </div><button className="button button-outline" aria-pressed={hidden} onClick={() => setHidden(!hidden)}>{hidden ? "Show answers" : "Hide answers"}</button></div>
    {question ? <QuestionTransition id={id} layout={question.type === "spr" ? "numeric" : undefined}>
      {question.type === "spr" && <ResponseDirections />}
      <div className="question-work">
      <QuestionStem question={question} prompt={prompt} toolbar={<>
        <h1 ref={questionHeading} tabIndex={-1}><span aria-hidden="true">{pageIds.indexOf(id) + 1}</span><span className="sr-only">Question {pageIds.indexOf(id) + 1}</span></h1>
        {!hidden && !entry.response && <span className="badge review-unanswered">Unanswered</span>}
      </>} />
      <section className="math-answer-pane">
        <Controls question={question} entry={entry} locked eliminate={eliminate} hide={hidden} review patch={(change) => setEliminated((current) => ({ ...current, [id]: change.eliminated ?? [] }))} />
        {!hidden && <Solution question={question} entry={entry} review />}
      </section>
      </div>
    </QuestionTransition> : <section className="math-column"><p>{wrong ? "No wrong answers in this result." : "Question unavailable."}</p></section>}
    <ExamFooter student={student} index={pageIds.indexOf(id)} count={pageIds.length} open={grid} map={() => setGrid(true)}>
      <button className="button button-outline" disabled={position <= 0} onClick={() => jump(offsets[position - 1])}>Back</button>
      <button className="button button-primary" disabled={position < 0 || position >= offsets.length - 1} onClick={() => jump(offsets[position + 1])}>Next</button>
    </ExamFooter>
    {reference && <MathReference close={() => setReference(false)} />}
    {reader && question && <LineReader key={id} prompt={prompt} close={closeReader} />}
    {calculator.opened && <CalculatorWindow open={calculator.visible} close={() => setCalculator((current) => ({ ...current, visible: false }))} />}
    {grid && <QuestionMap title={`Module ${module} question map`} close={() => setGrid(false)}
      legend={hidden ? <span>Current question</span> : <><span><i className="map-correct" /> Correct</span><span><i className="map-incorrect" /> Incorrect</span><span><i className="map-unanswered" /> Unanswered</span></>}>
      {pageIds.map((key, i) => <button key={key} className={`nav-tile ${hidden ? "" : "map-" + status(key)} ${key === id ? "current" : ""}`} aria-current={key === id ? "step" : undefined}
        aria-label={`Question ${i + 1}${hidden ? "" : ", " + status(key)}`} onClick={() => { setWrong(false); jump(result.ids.indexOf(key)); setGrid(false); }}>{i + 1}</button>)}
      {result.ids.length > 22 && <button className="button button-outline" onClick={() => { setWrong(false); jump(second ? 0 : 22); setGrid(false); }}>Module {second ? 1 : 2}</button>}
    </QuestionMap>}
  </main>;
}
