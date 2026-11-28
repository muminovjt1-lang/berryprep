"use client";

import { useState, type FormEvent } from "react";
import { examDates, isStudyGoal, targetScores, type StudyGoal } from "@/lib/goals";
import { message } from "@/lib/client-http";
import { Modal } from "./modal";

const months = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

export function GoalModal({ goal, save, close, skip }: { goal?: StudyGoal; save: (goal: StudyGoal) => Promise<void>; close: () => void; skip: () => void }) {
  const [score, setScore] = useState(goal?.targetScore ?? 750);
  const [custom, setCustom] = useState(goal?.examDate ?? "");
  const [date, setDate] = useState<string>(goal?.examDate ? (examDates.some((day) => day === goal.examDate) ? goal.examDate : "custom") : "");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = { targetScore: score, examDate: date === "custom" ? custom : date || null };
    if (!isStudyGoal(next)) { setError("Enter a valid exam date."); return; }
    setPending(true);
    setError("");
    try { await save(next); close(); }
    catch (cause) { setError(message(cause)); }
    finally { setPending(false); }
  }

  return <Modal title="What score are you aiming for?" className="goal-modal" close={() => { if (!pending) skip(); }}>
    <form className="goal-form" onSubmit={submit}>
      <label>Target score in Math<select value={score} onChange={(event) => setScore(Number(event.target.value))}>{targetScores.map((value) => <option key={value}>{value}</option>)}</select></label>
      <fieldset><legend>Exam date</legend><div className="goal-dates">
        {examDates.map((day) => <button type="button" key={day} aria-pressed={date === day} onClick={() => setDate(day)}><strong>{months.format(new Date(day + "T12:00:00Z"))}</strong><small>Sat {day.slice(0, 4)}</small></button>)}
        <button type="button" aria-pressed={!date} onClick={() => setDate("")}>Not booked yet</button>
        <button type="button" aria-pressed={date === "custom"} onClick={() => setDate("custom")}>Another date</button>
      </div></fieldset>
      {date === "custom" && <label>Custom exam date<input type="date" required min="2000-01-01" max="2099-12-31" value={custom} onChange={(event) => setCustom(event.target.value)} /></label>}
      {error && <p className="text-wrong" role="alert">{error}</p>}
      <div className="button-row"><button type="submit" className="button button-primary" disabled={pending}>{pending ? "Saving…" : "Save goal"}</button><button type="button" className="button button-outline" disabled={pending} onClick={skip}>Skip for now</button></div>
    </form>
  </Modal>;
}
