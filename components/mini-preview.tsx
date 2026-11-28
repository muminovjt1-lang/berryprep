"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Clock3, RotateCcw, X } from "lucide-react";
import { message, postJson } from "@/lib/client-http";
import type { Feedback, PublicQuestion } from "@/lib/question-types";
import { MathText } from "./math-text";

export function MiniPreview({ preview, finished }: { preview: Extract<PublicQuestion, { type: "mcq" }>; finished: (seconds: number) => void }) {
  const [selected, setSelected] = useState<number>();
  const [result, setResult] = useState<{ feedback: Feedback; choiceReasons: string[] }>();
  const feedback = result?.feedback;
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState(0);
  const started = useRef(0);
  const locked = useRef(false);

  useEffect(() => {
    if (feedback) return;
    if (!started.current) started.current = Date.now();
    const timer = window.setInterval(() => setSeconds(Math.floor((Date.now() - started.current) / 1000)), 1000);
    return () => window.clearInterval(timer);
  }, [feedback]);

  async function check(index: number) {
    if (locked.current || feedback) return;
    locked.current = true;
    setSelected(index);
    setPending(true);
    setError("");
    const elapsed = Math.floor((Date.now() - started.current) / 1000);
    try {
      const outcome = await postJson<{ feedback: Feedback; choiceReasons: string[] }>("/api/check-answer", {
        mode: "preview", id: preview.id, response: String(index), requestId: crypto.randomUUID(), seconds: elapsed,
      });
      setSeconds(elapsed);
      setResult(outcome);
      finished(elapsed);
    } catch (cause) {
      setError(message(cause));
    } finally {
      locked.current = false;
      setPending(false);
    }
  }

  return <section className="preview-card live-preview" id="live-preview" tabIndex={-1} aria-labelledby="live-preview-title">
    <div className="live-preview-banner" id="live-preview-title">This one is live. Click an answer.</div>
    <div className="preview-top"><strong>7 · {preview.domain} · {preview.difficulty}</strong>
      <span className="badge badge-domain" aria-label="Elapsed time"><Clock3 size={14} /> {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</span>
    </div>
    <div className="preview-body">
      <h2><MathText>{preview.prompt}</MathText></h2>
      <fieldset className="preview-options"><legend className="sr-only">Choose an answer</legend>
        {preview.choices.map((choice, index) => {
          const state = feedback && index === feedback.answer ? "correct" : feedback && selected === index ? "wrong" : selected === index ? "selected" : "";
          return <button type="button" key={choice} className={`preview-option ${state}`} disabled={!!feedback || pending} onClick={() => void check(index)}>
            <span className="option-letter">{String.fromCharCode(65 + index)}</span><MathText>{choice}</MathText>
          </button>;
        })}
      </fieldset>
      {pending && <p className="secondary preview-feedback" role="status">Checking your answer…</p>}
      {feedback && <div className="preview-feedback live-why" aria-live="polite"><p className={feedback.isCorrect ? "text-correct" : "text-wrong"}>{feedback.isCorrect ? <Check size={16} /> : <X size={16} />} {feedback.isCorrect ? "Correct" : `Correct answer · ${String.fromCharCode(65 + Number(feedback.answer))}`}</p>
        <h3>Why</h3><ol>{feedback.explanation.map((step) => <li key={step}><MathText>{step}</MathText></li>)}</ol>
        <details><summary>Why each choice works or fails</summary><ul>{result?.choiceReasons.map((reason) => <li key={reason}><MathText>{reason}</MathText></li>)}</ul></details>
        <button type="button" className="text-link" onClick={() => { started.current = Date.now(); setSeconds(0); setSelected(undefined); setResult(undefined); }}><RotateCcw size={14} /> Try again</button>
      </div>}
      {error && <p className="text-wrong preview-feedback" role="alert">{error}</p>}
    </div>
  </section>;
}
