"use client";

import { ArrowLeft, Check, Flag } from "lucide-react";
import { useEffect, useRef } from "react";

type ReviewItem = { id: string; answered: boolean; flagged: boolean };

export function ModuleReview({ items, current, busy, isTest, continueTest, notice, back, jump, finish }: {
  items: ReviewItem[]; current: number; busy: boolean; isTest: boolean; continueTest: boolean; notice: string;
  back: () => void; jump: (index: number) => void; finish: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const answered = items.filter((item) => item.answered).length;
  const unanswered = items.length - answered;
  const flagged = items.filter((item) => item.flagged).length;
  useEffect(() => { heading.current?.focus(); }, []);
  return <main className="exam-math module-check">
    <header className="module-check-header">Check your work</header>
    <section className="module-check-main" aria-labelledby="module-check-title">
      <h1 id="module-check-title" ref={heading} tabIndex={-1}>Review your answers</h1>
      <p>Select a question to return to it. Submitting finalizes your answers.</p>
      <dl className="module-check-summary">
        <div><dt>Answered</dt><dd>{answered}</dd></div>
        <div><dt>Unanswered</dt><dd>{unanswered}</dd></div>
        <div><dt>For review</dt><dd>{flagged}</dd></div>
      </dl>
      <div className="module-check-board">
        <div className="module-check-grid" aria-label="Question map">
          {items.map((item, index) => <button className="module-check-tile" type="button" key={item.id}
            data-answered={item.answered} data-flagged={item.flagged} disabled={busy}
            aria-current={index === current ? "step" : undefined}
            aria-label={`Question ${index + 1}, ${item.answered ? "answered" : "unanswered"}${item.flagged ? ", marked for review" : ""}`}
            onClick={() => jump(index)}>{index + 1}{item.flagged && <Flag size={13} fill="currentColor" aria-hidden="true" />}</button>)}
        </div>
        <div className="module-check-legend"><span><i data-answered="true" /> Answered</span><span><i /> Unanswered</span><span><i data-flagged="true" /> For review</span></div>
      </div>
      {unanswered > 0 && <p className="module-check-warning"><strong>{unanswered} {unanswered === 1 ? "question" : "questions"} unanswered.</strong> Unanswered questions count as incorrect.</p>}
      {notice && <p className="module-check-warning" role="alert">{notice}</p>}
    </section>
    <footer className="module-check-footer"><div>
      <button className="button button-outline" disabled={busy} onClick={back}><ArrowLeft size={16} /> Back to {isTest ? "test" : "drill"}</button>
      <button className="button button-primary" disabled={busy} onClick={finish}><Check size={17} />{busy ? "Submitting…" : continueTest ? "Finish module" : "Submit and grade"}</button>
    </div></footer>
  </main>;
}
