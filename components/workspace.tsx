"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, ClipboardList, Flag, LayoutDashboard, LineChart, LogOut, Menu, MessageSquare, PackageOpen, Settings, Shield, Sparkles, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { navigateStudy, StudyLink } from "./study-link";
import { Exam, Review } from "./exam";
import { useProgressSync } from "./use-progress-sync";
import { studyTitle } from "@/lib/examCodenames";
import { GoalModal } from "./GoalModal";
import { BerryMascot } from "./BerryMascot";
import { isStudyGoal, type StudyGoal } from "@/lib/goals";
import { Brand } from "./site-chrome";
import { ThemeChoices } from "./theme-choices";
import { AccountSettings } from "./account-settings";
import { BonusSetView, DashboardView, DrillView, FeedbackDialog, MistakesView, PacksView, ResultsView, TestsView } from "./study-views";
import { emptyProgress, summarize } from "@/lib/progress";
import { sections } from "@/lib/sections";
import { recoverLegacyProgress } from "@/lib/legacy-progress";
import { skillFor } from "@/lib/skills";
import { message, postJson } from "@/lib/client-http";
import { deviceTheme, themeKey, type Theme } from "@/lib/theme";
import type { PublicQuestion } from "@/lib/question-types";
import type { Attempt, Format, Progress, Result, Session, TestForm } from "@/lib/study-types";

type Account = { id: string; email: string; name?: string; role: "student" | "admin" | null; goal?: StudyGoal };
export type Pack = { id: string; title: string; ids: string[]; detail?: string; year?: number; month?: number; codename?: string };
type Launch = { title: string; ids: string[]; minutes?: number; reveal?: Session["reveal"]; source?: string; test?: string; format?: Format };

function shuffle<T,>(values: T[]) {
  const items = [...values];
  for (let index = items.length - 1; index > 0; index--) {
    const next = Math.floor(Math.random() * (index + 1));
    [items[index], items[next]] = [items[next], items[index]];
  }
  return items;
}

const groups = [
  { title: "", links: [{ path: "dashboard", icon: LayoutDashboard }] },
  { title: "Practise", links: [{ path: "question-bank", icon: BookOpen }, { path: "drops", icon: PackageOpen }, { path: "bonus-sets", icon: Sparkles }, { path: "full-tests", icon: ClipboardList }] },
  { title: "Progress", links: [{ path: "my-mistakes", icon: Flag }, { path: "my-results", icon: LineChart }] },
];

