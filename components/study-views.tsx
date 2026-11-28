"use client";

import Link from "next/link";
import { Modal } from "./modal";
import { CollectionFilters } from "./question-filters";
import { sortExamsChronologically } from "@/lib/examCodenames";
import { motion } from "framer-motion";
import { DropList } from "./drop-list";
import { BerryMascot } from "./BerryMascot";
import { DashboardExtras, QuoteBanner } from "./dashboard-extras";
import { mathQuotes } from "@/lib/mathQuotes";
import type { StudyGoal } from "@/lib/goals";
import { StudyLink, navigateStudy } from "./study-link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Check, ClipboardList, Crosshair, Flame, LineChart, Play, Share2, Sparkles, Target, Trophy, X, Zap, ExternalLink, Timer, History } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { message, postJson } from "@/lib/client-http";
import { dateKey, durationLabel, monday, personas, recentScore, streak, summarize, weekDays } from "@/lib/progress";
import { domains, type Domain, type PublicQuestion } from "@/lib/question-types";
import { skillFor, skills } from "@/lib/skills";
import { formats, type Format, type Progress, type Result, type Session, type TestForm } from "@/lib/study-types";
import type { Launch, Pack } from "./workspace";
import { DifficultySelector, DrillSettings, questionCount, RangeFields, RangePreview, useQuestionRange, type DifficultyChoice } from "./drill-settings";

export { Modal } from "./modal";

type Summary = ReturnType<typeof summarize>;
type Start = (launch: Launch) => void;
const stamp = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" });
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function PageHeading({ label, title, detail, actions }: { label: string; title: string; detail: string; actions?: ReactNode }) {
  return <div className="page-heading"><div>{label && <p className="study-kicker">{label}</p>}<h1>{title}</h1><p>{detail}</p></div>{actions}</div>;
}

function Meter({ value, label }: { value: number; label: string }) {
  return <span className={`study-meter ${value >= 80 ? "meter-green" : value > 0 && value < 45 ? "meter-rose" : ""}`} role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}><span style={{ "--meter-fill": value / 100 } as CSSProperties} /></span>;
}

const testFormats: Record<Format, { name: string; detail: string; count: string }> = {
  adaptive: { name: "Full adaptive test", detail: "Two modules with a difficulty route after Module 1.", count: "44 questions · 70 min" },
  first: { name: "Module 1", detail: "Mix of easy, medium, and hard questions.", count: "22 questions · 35 min" },
  hard: { name: "Module 2 · Hard", detail: "Where 700+ is won.", count: "22 questions · 35 min" },
  easy: { name: "Module 2 · Easy", detail: "Build speed on easy and medium questions.", count: "22 questions · 35 min" },
};

function Trend({ progress, lookup, title = "Your trend" }: { progress: Progress; lookup: Map<string, PublicQuestion>; title?: string }) {
  const [metric, setMetric] = useState<"score" | "practice">("score");
  const [active, setActive] = useState<number>();
  const points = useMemo(() => {
    const days = new Map<string, { date: number; score: number | null; test: number | null; count: number }>();
    const history = progress.attempts.filter(({ date }) => date > 0).sort((a, b) => a.date - b.date);
    history.forEach((attempt, index) => {
      const id = dateKey(attempt.date);
      const previous = days.get(id);
      days.set(id, { date: attempt.date, score: recentScore(history.slice(Math.max(0, index - 29), index + 1), lookup), test: null, count: (previous?.count ?? 0) + 1 });
    });
    for (const result of [...progress.results].reverse()) {
      if (!result.test || result.date === 0) continue;
      const id = dateKey(result.date);
      const previous = days.get(id);
      days.set(id, { date: result.date, score: previous?.score ?? null, count: previous?.count ?? 0, test: result.score });
    }
    return [...days.values()].sort((a, b) => a.date - b.date).slice(-18);
  }, [progress, lookup]);
  const max = metric === "score" ? 800 : Math.max(5, ...points.map((point) => point.count));
  const min = metric === "score" ? 200 : 0;
  const pos = (index: number, value: number) => [52 + 698 * (points.length === 1 ? 0.5 : index / Math.max(1, points.length - 1)), 149 - 125 * (value - min) / (max - min)];
  function curve(key: "score" | "test" | "count") {
    const values = points.flatMap((point, i) => point[key] === null ? [] : [pos(i, point[key])]);
    return values.map(([x,y], i) => {
      if (i === 0) return `M${x},${y}`;
      const [px,py] = values[i-1];
      const center = (x+px)/2;
      return `C${center},${py} ${center},${y} ${x},${y}`;
    }).join(" ");
  }
  return <section className="study-card chart-card">
    <div className="card-heading"><div><h2>{title}</h2><p>See how practice adds up over time.</p></div><div className="seg-tabs" aria-label="Trend metric"><button aria-pressed={metric === "score"} onClick={() => { setMetric("score"); setActive(undefined); }}>Score</button><button aria-pressed={metric === "practice"} onClick={() => { setMetric("practice"); setActive(undefined); }}>Practices</button></div></div>
    {points.length === 0 ? <div className="chart-empty"><LineChart size={26} /><p>Complete a session to see your trend here.</p></div> : <>
      <div className="chart-frame">
        <svg viewBox="0 0 780 180" role="group" aria-label={metric === "score" ? "Scores over time" : "Answers over time"}>
          {[0,1,2,3].map((i) => { const value = Math.round(min + (max-min)*i/3); const [,y] = pos(0,value); return <g key={i}><line x1={46} x2={755} y1={y} y2={y} /><text x={4} y={y+4}>{value}</text></g>; })}
          <path className="trend-blue" d={curve(metric === "score" ? "score" : "count")} />
          {metric === "score" && <path className="trend-green" d={curve("test")} />}
          {points.map((point, i) => {
            const value = metric === "score" ? point.score ?? point.test : point.count;
            if (value === null) return null;
            const [x,y] = pos(i,value);
            const second = metric === "score" && point.test !== null ? pos(i,point.test) : null;
            return <g key={point.date}>
              {second && <circle className="trend-dot-green" cx={second[0]} cy={second[1]} r={5} />}
              <circle className="trend-dot" cx={x} cy={y} r={active === i ? 7 : 4} tabIndex={0} onFocus={() => setActive(i)} onMouseEnter={() => setActive(i)} aria-label={`${stamp.format(point.date)}, ${value}`} />
              {(i === 0 || i === points.length-1) && <text x={x} y={172} textAnchor="middle">{new Date(point.date).toLocaleDateString("en",{month:"short",day:"numeric"})}</text>}
            </g>;
          })}
        </svg>
      </div>
      <div className="chart-legends"><span><i />{metric === "score" ? "Estimated score" : "Answers"}</span>{metric === "score" && <span><i />Full test</span>}{active !== undefined && points[active] && <strong>{stamp.format(points[active].date)} · {metric === "score" ? `Estimate ${points[active].score ?? "—"} · Test ${points[active].test ?? "—"}` : `${points[active].count} answers`}</strong>}</div>
    </>}
  </section>;
}

