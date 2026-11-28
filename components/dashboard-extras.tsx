"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, Lightbulb, Quote, ArrowRight, Shuffle, Target, Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import { concepts, formulaCards } from "@/lib/daily-math";
import { daysToExam, type StudyGoal } from "@/lib/goals";
import { mathQuotes } from "@/lib/mathQuotes";
import { MathText } from "./math-text";
import { Modal } from "./modal";

const examLabel = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function QuoteBanner({ day }: { day: number }) {
  const [index, setIndex] = useState<number>();
  useEffect(() => {
    let previous = -1;
    try { previous = Number(sessionStorage.getItem("berryprep.quote") ?? -1); } catch {}
    const next = previous >= 0 && previous < mathQuotes.length ? (previous + 1) % mathQuotes.length : Math.floor(Math.random() * mathQuotes.length);
    setIndex(next);
    try { sessionStorage.setItem("berryprep.quote", String(next)); } catch {}
  }, []);
  const shown = index ?? day % mathQuotes.length;
  return <button type="button" className="daily-quote quote-cycle" aria-label="Show next motivational quote" onClick={() => {
    const next = (shown + 1) % mathQuotes.length;
    setIndex(next);
    try { sessionStorage.setItem("berryprep.quote", String(next)); } catch {}
  }}><Quote aria-hidden="true" size={19} /><span aria-live="polite">{mathQuotes[shown]}</span><ArrowRight aria-hidden="true" size={16} /></button>;
}

function FormulaQuiz({ order, close }: { order: number[]; close: () => void }) {
  const [responses, setResponses] = useState<number[]>([]);
  const complete = responses.length === order.length;
  const currentIndex = complete ? order.length - 1 : responses.length;
  const card = formulaCards[order[currentIndex]];
  const score = responses.filter((choice, index) => choice === formulaCards[order[index]].answer).length;
  return <Modal title="Today’s formula quiz" close={close}>
    {complete ? <div className="formula-quiz"><h3>{score} / {order.length} correct</h3><p className="secondary">Review any formula from the daily cards.</p><button className="button button-primary" onClick={close}>Done</button></div> :
      <div className="formula-quiz"><p className="study-kicker">Question {currentIndex + 1} of {order.length}</p><p><MathText>{card.prompt}</MathText></p>
        {card.choices.map((choice, index) => <button type="button" className="button button-outline" key={choice} onClick={() => setResponses([...responses, index])}><MathText>{choice}</MathText></button>)}</div>}
  </Modal>;
}

type Solver = { position: number; solved: number; accuracy?: number; is_you: boolean };

function WeeklySolvers({ signedIn }: { signedIn: boolean }) {
  const [solvers, setSolvers] = useState<Solver[]>();
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    if (!signedIn) return;
    const controller = new AbortController();
    fetch("/api/leaderboard", { signal: controller.signal }).then(async (response) => {
      if (!response.ok) throw new Error("Leaderboard unavailable");
      const payload = await response.json() as { solvers: Solver[] };
      if (!controller.signal.aborted) setSolvers(payload.solvers);
    }).catch(() => { if (!controller.signal.aborted) setUnavailable(true); });
    return () => controller.abort();
  }, [signedIn]);
  return <section className="study-card daily-card"><h2><Trophy size={16} /> Top solvers</h2>
    {!signedIn ? <Link href="/login" className="text-link">Sign in for weekly rankings</Link> :
      unavailable ? <p className="secondary">Weekly rankings are temporarily unavailable.</p> :
      solvers?.length ? <ol className="daily-leaders">{solvers.map((solver, index) => <li key={index}><b>#{solver.position}</b><span>{solver.is_you ? "You" : "BerryPrep student"}</span><strong>{solver.solved} solved{solver.accuracy === undefined ? "" : ` · ${solver.accuracy}%`}</strong></li>)}</ol> :
      <p className="secondary">{solvers ? "No correct answers recorded this week." : "This week’s distinct correct answers."}</p>}
  </section>;
}

export function DashboardExtras({ day, goal, openGoal, signedIn }: { day: number; goal?: StudyGoal; openGoal: () => void; signedIn: boolean }) {
  const [rotation, setRotation] = useState(0);
  const [detail, setDetail] = useState(false);
  const [formulaIndex, setFormulaIndex] = useState(0);
  const [quiz, setQuiz] = useState(false);
  const order = Array.from({ length: formulaCards.length }, (_, index) => (day + index) % formulaCards.length);
  const formula = formulaCards[order[formulaIndex]];
  const concept = concepts[(day + rotation) % concepts.length];
  const left = goal?.examDate ? daysToExam(goal.examDate) : null;
  return <aside className="dashboard-extras" id="daily-tools" aria-label="Daily dashboard tools">
    <section className="study-card daily-card goal-card"><h2><Target size={16} /> Your goal</h2>
      {goal && <div><strong className="goal-score">{goal.targetScore}</strong><span className="secondary"> / 800 Math</span></div>}
      <p className="secondary">{goal?.examDate && left !== null ? `${left > 0 ? `${left} day${left === 1 ? "" : "s"} to go` : left === 0 ? "Test day is today" : "Exam date passed"} · ${examLabel.format(new Date(goal.examDate + "T12:00:00Z"))}` : goal ? "No exam date booked." : "Give your practice a target."}</p>
      <button className="button button-outline" onClick={openGoal}>{goal ? "Edit goal" : "Set my goal"}</button>
    </section>
    <section className="study-card daily-card"><h2><Lightbulb size={16} /> Math concept of the day</h2><strong>{concept[0]}</strong><p className="secondary">{concept[1]}</p>
      {detail && <p><MathText>{concept[2]}</MathText></p>}
      <div className="button-row"><button className="text-link" aria-expanded={detail} onClick={() => setDetail(!detail)}>{detail ? "Hide explanation" : "Press to learn"}</button><button className="text-link" onClick={() => { setRotation(rotation + 1); setDetail(false); }}><Shuffle size={14} /> Spin another</button></div>
    </section>
    <section className="study-card daily-card"><h2>Formula of the day</h2>
      <div className="formula-heading"><span className="study-kicker">{formulaIndex + 1} of {order.length}</span><div><button className="icon-button" aria-label="Previous formula" onClick={() => setFormulaIndex((formulaIndex + order.length - 1) % order.length)}><ChevronLeft size={16} /></button><button className="icon-button" aria-label="Next formula" onClick={() => setFormulaIndex((formulaIndex + 1) % order.length)}><ChevronRight size={16} /></button></div></div>
      <strong>{formula.name}</strong><p className="daily-formula"><MathText>{formula.formula}</MathText></p>
      <button className="button button-outline" onClick={() => setQuiz(true)}>Test today’s 10</button>
    </section>
    <WeeklySolvers signedIn={signedIn} />
    {quiz && <FormulaQuiz order={order} close={() => setQuiz(false)} />}
  </aside>;
}