export function Workspace({ account, catalog, legacy, tests, drops, bonusSets, children }: {
  account: Account | null; catalog: PublicQuestion[]; legacy: PublicQuestion[]; tests: TestForm[]; drops: Pack[]; bonusSets: Pack[]; children: React.ReactNode;
}) {
  const path = usePathname();
  const [, pathSection, packId] = path.split("/");
  const section = pathSection || "dashboard";
  const drop = section === "drops" ? drops.find((pack) => pack.id === packId) : undefined;
  const bonus = section === "bonus-sets" ? bonusSets.find((pack) => pack.id === packId) : undefined;
  const detailTitle = drop?.title ?? bonus?.title;
  const accountId = account?.id;
  const [updatedName, setUpdatedName] = useState<string>();
  const [goal, setGoal] = useState(account?.goal);
  const [goalOpen, setGoalOpen] = useState(false);
  const [onboarded, setOnboarded] = useState(!!account?.goal);
  const [goalStatus, setGoalStatus] = useState("");
  const studentName = updatedName ?? account?.name;
  const storage = `berryprep.study.v2.${accountId ?? "guest"}`;
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [hydrated, setHydrated] = useState(false);
  const [imports, setImports] = useState<PublicQuestion[]>([]);
  const [theme, setTheme] = useState<Theme>("auto");
  const [playing, setPlaying] = useState(false);
  const [reviewing, setReviewing] = useState<Result>();
  const [resultId, setResultId] = useState<string>();
  const [mobile, setMobile] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [mistakeIds, setMistakeIds] = useState<string[]>();
  const [notice, setNotice] = useState("");
  const [signingOut, setSigningOut] = useState(false);
  useProgressSync(accountId, hydrated, progress, setProgress, playing);
  const latestProgress = useRef(progress);
  latestProgress.current = progress;
  const drawer = useRef<HTMLDialogElement>(null);
  const bank = useMemo(() => [...new Map([...imports, ...catalog].map((question) => [question.id, question])).values()], [catalog, imports]);
  const lookup = useMemo(() => new Map([...bank, ...legacy, ...tests.flatMap(({ first, easy, hard }) => [...first, ...easy, ...hard])].map((question) => [question.id, question])), [bank, legacy, tests]);
  const summary = useMemo(() => summarize(progress.attempts, lookup), [progress.attempts, lookup]);
  const dropBank = useMemo(() => {
    if (!drop) return [];
    const ids = new Set(drop.ids);
    return bank.filter((question) => ids.has(question.id) || (question.exam_month === drop.month && question.drop_name === drop.title));
  }, [bank, drop]);
  const activeMistakes = useMemo(() => [...summary.byQuestion.values()].filter(({ latest }) => !latest.feedback.isCorrect && lookup.has(latest.questionId)).length, [summary, lookup]);

  useEffect(() => {
    try {
      const cached = JSON.parse(localStorage.getItem(storage) ?? "null") as Progress | null;
      if (Array.isArray(cached?.attempts) && Array.isArray(cached?.results)) setProgress(cached);
      else setProgress(recoverLegacyProgress(accountId, catalog, legacy));
      const saved = localStorage.getItem(themeKey);
      if (saved === "light" || saved === "dark") setTheme(saved);
      {
        const prior = JSON.parse(sessionStorage.getItem(`${storage}.catalog`) ?? "null");
        if (Array.isArray(prior)) setImports(prior);
      }
    } catch { /* Start from working defaults if storage is unavailable. */ }
    setHydrated(true);
  }, [accountId, catalog, legacy, storage]);

  useEffect(() => {
    try {
      const preference = JSON.parse(localStorage.getItem(`${storage}.goal`) ?? "null");
      if (isStudyGoal(preference?.goal) && (!account?.goal || preference.localOnly)) setGoal(preference.goal);
      if (preference?.seen) setOnboarded(true);
    } catch { /* Goal settings remain available when browser storage is disabled. */ }
  }, [account?.goal, storage]);

  function rememberGoal(next: StudyGoal | undefined, localOnly = false) {
    setOnboarded(true);
    try { localStorage.setItem(`${storage}.goal`, JSON.stringify({ seen: true, goal: next, localOnly })); } catch {}
  }

  async function saveGoal(next: StudyGoal) {
    let saved = next;
    let localOnly = false;
    if (accountId) {
      try {
        ({ goal: saved } = await postJson<{ goal: StudyGoal }>("/api/account", { action: "goal", goal: next }));
      } catch {
        localOnly = true;
      }
    }
    setGoal(saved);
    rememberGoal(saved, localOnly);
    setGoalStatus(localOnly ? "Goal saved on this device. Sync is currently unavailable." : "Goal saved.");
  }

  const needsOnboarding = hydrated && section === "dashboard" && !onboarded;
  function openGoal() {
    setMobile(false);
    setGoalStatus("");
    setGoalOpen(true);
  }

  useEffect(() => {
    if (performance.getEntriesByName("berryprep:tab-start", "mark").length) {
      performance.clearMeasures("berryprep:tab");
      performance.measure("berryprep:tab", "berryprep:tab-start");
      performance.clearMarks("berryprep:tab-start");
    }
    if (sections[section]) document.title = `${detailTitle ?? sections[section]} | BerryPrep`;
  }, [section, detailTitle]);

  useEffect(() => {
    if (!hydrated) return;
    const preference = window.matchMedia(deviceTheme);
    const apply = () => {
      document.documentElement.dataset.theme = theme === "auto" ? (preference.matches ? "dark" : "light") : theme;
    };
    apply();
    try { localStorage.setItem(themeKey, theme); } catch {}
    if (theme !== "auto") return;
    preference.addEventListener("change", apply);
    return () => preference.removeEventListener("change", apply);
  }, [hydrated, theme]);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/catalog", { signal: controller.signal }).then(async (response) => {
      if (!response.ok) return;
      const { questions } = await response.json() as { questions: PublicQuestion[] };
      setImports(questions);
      try { sessionStorage.setItem(`${storage}.catalog`, JSON.stringify(questions)); } catch {}
    }).catch(() => {});
    return () => controller.abort();
  }, [accountId, storage]);

  useEffect(() => {
    if (!hydrated) return;
    const flush = () => {
      try { localStorage.setItem(storage, JSON.stringify(latestProgress.current)); }
      catch { setNotice("This browser could not save progress. Keep this tab open."); }
    };
    window.addEventListener("pagehide", flush);
    return () => { window.removeEventListener("pagehide", flush); flush(); };
  }, [hydrated, storage]);

  useEffect(() => {
    if (!hydrated) return;
    const timer = window.setTimeout(() => {
      try { localStorage.setItem(storage, JSON.stringify(progress)); }
      catch { setNotice("This browser could not save progress. Keep this tab open."); }
    }, 140);
    return () => clearTimeout(timer);
  }, [progress, hydrated, storage]);

  useEffect(() => {
    if (mobile && !drawer.current?.open) drawer.current?.showModal();
    else if (!mobile && drawer.current?.open) drawer.current.close();
  }, [mobile]);

  function changeProgress(change: (previous: Progress) => Progress) {
    const now = Date.now();
    setProgress((previous) => ({ ...change(previous), updatedAt: Math.max(now, (previous.updatedAt ?? 0) + 1) }));
  }

  function pause(session: Session) {
    return { ...session, remaining: session.deadline === undefined ? session.remaining : Math.max(0, session.deadline - Date.now()), deadline: undefined };
  }

  function archive(previous: Progress, exclude?: string) {
    const drafts = new Map(Object.entries(previous.drafts ?? {}));
    const current = previous.session;
    if (current && current.id !== exclude) drafts.set(current.id, pause(current));
    if (exclude) drafts.delete(exclude);
    return Object.fromEntries([...drafts].slice(-12));
  }

  function launch(request: Launch) {
    if (!request.ids.length || !hydrated) return;
    const now = Date.now();
    const minutes = request.minutes ?? 0;
    setNotice("");
    changeProgress((previous) => ({ ...previous, drafts: archive(previous), session: {
      ...request, id: crypto.randomUUID(), index: 0, minutes, module: 1, started: now, scratch: "", entries: {}, reveal: request.reveal ?? "instant",
      deadline: minutes ? now + minutes * 60_000 : undefined,
    } }));
    setPlaying(true);
  }

  function resume(id?: string) {
    if (id && id !== progress.session?.id && !progress.drafts?.[id]) return;
    changeProgress((previous) => {
      const session = id && id !== previous.session?.id ? previous.drafts?.[id] : previous.session;
      if (!session) return previous;
      const resumed = session.remaining === undefined ? session : { ...session, deadline: Date.now() + session.remaining, remaining: undefined };
      return { ...previous, drafts: archive(previous, resumed.id), session: resumed };
    });
    setPlaying(true);
  }

  function warmup() {
    const used = new Set<number>();
    const unique = shuffle(bank).filter((question) => {
      const bucket = skillFor(question.id, question.domain, question.subtopic);
      if (used.has(bucket)) return false;
      used.add(bucket);
      return true;
    });
    launch({ title: "Quick 5", ids: unique.slice(0, 5).map(({ id }) => id), minutes: 7, reveal: "instant" });
  }

  function update(change: (session: Session) => Session) {
    changeProgress((previous) => previous.session ? { ...previous, session: change(previous.session) } : previous);
  }

  function saveAttempt(entry: Attempt) {
    changeProgress((previous) => previous.attempts.some((item) => item.id === entry.id) ? previous : { ...previous, attempts: [...previous.attempts, entry].slice(-1600) });
  }

  function complete(result: Result, entries: Attempt[], unsynced: boolean) {
    changeProgress((previous) => {
      const known = new Set(previous.attempts.map(({ id }) => id));
      return { drafts: archive(previous, result.id), attempts: [...previous.attempts, ...entries.filter(({ id }) => !known.has(id))].slice(-1600), results: [result, ...previous.results.filter((item) => item.id !== result.id)].slice(0, 60) };
    });
    if (unsynced) setNotice("Your result is saved in this browser. The question bank must be imported into Supabase before these attempts can sync.");
    setResultId(result.id);
    setPlaying(false);
    navigateStudy("/my-results");
  }

  function saveExit() {
    update(pause);
    setPlaying(false);
    navigateStudy("/dashboard");
  }

  async function signout() {
    if (signingOut) return;
    setSigningOut(true);
    try { localStorage.setItem(storage, JSON.stringify(latestProgress.current)); } catch { /* Keep sign-out usable when storage is unavailable. */ }
    try { await postJson("/api/auth", { action: "logout" }); window.location.assign("/"); }
    catch (cause) { setNotice(message(cause)); setSigningOut(false); }
  }

  const presentation = useMemo(() => {
    const titleSession = (session: Session) => ({ ...session, title: studyTitle(session.title, tests.find(({ id }) => id === session.test)?.title ?? drops.find(({ id }) => id === session.source)?.title) });
    return { ...progress, session: progress.session && titleSession(progress.session),
      drafts: Object.fromEntries(Object.entries(progress.drafts ?? {}).map(([id, entry]) => [id, titleSession(entry)])),
      results: progress.results.map((result) => ({ ...result, title: studyTitle(result.title, tests.find(({ id }) => id === result.formId)?.title) })),
    };
  }, [progress, tests, drops]);
  const active = presentation.session;
  const selectedResult = presentation.results.find(({ id }) => id === resultId);
  const sidebar = <div className="sidebar-content">
    <div className="sidebar-brand"><Brand /><button className="icon-button mobile-close" aria-label="Close navigation" onClick={() => setMobile(false)}><X size={19} /></button></div>
    <div className="sidebar-label">SAT Mathematics</div>
    <nav className="workspace-nav" aria-label="Study navigation">
      {groups.map(({ title, links }) => <div className="nav-group" key={title || "main"}>
        {title && <p>{title}</p>}
        {links.map(({ path, icon: Icon }) => <StudyLink href={`/${path}`} key={path} aria-current={section === path ? "page" : undefined} onClick={() => { setMobile(false); if (path === "my-mistakes") setMistakeIds(undefined); }}>
          <Icon size={18} /><span>{sections[path]}</span>
          {path === "question-bank" && <small>{bank.length}</small>}{path === "bonus-sets" && <small>{bonusSets.length}</small>}{path === "my-mistakes" && activeMistakes > 0 && <small className="mistake-count">{activeMistakes}</small>}
        </StudyLink>)}
      </div>)}
      {account?.role === "admin" && <Link href="/admin"><Shield size={18} /><span>Admin Panel</span></Link>}
    </nav>
    <div className="sidebar-bottom">
      <StudyLink href="/dashboard#daily-tools" className="sidebar-tip" onClick={() => setMobile(false)}><BerryMascot pose="thinking" size={36} /><span>My daily tips are ready</span></StudyLink>
      <button className="sidebar-feedback" onClick={() => { setMobile(false); setFeedbackOpen(true); }}><MessageSquare size={17} /> Send Feedback</button>
      <ThemeChoices theme={theme} change={setTheme} compact />
      <div className="sidebar-profile">{account ? <>
        <Link href="/account" prefetch={false} className="sidebar-account" aria-current={section === "account" ? "page" : undefined} onClick={() => setMobile(false)}>
          <span className="profile-avatar" aria-hidden="true">{(studentName || account.email || "Student").trim().slice(0,1).toUpperCase()}</span>
          <span><strong>{studentName || "Student"}</strong><small>{account.email}</small></span><Settings className="sidebar-settings-icon" size={13} aria-hidden="true" />
        </Link>
        <button className="icon-button" aria-label="Sign out" disabled={signingOut} onClick={signout}><LogOut size={16} /></button>
      </> : <>
        <div className="sidebar-account"><span className="profile-avatar" aria-hidden="true">G</span><span><strong>Guest</strong><small>Local progress</small></span></div>
        <Link href="/login" className="sidebar-signin">Log in</Link>
      </>}</div>
    </div>
  </div>;

  if (playing && active) return <Exam student={studentName || (account ? "Student" : "Guest student")} signedIn={!!account} session={active} lookup={lookup} test={tests.find(({ id }) => id === active.test)} update={update} record={saveAttempt} complete={complete} saveExit={saveExit} />;
  if (reviewing) return <Review result={reviewing} lookup={lookup} student={studentName ?? (account ? "Student" : "Guest student")} close={() => setReviewing(undefined)} />;

  return <div className="workspace">
    <aside className="workspace-sidebar">{sidebar}</aside>
    <dialog className="mobile-drawer" ref={drawer} onClose={() => setMobile(false)} onClick={(event) => { if (event.target === event.currentTarget) setMobile(false); }}>{mobile && sidebar}</dialog>
    <div className="workspace-body">
      <header className="workspace-top"><div><button className="icon-button menu-toggle" aria-label="Open navigation" onClick={() => setMobile(true)}><Menu size={20} /></button><span className="workspace-top-mark">Study workspace</span><span className="workspace-top-current">{detailTitle ?? (section === "account" ? "Account" : sections[section])}</span></div><StudyLink href="/full-tests" className="workspace-top-link"><ClipboardList size={16} /> Full tests</StudyLink></header>
      <main className="workspace-main">
        {children}
        {section === "account" && account && <AccountSettings email={account.email} name={studentName ?? ""} saveName={setUpdatedName} theme={theme} setTheme={setTheme} contact={() => setFeedbackOpen(true)} openGoal={openGoal} />}
        {notice && <p className="notice" role="status">{notice}</p>}
        {goalStatus && (section === "dashboard" || section === "account") && <p className="notice" role="status">{goalStatus}</p>}
        {section === "dashboard" && <DashboardView progress={presentation} summary={summary} lookup={lookup} warmup={warmup} resume={resume} goal={goal} openGoal={openGoal} signedIn={!!account} />}
        {section === "question-bank" && <DrillView bank={bank} summary={summary} launch={launch} hardMode={() => {
          const hard = shuffle(bank.filter((question) => question.difficulty === "Hard"));
          launch({ title: "Drop Elite Hard · 750–800", ids: hard.slice(0, 22).map(({ id }) => id), reveal: "end", minutes: 35 });
        }} />}
        {drop && <DrillView key={drop.id} pack={drop} bank={dropBank} summary={summary} launch={launch} />}
        {bonus && <BonusSetView key={bonus.id} pack={bonus} summary={summary} launch={launch} />}
        {!packId && (section === "drops" || section === "bonus-sets") && <PacksView key={section} packs={section === "drops" ? drops : bonusSets} drop={section === "drops"} summary={summary} tests={tests} results={presentation.results} launch={launch} mistakes={(ids) => { setMistakeIds(ids); navigateStudy("/my-mistakes"); }} />}
        {section === "full-tests" && <TestsView tests={tests} launch={launch} results={presentation.results} />}
        {section === "my-mistakes" && <MistakesView lookup={lookup} summary={summary} launch={launch} pack={mistakeIds} clearPack={() => setMistakeIds(undefined)} review={setReviewing} />}
        {section === "my-results" && <ResultsView progress={presentation} active={selectedResult} select={setResultId} lookup={lookup} summary={summary} review={setReviewing} resume={resume} />}
      </main>
    </div>
    {(goalOpen || needsOnboarding) && <GoalModal goal={goal} save={saveGoal} close={() => setGoalOpen(false)} skip={() => { if (!onboarded) rememberGoal(goal); setGoalOpen(false); }} />}
    {feedbackOpen && <FeedbackDialog account={!!account} close={() => setFeedbackOpen(false)} />}
  </div>;
}
export type { Launch };