export function DashboardView({ progress, summary, lookup, warmup, resume, goal, openGoal, signedIn }: { progress: Progress; summary: Summary; lookup: Map<string, PublicQuestion>; warmup: () => void; resume: (id: string) => void; goal?: StudyGoal; openGoal: () => void; signedIn: boolean }) {
  const [identity, setIdentity] = useState({ name: "CR7 Calculator", greeting: "Welcome" });
  const [today, setToday] = useState<Date>();
  useEffect(() => {
    const date = new Date();
    const hour = date.getHours();
    let previous = -1;
    try { previous = Number(sessionStorage.getItem("berryprep.persona") ?? "-1"); } catch {}
    const next = previous < 0 ? Math.floor(Math.random()*personas.length) : (previous + 1 + Math.floor(Math.random()*(personas.length-1))) % personas.length;
    try { sessionStorage.setItem("berryprep.persona", String(next)); } catch {}
    setIdentity({ name: personas[next], greeting: hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening" });
    setToday(date);
    const timer = window.setInterval(() => setToday(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);
  const practice = today ? streak(progress.attempts, today) : { total: 0, days: new Set<string>() };
  const weak = [...summary.bySkill].filter((skill) => skill.total > 0).sort((a,b) => a.percent-b.percent || b.total-a.total).slice(0,3);
  const estimate = recentScore(progress.attempts,lookup);
  const weekly = today ? progress.attempts.filter(({ date }) => date >= monday(today).getTime()).length : 0;
  const session = progress.session ?? Object.values(progress.drafts ?? {}).at(-1);
  const left = session?.ids.filter((id) => !session.entries[id]?.response).length ?? 0;
  const day = today ? Math.floor((today.getTime() + 5 * 3600000) / 86400000) : 0;
  return <>
    <header className="page-heading v62-greeting"><div><h1>{identity.greeting}, <span>{identity.name}.</span></h1></div>
      <div className="dashboard-badges"><span><Flame size={16} /> {practice.total} day streak</span><span><Trophy size={16} /> {estimate === null ? "Practice score pending" : `${estimate} · Practice estimate`}</span></div>
    </header>
    <QuoteBanner day={day} />
    <div className="v62-dashboard"><div className="dashboard-main"><div className="dashboard-grid">

      <motion.section className="study-card warmup-card" whileHover={{ y: -4 }}>
        <div className="warmup-content"><div className="warmup-icon"><Zap size={20} /></div><p className="warmup-tag">Today’s plan</p><h2>Quick 5</h2><p>Five skills. Seven minutes. Go.</p><button className="button warmup-button" onClick={warmup}>Start Quick 5 <ArrowRight size={16} /></button></div>
        <div className="warmup-mascot"><BerryMascot pose="waving" size={164} /></div>
      </motion.section>
      <motion.section className="study-card focus-card" whileHover={{ y: -4 }}>
        <div className="card-heading"><div><span className="feature-icon blue-icon"><Target size={19} /></span><h2>Work on these</h2></div><StudyLink className="text-link" href="/question-bank">All skills <ArrowRight size={15} /></StudyLink></div>
        {weak.length ? <ul className="focus-list">{weak.map(({ id, name, percent }) => <li key={id}><div><span>{name}</span><strong>{percent}%</strong></div><Meter value={percent} label={name} /></li>)}</ul> : <p className="empty-small">Answer a few questions to see which skills need the most work.</p>}
      </motion.section>
      <section className="study-card compact-card"><div className="card-heading"><div><span className="feature-icon warm-icon"><Flame size={19} /></span><h2>This week</h2><p>{practice.total} day streak</p></div></div><div className="streak-days">{(today ? weekDays(today) : weekdays.map(() => null)).map((day,i) => <div key={i}><span>{weekdays[i]}</span><span className={day && practice.days.has(dateKey(day)) ? "done" : day && today && dateKey(day) === dateKey(today) ? "today" : ""}>{day && practice.days.has(dateKey(day)) ? <Check size={16} /> : day?.getDate() ?? "·"}</span></div>)}</div></section>
      <section className="study-card compact-card dashboard-resume"><div className="card-heading"><div><span className="feature-icon blue-icon"><Play size={18} /></span><h2>Continue where you left off</h2><p>{session ? `${session.title} · ${session.test ? `Module ${session.module} · ` : ""}${left} remaining` : "Your unfinished drills and tests will appear here."}</p></div></div>{session ? <button className="button button-primary" onClick={() => resume(session.id)}>Continue <ArrowRight size={16} /></button> : <StudyLink className="button button-outline" href="/question-bank">Find a drill</StudyLink>}</section>
    </div>
    <div className="study-kpis">
      <article className="study-card"><span className="feature-icon blue-icon"><Trophy size={19} /></span><div><p>Estimated score</p><strong>{estimate ?? "—"}</strong><small>Math estimate · 200–800</small></div></article>
      <article className="study-card"><span className="feature-icon green-icon"><Crosshair size={19} /></span><div><p>Accuracy</p><strong>{progress.attempts.length ? `${summary.percent}%` : "—"}</strong><Meter value={summary.percent} label="Overall accuracy" /><small>{summary.correct} of {progress.attempts.length} answers right</small></div></article>
      <article className="study-card"><span className="feature-icon sky-icon"><CalendarDays size={19} /></span><div><p>Questions this week</p><strong>{weekly}</strong><small>Since Monday</small></div></article>
    </div>
    <Trend progress={progress} lookup={lookup} />
    <section className="study-card recent-card"><div className="card-heading"><h2>Recent</h2><StudyLink className="text-link" href="/my-results">See all <ArrowRight size={15} /></StudyLink></div>
      {progress.results.length ? <ul>{progress.results.slice(0, 3).map((result) => <li key={result.id}><span className="feature-icon blue-icon"><History size={17} /></span><div><strong>{result.title}</strong><small>{result.date ? stamp.format(result.date) : "Earlier practice"}</small></div><strong>{result.test ? `${result.score} / 800` : `${result.correct} / ${result.ids.length}`}</strong></li>)}</ul> : <p className="empty-small">Finished drills and tests will appear here.</p>}
    </section></div><DashboardExtras day={day} goal={goal} openGoal={openGoal} signedIn={signedIn} /></div>
  </>;
}

const bankDrillLimit = 15;
const bonusChunkSize = 10;

export function DrillView({ bank, summary, launch, pack, hardMode }: { bank: PublicQuestion[]; summary: Summary; launch: Start; pack?: Pack; hardMode?: () => void }) {
  const params = useSearchParams();
  const preset = domains.find((domain) => domain === params.get("domain"));
  const [selectedDomains, setDomains] = useState<Domain[]>(preset ? [preset] : [...domains]);
  const [selectedSkills, setSkills] = useState<number[]>([]);
  const [difficulty, setDifficulty] = useState<DifficultyChoice>([]);
  const [dropFilter, setDropFilter] = useState("");
  const [fresh, setFresh] = useState(false);
  const [inOrder, setInOrder] = useState(false);
  const available = bank.filter((question) => (inOrder || (selectedDomains.includes(question.domain) &&
    (!selectedSkills.length || selectedSkills.includes(skillFor(question.id, question.domain, question.subtopic))))) &&
    (!difficulty.length || difficulty.includes(question.difficulty)) &&
    (!dropFilter || question.drop_name === dropFilter) && (!fresh || !summary.byQuestion.has(question.id)));
  const range = useQuestionRange(available.length);
  const count = pack ? range.count : Math.min(available.length, bankDrillLimit);

  const packSkills = useMemo(() => {
    const stats = new Map<number, { answered: number; correct: number }>();
    if (!pack) return stats;
    for (const question of bank) {
      const id = skillFor(question.id, question.domain, question.subtopic);
      const record = stats.get(id) ?? { answered: 0, correct: 0 };
      const attempt = summary.byQuestion.get(question.id)?.latest;
      if (attempt) {
        record.answered++;
        if (attempt.feedback.isCorrect) record.correct++;
      }
      stats.set(id, record);
    }
    return stats;
  }, [bank, pack, summary.byQuestion]);
  const shownSkills = summary.bySkill.filter((skill) => selectedDomains.includes(skill.domain) && (!pack || packSkills.has(skill.id)));
  const focusSkills = pack ? [] : summary.bySkill.filter((skill) => skill.total >= 2 && skill.percent < 100)
    .sort((a, b) => a.percent - b.percent || b.total - a.total).slice(0, 3);


  function applyDomains(next: Domain[]) {
    setDomains(next);
    setSkills([]);
    range.setStart(undefined);
  }

  function changeDomain(domain: Domain) {
    setDomains((current) => current.includes(domain) ? current.filter((item) => item !== domain) : [...current, domain]);
    setSkills((current) => current.filter((id) => skills[id].domain !== domain));
    range.setStart(undefined);
  }

  function start(options: { reveal: Session["reveal"]; minutes: number }) {
    const ids = available.map(({ id }) => id);
    if (!pack) {
      for (let index = ids.length - 1; index > 0; index--) {
        const next = Math.floor(Math.random() * (index + 1));
        [ids[index], ids[next]] = [ids[next], ids[index]];
      }
    }
    launch({ ...options, title: pack?.title ?? "Skill drill", ids: pack ? ids.slice(range.first - 1, range.last) : ids.slice(0, count), source: pack?.id });
  }

  return <div className="practice-setup">
    {pack && <StudyLink className="text-link back-to-packs" href="/drops"><ArrowLeft size={15} /> Drops</StudyLink>}
    <PageHeading label={pack ? "" : "Practice"} title={pack?.title ?? "Question Bank"} detail={pack ? `${pack.ids.length} questions · Full Test & Practice` : "Choose the skills you want to work on and build a focused drill."}
      actions={hardMode && <motion.button whileTap={{ scale: .98 }} className="button button-primary" onClick={hardMode}>Practice Hard Mode (750–800)</motion.button>} />
    {pack && <div className="seg-tabs drop-mode" role="group" aria-label="Question order">
      <button type="button" aria-pressed={!inOrder} onClick={() => { setInOrder(false); range.setStart(undefined); }}>By skill</button>
      <button type="button" aria-pressed={inOrder} onClick={() => { setInOrder(true); range.setStart(undefined); }}>In order (#1, #2…)</button>
    </div>}
    <div className="bank-layout practice-layout">
      <div className="practice-filters">
        {focusSkills.length > 0 && <section className="study-card drill-focus">
          <div className="card-heading"><h2>Skills to work on</h2></div>
          <div className="drill-focus-grid">{focusSkills.map((skill) =>
            <button type="button" className="skill-tile" key={skill.id} aria-pressed={selectedSkills.includes(skill.id)} onClick={() => {
              setDomains([skill.domain]);
              setSkills([skill.id]);
              range.setStart(undefined);
            }}><strong>{skill.name}</strong><small>{skill.percent}% accuracy · {skill.total} attempted</small></button>)}</div>
        </section>}
        {inOrder ? <section className="study-card ordered-drop"><h2>Pack order</h2><p className="secondary">Showing matching questions in their original Drop order.</p>
          {available.length ? <ol>{available.map((question) => <li key={question.id}><span>{bank.indexOf(question) + 1}</span><strong>{skills[skillFor(question.id, question.domain, question.subtopic)]?.name}</strong><span className={`difficulty ${question.difficulty.toLowerCase()}`}>{question.difficulty}</span></li>)}</ol> : <p className="empty-small">No questions match these settings.</p>}
        </section> : <>
          <section className="study-card bank-domains"><div className="card-heading"><h2>Domains</h2><div className="inline-actions"><button onClick={() => applyDomains([...domains])}>Select all</button><button onClick={() => applyDomains([])}>Clear</button></div></div><div className="pill-wrap">{domains.map((domain) => <button className="filter-pill" key={domain} aria-pressed={selectedDomains.includes(domain)} onClick={() => changeDomain(domain)}>{domain}</button>)}</div></section>
          <section className="study-card skills-panel"><div className="card-heading"><div><h2>Skills</h2><p>{selectedSkills.length ? `${selectedSkills.length} selected` : "All skills in the selected domains"}</p></div>{selectedSkills.length > 0 && <button className="text-link" onClick={() => { setSkills([]); range.setStart(undefined); }}>Clear skills</button>}</div>
            {shownSkills.length ? <div className="skills-grid">{shownSkills.map(({ id, name, total, percent }) => {
              const stats = packSkills.get(id);
              const attempts = stats?.answered ?? total;
              const accuracy = stats?.answered ? Math.round(100 * stats.correct / stats.answered) : percent;
              return <button className="skill-tile" key={id} aria-pressed={selectedSkills.includes(id)} onClick={() => { setSkills((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]); range.setStart(undefined); }}>
                <span className="skill-title">{name}</span>
                {attempts > 0 && <Meter value={accuracy} label={`${name} accuracy`} />}
                <small>{attempts ? `${accuracy}% accuracy` : "Not started"}</small>
              </button>;
            })}</div> : <p className="empty-small">Select a domain with questions to see its skills.</p>}
          </section>
        </>}
      </div>
      <DrillSettings count={count} fresh={fresh} changeFresh={(value) => { setFresh(value); range.setStart(undefined); }} launch={start}
        footer={<><p>{questionCount(available.length)} {available.length === 1 ? "matches" : "match"}</p>{!pack && available.length > bankDrillLimit && <p>Up to {bankDrillLimit} per drill</p>}</>}>
        {!pack && <h2>Drill settings</h2>}
        {!pack && <CollectionFilters drop={dropFilter} changeDrop={setDropFilter} />}
        <DifficultySelector showTier={!pack} choice={difficulty} change={(value) => { setDifficulty(value); range.setStart(undefined); }} />
        {pack && <fieldset className="range-settings"><legend>How many questions</legend>
          <RangePreview range={range} total={available.length} />
          <RangeFields range={range} total={available.length} />
          <p className="secondary">Friends who choose the same skills and numbers get the same questions in the same order.</p>
          {(fresh || difficulty.length > 0 || !inOrder && available.length !== bank.length) && <p className="secondary">The range is numbered within the matching questions.</p>}
        </fieldset>}
      </DrillSettings>
    </div>
    {!pack && <section className="study-card educator-banner"><div><h2>Need more questions?</h2><p className="secondary">Explore College Board’s official Educator Question Bank.</p></div><a className="button button-outline" href="https://satsuitequestionbank.collegeboard.org/" target="_blank" rel="noreferrer">Educator Question Bank <ExternalLink size={15} /></a></section>}
  </div>;
}

export function BonusSetView({ pack, summary, launch }: { pack: Pack; summary: Summary; launch: Start }) {
  const total = pack.ids.length;
  const answered = pack.ids.filter((id) => summary.byQuestion.has(id)).length;
  const next = pack.ids.findIndex((id) => !summary.byQuestion.has(id)) + 1;
  const initial = next || 1;
  const range = useQuestionRange(total, initial, Math.min(total - initial + 1, bonusChunkSize - (initial - 1) % bonusChunkSize));

  return <div className="practice-setup">
    <StudyLink className="text-link back-to-packs" href="/bonus-sets"><ArrowLeft size={15} /> Bonus Sets</StudyLink>
    <PageHeading label="" title={pack.title} detail={`${questionCount(total)}. Pick a start and a size.`} />
    <div className="bank-layout practice-layout">
      <div className="bonus-configuration">
        <section className="study-card bonus-progress">
          <div className="card-heading"><h2>Your progress</h2><span className="secondary">{answered} / {total} answered</span></div>
          <Meter value={total ? Math.round(answered / total * 100) : 0} label={`${pack.title} progress`} />
          <p className="secondary">{next ? <>Next new question: <strong>#{next}</strong></> : total ? "All questions answered." : "No questions in this set."}</p>
        </section>
        <section className="study-card bonus-quick-pick">
          <h2>Quick pick</h2>
          <div className="bonus-chunks">{Array.from({ length: Math.ceil(total / bonusChunkSize) }, (_, index) => {
            const start = index * bonusChunkSize;
            const end = Math.min(start + bonusChunkSize, total);
            const size = end - start;
            const done = pack.ids.slice(start, end).filter((id) => summary.byQuestion.has(id)).length;
            return <button className="bonus-chunk" type="button" key={start} aria-pressed={range.first === start + 1 && range.count === size}
              onClick={() => { range.setStart(String(start + 1)); range.setSize(String(size)); }}>
              <strong>#{start + 1}–{end}</strong>
              <small className={done === size ? "chunk-done" : undefined}>{done === size ? "Done" : done ? `${done} / ${size} answered` : "Not started"}</small>
            </button>;
          })}</div>
          <RangeFields range={range} total={total} numbered />
        </section>
      </div>
      <DrillSettings isBonus count={range.count} startLabel={range.count ? `Start #${range.first}–${range.last}` : "Start set"}
        launch={(options) => launch({ ...options, title: pack.title, ids: pack.ids.slice(range.first - 1, range.last), source: pack.id })}>
        <RangePreview range={range} total={total} numbered />
      </DrillSettings>
    </div>
  </div>;
}

export function PacksView({ packs, drop, summary, tests, results, mistakes, launch }: { packs: Pack[]; drop: boolean; summary: Summary; tests: TestForm[]; results: Result[]; launch: Start; mistakes: (ids: string[]) => void }) {
  const [year, setYear] = useState<number>();
  const shown = packs.filter((pack) => !year || pack.year === year);
  const years = Array.from(new Set(packs.flatMap((item) => item.year ? [item.year] : []))).sort((a, b) => b - a);
  return <>
    <PageHeading label="Practice" title={drop ? "Drops" : "Bonus Sets"} detail={drop ? "Work through eight dated packs of original Digital SAT Math questions." : "Focused sets for high-yield skills and harder question types."} actions={drop && <div className="seg-tabs" aria-label="Filter by year">{[undefined, ...years].map((item) => <button key={item ?? "all"} aria-pressed={year === item} onClick={() => setYear(item)}>{item ?? "All"}</button>)}</div>} />
    {drop ? <DropList packs={shown} featured={!year ? packs[0] : undefined} summary={summary} tests={tests} results={results} launch={launch} upcomingVisible={!year || year === 2026} /> : <div className="pack-grid">{shown.map((pack) => {
      const done = pack.ids.filter((id) => summary.byQuestion.has(id)).length;
      const missed = pack.ids.filter((id) => summary.byQuestion.get(id)?.latest.feedback.isCorrect === false).length;
      const Icon = Sparkles;
      const label = "Open set";
      return <article className="study-card pack-card practice-pack bonus-card" key={pack.id}>
        <StudyLink className="pack-open" href={`/bonus-sets/${pack.id}`} aria-label={`${label} · ${pack.title}`}>
          <div className="pack-top"><span className="feature-icon blue-icon"><Icon size={21} /></span></div>
          <h2>{pack.title}</h2><p>{pack.detail ?? `${pack.ids.length} questions across multiple domains.`}</p>
          <div className="pack-progress"><span>{done} / {pack.ids.length} attempted</span><Meter value={pack.ids.length ? Math.round(done/pack.ids.length*100) : 0} label={`${pack.title} progress`} /></div>
          <span className="button button-outline">{label} <ArrowRight size={15} /></span>
        </StudyLink>
        {missed > 0 && <button className="text-link" onClick={() => mistakes(pack.ids)}>{missed} {missed === 1 ? "mistake" : "mistakes"} to review <ArrowRight size={14} /></button>}
      </article>;
    })}</div>}
  </>;
}

export function TestsView({ tests, launch, results }: { tests: TestForm[]; launch: Start; results: Result[] }) {
  const query = useSearchParams().get("test");
  const [picked, setSelected] = useState<TestForm>();
  const published = tests.filter((test) => !test.archived);
  const years = Array.from(new Set(published.map((test) => test.year))).sort((a, b) => b - a);
  const selected = picked ?? published.find((test) => test.id === query);
  function close() {
    setSelected(undefined);
    if (query) navigateStudy("/full-tests");
  }
  const [year, setYear] = useState<number>();
  return <>
    <PageHeading label="Practice" title="Full Tests" detail="Simulate test day with 35-minute modules and an adaptive second module."
      actions={<div className="seg-tabs" aria-label="Filter tests by year">{[undefined, ...years].map((item) => <button key={item ?? "all"} aria-pressed={year === item} onClick={() => setYear(item)}>{item ?? "All"}</button>)}</div>} />
    <div className="pack-grid">{sortExamsChronologically(published.filter((test) => !year || test.year === year)).map((test) => {
      const scores = results.filter((result) => result.test && (result.formId === test.id || result.title.startsWith(test.title + " · ")));
      const latest = scores[0]?.score;
      const best = scores.length ? Math.max(...scores.map(({ score }) => score)) : undefined;
      return <motion.article whileHover={{ y: -4 }} className="study-card pack-card test-card" key={test.id}><div className="pack-top"><span className="feature-icon blue-icon"><ClipboardList size={20} /></span><span className={`test-tag ${scores.length ? "test-done" : ""}`}>{scores.length ? <><Check size={13} /> Done</> : "Not started"}</span></div><h2>{test.title}</h2><p className="test-meta"><Timer size={15} /> 70 min <span>·</span> 44 questions <span>·</span> {test.year}</p>
        <div className="test-scores"><div><small>Last score</small><strong>{latest ?? "—"}</strong></div><div><small>Best</small><strong>{best ?? "—"}</strong></div></div>
        <button className="button button-primary" onClick={() => setSelected(test)}>{scores.length ? "Retake" : "Start"} <ArrowRight size={16} /></button>
      </motion.article>;
    })}</div>
    {selected && <Modal title="Pick your format" close={close}>
      <p className="secondary">{selected.title}</p>
      <div className="format-options">{formats.map((format) => {
        const info = testFormats[format];
        return <button key={format} onClick={() => { launch({ title: `${selected.title} · ${info.name}`, ids: selected[format === "adaptive" || format === "first" ? "first" : format].map(({ id }) => id), test: selected.id, format, reveal: "end", minutes: 35 }); close(); }}><span><strong>{info.name}</strong>{format === "adaptive" && <small className="test-tag">Best first</small>}</span><span>{info.count}</span><small>{info.detail}</small></button>;
      })}</div>
    </Modal>}
  </>;
}

export function MistakesView({ lookup, summary, launch, pack, clearPack, review }: { lookup: Map<string, PublicQuestion>; summary: Summary; launch: Start; pack?: string[]; clearPack: () => void; review: (result: Result) => void }) {
  const [fixed,setFixed] = useState(false);
  const [skill,setSkill] = useState<number>();
  const [drop, setDrop] = useState("");
  const [domain, setDomain] = useState("");
  const [difficulty, setDifficulty] = useState<DifficultyChoice>([]);
  const all = [...summary.byQuestion.entries()].flatMap(([id, entry]) => {
    const question = lookup.get(id);
    return !question || !entry.missed || (pack && !pack.includes(id)) ? [] : [{ question, ...entry, skill: skillFor(id,question.domain,question.subtopic) }];
  }).sort((a,b) => b.latest.date-a.latest.date);
  const redo = all.filter(({ latest }) => !latest.feedback.isCorrect);
  const done = all.filter(({ latest }) => latest.feedback.isCorrect);
  const byFilters = (item: (typeof all)[number]) =>
    (skill === undefined || item.skill === skill) && (!drop || item.question.drop_name === drop) &&
    (!domain || item.question.domain === domain) &&
    (!difficulty.length || difficulty.includes(item.question.difficulty));
  const matchedRedo = redo.filter(byFilters);
  const filtered = fixed ? done.filter(byFilters) : matchedRedo;
  function reviewMistake(questionId: string) {
    const item = summary.byQuestion.get(questionId)?.latest;
    if (!item) return;
    review({ id: item.id, title: "Mistake review", date: item.date, seconds: 0, ids: [questionId],
      entries: { [questionId]: { response: item.response, feedback: item.feedback } },
      correct: item.feedback.isCorrect ? 1 : 0, score: 0, test: false });
  }
  const retry = (ids: string[]) => launch({ title: "Mistake review", ids, reveal: "instant", source: "mistakes" });
  return <>
    <PageHeading label="Progress" title="My Mistakes" detail="Revisit missed questions and see which ones you’ve fixed." actions={<button className="button button-primary" disabled={!matchedRedo.length} onClick={() => retry(matchedRedo.slice(0,30).map(({ question }) => question.id))}>Redo all</button>} />
    <section className="study-card mistakes-panel">
      <div className="card-heading"><div className="seg-tabs" aria-label="Mistake status"><button aria-pressed={!fixed} onClick={() => {setFixed(false);setSkill(undefined);}}>To redo · {redo.length}</button><button aria-pressed={fixed} onClick={() => {setFixed(true);setSkill(undefined);}}>Fixed · {done.length}</button></div>{pack && <button className="text-link" onClick={clearPack}>Clear pack filter</button>}</div>
      <CollectionFilters drop={drop} changeDrop={setDrop} />
      <div className="collection-filters"><label>Domain<select value={domain} onChange={(event) => { setDomain(event.target.value); setSkill(undefined); }}><option value="">All Domains</option>{domains.map((value) => <option key={value}>{value}</option>)}</select></label>
        <DifficultySelector choice={difficulty} change={setDifficulty} /></div>
      <div className="pill-wrap"><button className="filter-pill" onClick={() => setSkill(undefined)} aria-pressed={skill === undefined}>All skills</button>{[...new Set((fixed ? done : redo).map((item) => item.skill))].map((id) => <button key={id} className="filter-pill" onClick={() => setSkill(id)} aria-pressed={skill === id}>{skills[id]?.name}</button>)}</div>
      {!filtered.length ? <p className="empty-small">No questions match this view.</p> : skills.map(({ id, name }) => {
        const group = filtered.filter((item) => item.skill === id);
        if (!group.length) return null;
        return <div className="mistake-group" key={id}><h3>{name}</h3>{group.map(({ question, latest, missed }) => {
          const choice = question.type === "mcq" ? "ABCD"[Number(latest.response)] : latest.response;
          return <div className="mistake-row" key={question.id}><div><strong>{question.prompt.replaceAll("$","").slice(0,118)}{question.prompt.length > 120 ? "…" : ""}</strong><p><span className={`difficulty ${question.difficulty.toLowerCase()}`}>{question.difficulty}</span> · missed {missed}× · {latest.date ? stamp.format(latest.date) : "Earlier practice"} · {question.type === "mcq" ? "You chose" : "You entered"} {choice}</p></div><button className="button button-outline" onClick={() => retry([question.id])}>Retry</button><button className="text-link" onClick={() => reviewMistake(question.id)}>Review solution</button></div>;
        })}</div>;
      })}
    </section>
  </>;
}

export function ResultsView({ progress, active, select, lookup, summary, review, resume }: {
  progress: Progress; active?: Result; select: (id?: string) => void; lookup: Map<string, PublicQuestion>; summary: Summary; review: (result: Result) => void; resume: (id: string) => void;
}) {
  const [share, setShare] = useState("");
  const [filter, setFilter] = useState<"all" | "practice" | "tests">("all");
  const history = progress.results.filter((result) => filter === "all" || (filter === "tests" ? result.test : !result.test));
  const unfinished = [progress.session, ...Object.values(progress.drafts ?? {})].filter((session): session is Session => !!session);
  const bySkill = active ? skills.map((skill) => {
    const ids = active.ids.filter((id) => { const question = lookup.get(id); return question && skillFor(id,question.domain,question.subtopic) === skill.id; });
    return { ...skill, total: ids.length, right: ids.filter((id) => active.entries[id]?.feedback?.isCorrect).length };
  }).filter(({ total }) => total) : [];

  async function shareResult(result: Result) {
    const text = `I got ${result.correct}/${result.ids.length} on ${result.title} in BerryPrep · estimated Math score ${result.score}/800. ${window.location.origin}`;
    try {
      if (navigator.share) await navigator.share({ text });
      else { await navigator.clipboard.writeText(text); setShare("Score copied."); }
    } catch (cause) { if (!(cause instanceof DOMException && cause.name === "AbortError")) setShare("Couldn’t share the score."); }
  }
  return <>
    <PageHeading label="Progress" title="My Results" detail="Pick up an unfinished set or see where your scores are moving." />
    {active && <section className="result-detail" aria-label="Selected result">
      <div className="study-card result-summary"><div className="result-celebration"><BerryMascot pose="celebrating" size={94} /><p>{mathQuotes[((active.date ? Math.floor(active.date / 86400000) : 0) + active.correct) % mathQuotes.length]}</p></div><div className="card-heading"><p className="study-kicker">{active.title}</p><button className="icon-button" aria-label="Close result summary" onClick={() => select(undefined)}><X size={16} /></button></div><div className="score-pair"><div><strong>{Math.round(active.correct/active.ids.length*100)}%</strong><span>Accuracy</span></div><div><strong>{active.score} <small>/ 800</small></strong><span>Estimated SAT Math score</span></div></div>
        <div className="score-facts"><div><small>Right</small><strong>{active.correct} / {active.ids.length}</strong></div><div><small>Wrong</small><strong>{active.ids.filter((id) => active.entries[id]?.response && active.entries[id]?.feedback?.isCorrect === false).length}</strong></div><div><small>Time</small><strong>{durationLabel(active.seconds)}</strong></div></div>
        <div className="button-row"><button className="button button-primary" onClick={() => review(active)}>Review questions</button><button className="button button-outline" onClick={() => shareResult(active)}><Share2 size={16} /> Share score</button><span className="secondary" role="status">{share}</span></div>
        {active.route && <p className="secondary score-route">Module 2 route · {active.route === "hard" ? "Hard" : "Easy / Medium"}</p>}
      </div>
      <div className="study-card report-panel"><h2>By skill</h2><div className="result-skill-grid">{bySkill.map(({ id,name,right,total }) => <div key={id}><div><span>{name}</span><strong>{right}/{total}</strong></div><Meter value={Math.round(right/total*100)} label={name} /></div>)}</div></div>
      <div className="study-card report-panel"><h2>Questions</h2><div className="question-grid">{active.ids.map((id,index) => <button className={`question-cell ${active.entries[id]?.feedback?.isCorrect ? "result-right" : active.entries[id]?.response && active.entries[id]?.feedback ? "result-wrong" : ""}`} key={id} aria-label={`Review question ${index+1}`} onClick={() => review({ ...active, startIndex: index })}>{index+1}</button>)}</div></div>
    </section>}
    <section className="study-card continue-panel"><div className="card-heading"><h2>Continue</h2><StudyLink className="text-link" href="/drops">Browse Drops <ArrowRight size={15} /></StudyLink></div>
      {unfinished.length ? <div className="continue-grid">{unfinished.map((session) => {
        const answered = session.ids.filter((id) => session.entries[id]?.response).length;
        return <article key={session.id}><div><strong>{session.title}</strong><span className="test-tag">Unfinished</span></div><Meter value={Math.round(answered/session.ids.length*100)} label={`${session.title} progress`} /><p className="secondary">{answered} / {session.ids.length} answered</p><button className="button button-outline" onClick={() => resume(session.id)}>Continue <ArrowRight size={15} /></button></article>;
      })}</div> : <p className="empty-small">Your unfinished sessions will appear here.</p>}
    </section>
    <div className="results-insights">
      <Trend progress={progress} lookup={lookup} title="Score trend" />
      <section className="study-card skill-breakdown"><h2>By skill</h2>{domains.map((domain) => <div key={domain}><h3>{domain}</h3>{summary.bySkill.filter((skill) => skill.domain === domain).map(({ id,name,percent,total }) => <div className="skill-breakdown-row" key={id}><span>{name}</span><Meter value={percent} label={name} /><strong>{total ? `${percent}%` : "—"}</strong></div>)}</div>)}</section>
    </div>
    <section className="study-card history-card">
      <div className="card-heading"><h2>History</h2><div className="seg-tabs" aria-label="Result type">{([{ id:"all",label:"All" }, { id:"practice",label:"Practices" }, { id:"tests",label:"Full Tests" }] as const).map(({ id,label }) => <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}</div></div>
      {!history.length ? <p className="empty-small">No results in this view yet.</p> : <div className="result-table-wrap"><table><thead><tr><th>Session</th><th>Date</th><th>Right</th><th>Score</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{history.map((result) => <tr key={result.id}><th scope="row">{result.title}</th><td>{result.date ? stamp.format(result.date) : "Earlier practice"}</td><td>{result.correct}/{result.ids.length}</td><td>{result.test ? `${result.score} / 800` : `${Math.round(result.correct/result.ids.length*100)}%`}</td><td><button className="button button-outline" onClick={() => { setShare(""); select(result.id); window.scrollTo({ top: 0, behavior: "instant" }); }}>Review</button></td></tr>)}</tbody></table></div>}
    </section>
  </>;
}

export function FeedbackDialog({ account, close, question }: { account: boolean; close: () => void; question?: string }) {
  const [pending,setPending] = useState(false);
  const [status,setStatus] = useState("");
  const [sent,setSent] = useState(false);
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    setPending(true);
    setStatus("");
    try {
      await postJson("/api/feedback", { category: question ? "Question issue" : data.get("category"), message: data.get("message"), questionId: question });
      setSent(true);
    } catch (cause) { setStatus(message(cause)); }
    finally { setPending(false); }
  }
  return <Modal title={question ? "Report a problem" : "Send Feedback"} close={close}>
    {!account ? <div className="feedback-guest"><p>Sign in to send a bug report or suggestion.</p><Link className="button button-primary" href="/login">Log in</Link></div> : sent ? <p className="notice" role="status">Thanks. Your feedback was sent to BerryPrep.</p> : <form className="feedback-form" onSubmit={send}>{question ? <p className="secondary">Question {question}</p> : <label>Category<select name="category"><option>Bug report</option><option>Suggestion</option><option>Question issue</option></select></label>}<label>Feedback<textarea name="message" minLength={10} maxLength={question ? 1900 : 2000} required rows={5} /></label>{status && <p role="alert" className="text-wrong">{status}</p>}<button className="button button-primary" disabled={pending}>{pending ? "Sending…" : "Send feedback"}</button></form>}
  </Modal>;
}
