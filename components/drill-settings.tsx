"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useState, type ReactNode } from "react";
import { difficulties, type Difficulty } from "@/lib/question-types";

export type DifficultyChoice = readonly Difficulty[];

const maxMinutes = 1440;

export function questionCount(count: number) {
  return `${count} ${count === 1 ? "question" : "questions"}`;
}

export function useQuestionRange(total: number, defaultStart = 1, defaultCount?: number) {
  const [start, setStart] = useState<string>();
  const [size, setSize] = useState<string>();
  const [editing, setEditing] = useState<"start" | "size">();
  const first = Math.min(Math.max(Math.trunc(Number(start || defaultStart)) || 1, 1), Math.max(1, total));
  const maximum = total ? total - first + 1 : 0;
  const count = Math.min(Math.max(Math.trunc(Number(size || (defaultCount ?? maximum))) || 1, 1), maximum);
  return {
    first, maximum, count, last: first + count - 1,
    startValue: editing === "start" && start !== undefined ? start : String(first),
    countValue: editing === "size" && size !== undefined ? size : count ? String(count) : "",
    setStart, setSize,
    editStart: (value: string) => { setEditing("start"); setStart(value); },
    editSize: (value: string) => { setEditing("size"); setSize(value); },
    finishStart: () => { setEditing(undefined); if (start) setStart(String(first)); },
    finishSize: () => { setEditing(undefined); if (size) setSize(String(count)); },
  };
}

export function RangeFields({ range, total, numbered }: { range: ReturnType<typeof useQuestionRange>; total: number; numbered?: boolean }) {
  return <div className="range-fields">
    <label>{numbered ? "Start at #" : "Start at"}<input type="number" inputMode="numeric" min={1} max={Math.max(1, total)}
      value={range.startValue} disabled={!total} onChange={(event) => range.editStart(event.target.value)} onBlur={range.finishStart} /></label>
    <label>How many<input type="number" inputMode="numeric" min={1} max={Math.max(1, range.maximum)}
      value={range.countValue} disabled={!total} onChange={(event) => range.editSize(event.target.value)} onBlur={range.finishSize} /></label>
  </div>;
}

export function RangePreview({ range, total, numbered }: { range: ReturnType<typeof useQuestionRange>; total: number; numbered?: boolean }) {
  return <div className="range-preview" aria-live="polite">
    <span className="study-kicker">You’ll do</span>
    <strong>{range.count ? `${numbered ? "#" : ""}${range.first}–${range.last}` : "—"}</strong>
    <span>{range.count ? `${numbered ? questionCount(range.count) : `${range.count} of ${questionCount(total)}`}, in order` : "No matching questions"}</span>
  </div>;
}

export function DifficultySelector({ choice, change, showTier }: { choice: DifficultyChoice; change: (choice: DifficultyChoice) => void; showTier?: boolean }) {
  return <fieldset className="difficulty-options">
    <legend>Difficulty</legend>
    <div className="pill-wrap">
      {(["All", ...difficulties] as const).map((value) => {
        const active = value === "All" ? !choice.length : choice.includes(value);
        return <motion.button whileTap={{ scale: .98 }} type="button" className="filter-pill" key={value} aria-pressed={active} onClick={() => {
          if (value === "All") { change([]); return; }
          const next = active ? choice.filter((item) => item !== value) : [...choice, value];
          change(next.length === difficulties.length ? [] : next);
        }}>
          {active && <Check size={14} aria-hidden="true" />} {value === "Hard" && showTier ? "Hard — 750+ Level" : value}
        </motion.button>;
      })}
    </div>
  </fieldset>;
}

export function DrillSettings({ children, count, startLabel = "Start drill", isBonus = false, fresh, changeFresh, footer, launch }: {
  children?: ReactNode; count: number; startLabel?: string; isBonus?: boolean;
  fresh?: boolean; changeFresh?: (fresh: boolean) => void; footer?: ReactNode;
  launch: (options: { reveal: "end" | "instant"; minutes: number }) => void;
}) {
  const [reveal, setReveal] = useState<"end" | "instant">("end");
  const [timed, setTimed] = useState(false);
  const [manualMinutes, setManualMinutes] = useState<string>();
  const minutes = manualMinutes ?? (count ? String(Math.ceil(count * 1.5)) : "");
  const duration = Number(minutes);
  const validTimer = !timed || Number.isInteger(duration) && duration >= 1 && duration <= maxMinutes;

  return <form className="study-card drill-config" onSubmit={(event) => {
    event.preventDefault();
    if (count && validTimer) launch({ reveal, minutes: timed ? duration : 0 });
  }}>
    {children}
    <fieldset className="answer-settings">
      <legend>Answers</legend>
      <label className="answer-setting">
        <input type="radio" name="reveal" value="end" checked={reveal === "end"} onChange={() => setReveal("end")} />
        <span><strong>Review at the end</strong><small>Like test day</small></span>
      </label>
      <label className="answer-setting">
        <input type="radio" name="reveal" value="instant" checked={reveal === "instant"} onChange={() => setReveal("instant")} />
        <span><strong>{isBonus ? "Check each answer" : "Check as you go"}</strong><small>Answer and why, right away</small></span>
      </label>
    </fieldset>
    <div className="drill-toggles">
      <label className="drill-toggle">Timer<input type="checkbox" checked={timed} onChange={(event) => {
        setTimed(event.target.checked);
        if (!event.target.checked) setManualMinutes(undefined);
      }} /></label>
      {timed && <label className="drill-number">
        {isBonus ? "Minutes · SAT pace" : "Time limit (minutes) · SAT pace"}
        <input type="number" inputMode="numeric" min={1} max={maxMinutes} required value={minutes} onChange={(event) => setManualMinutes(event.target.value)} />
      </label>}
      {changeFresh && <label className="drill-toggle">Only new questions<input type="checkbox" checked={!!fresh} onChange={(event) => changeFresh(event.target.checked)} /></label>}
    </div>
    <div className="drill-footer">
      {footer && <div className="drill-match" aria-live="polite">{footer}</div>}
      <button type="submit" className="button button-primary" disabled={!count || !validTimer}>{startLabel}<ArrowRight size={17} aria-hidden="true" /></button>
    </div>
  </form>;
}
