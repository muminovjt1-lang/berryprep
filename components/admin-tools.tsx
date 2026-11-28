"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ChevronRight, Flag, Mail, Shield } from "lucide-react";
import { useEffect, useState } from "react";
import { dateLabel } from "@/lib/admin-date";
import { message, postJson } from "@/lib/client-http";
import type { Inspector } from "@/lib/admin-types";
import { domains, type Question } from "@/lib/question-types";
import { skillFor, skills } from "@/lib/skills";
import { MathText } from "./math-text";
import { FigureViewer } from "./figure-viewer";
import { Modal } from "./study-views";

type Filter = "all" | "correct" | "wrong";

function replaceQuery(key: string, id?: string) {
  const next = new URL(window.location.href);
  if (id) next.searchParams.set(key, id);
  else next.searchParams.delete(key);
  const path = next.pathname + next.search;
  if (id) window.history.pushState(null, "", path);
  else window.history.replaceState(null, "", path);
}

export function AdminDetailLink({ field, id, href, children }: { field: "student" | "question"; id: string; href: string; children: React.ReactNode }) {
  return <Link href={href} className="admin-detail-link" prefetch={false} onNavigate={(event) => { event.preventDefault(); replaceQuery(field, id); }}>{children}<ChevronRight size={15} /></Link>;
}

export function InspectableRow({ id, children }: { id: string; children: React.ReactNode }) {
  return <tr className="inspectable-row" onClick={(event) => {
    if (event.target instanceof Element && !event.target.closest("a,button")) replaceQuery("student", id);
  }}>{children}</tr>;
}

export function ResolveReport({ id, resolved }: { id: string; resolved?: string | null }) {
  const [done, setDone] = useState(!!resolved);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function resolve() {
    if (pending) return;
    setPending(true);
    setError("");
    try { await postJson("/api/admin/reports", { id }); setDone(true); }
    catch (cause) { setError(message(cause)); }
    finally { setPending(false); }
  }
  return <div className="report-resolve">{done ? <span className="badge badge-easy">Resolved</span> : <button className="button button-outline" onClick={() => void resolve()} disabled={pending}>{pending ? "Saving…" : "Mark Resolved"}</button>}{error && <span className="text-wrong" role="alert">{error}</span>}</div>;
}

async function get<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(path, { signal, cache: "no-store" });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error ?? "This detail is unavailable.");
  return data as T;
}

function displayAnswer(value: string | null, type: "mcq" | "spr" | null) {
  if (value === null) return "—";
  if (type === "mcq" && /^[0-3]$/.test(value)) return "ABCD"[Number(value)];
  return value;
}

function StudentInspector({ id }: { id: string }) {
  const [detail, setDetail] = useState<Inspector>();
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [canManage, setCanManage] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [action, setAction] = useState<"role" | "reset">();
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const endpoint = `/api/admin/students/${encodeURIComponent(id)}`;
  const profile = detail?.profile;
  const nextRole = profile?.role === "admin" ? "student" : "admin";

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    get<{ detail: Inspector; canManageRole: boolean }>(`${endpoint}?filter=${filter}&page=${page}`, controller.signal)
      .then((result) => { setDetail(result.detail); setCanManage(result.canManageRole); })
      .catch((cause) => { if (!controller.signal.aborted) setError(message(cause)); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [endpoint, filter, page]);

  async function confirm() {
    if (!action || busy || !profile) return;
    setBusy(true);
    setError("");
    setStatus("");
    try {
      const data = await postJson<{ role?: Inspector["profile"]["role"] }>(endpoint, { action, role: nextRole });
      if (data.role) {
        const role = data.role;
        setDetail((current) => current && ({ ...current, profile: { ...current.profile, role } }));
        setStatus(role === "admin" ? "Account promoted to admin." : "Account changed to student.");
        router.refresh();
      } else setStatus("Supabase accepted the password reset email request.");
      setAction(undefined);
    } catch (cause) { setError(message(cause)); }
    finally { setBusy(false); }
  }

  return <Modal title="Student inspector" className="admin-inspector" close={() => replaceQuery("student")}>
    {error && <p className="text-wrong" role="alert">{error}</p>}{status && <p className="notice" role="status">{status}</p>}
    {loading && !detail && <p className="secondary" role="status">Loading account…</p>}
    {profile && detail && <>
      <section className="inspector-profile">
        <div><span className="study-kicker">Account profile</span><h3>{profile.full_name || "Student"}</h3><p>{profile.email}</p></div>
        <span className="badge badge-domain">{profile.role}</span>
        <dl><div><dt>User UUID</dt><dd><code>{profile.id}</code></dd></div><div><dt>Account created</dt><dd>{dateLabel(profile.created_at)}</dd></div><div><dt>Last active</dt><dd>{dateLabel(profile.last_active)}</dd></div><div><dt>Last sign-in</dt><dd>{dateLabel(profile.last_sign_in_at)}</dd></div></dl>
      </section>
      <section className="inspector-auth">
        <div><h3><Shield size={17} /> Supabase Auth</h3><p className="secondary">{profile.email_confirmed_at ? `Email confirmed ${dateLabel(profile.email_confirmed_at)}` : "Email confirmation pending"} · Passwords are securely hashed.</p></div>
        <div className="button-row">{canManage && <button className="button button-outline" disabled={busy} onClick={() => setAction("role")}>{profile.role === "admin" ? "Demote to student" : "Promote to admin"}</button>}<button className="button button-outline" disabled={busy || !profile.email} onClick={() => setAction("reset")}><Mail size={16} /> Send Password Reset Email</button></div>
        {action && <div className="inspector-confirm"><p>{action === "role" ? `Change ${profile.email || "this account"} to ${nextRole}?` : `Send a password reset link to ${profile.email}?`}</p><div className="button-row"><button className="button button-outline" disabled={busy} onClick={() => setAction(undefined)}>Cancel</button><button className="button button-primary" disabled={busy} onClick={() => void confirm()}>{busy ? "Working…" : action === "role" ? "Confirm role change" : "Send email"}</button></div></div>}
      </section>
      <section className="inspector-domains"><h3>Domain accuracy</h3><div className="domain-performance">{domains.map((domain) => {
        const stats = detail.domains.find((item) => item.domain === domain);
        const value = stats?.solved ? Math.round(stats.correct / stats.solved * 100) : null;
        return <div className="domain-stat" key={domain}><div><h4>{domain}</h4><span>{value === null ? "No attempts" : `${value}% · ${stats?.solved}`}</span></div><progress aria-label={domain} value={value ?? 0} max={100} /></div>;
      })}</div></section>
      <section className="inspector-attempts"><div className="card-heading"><h3>Attempt history</h3><div className="seg-tabs" aria-label="Filter attempts">{(["all","correct","wrong"] as const).map((kind) => <button key={kind} aria-pressed={filter === kind} onClick={() => { setPage(1); setFilter(kind); }}>{kind[0].toUpperCase()+kind.slice(1)}</button>)}</div></div>
        {loading ? <p className="secondary" role="status">Loading attempts…</p> : detail.attempts.length ? <div className="activity-scroll"><table><thead><tr><th>Question</th><th>Domain / skill</th><th>Chosen</th><th>Correct answer</th><th>Time</th><th>Timestamp</th></tr></thead><tbody>{detail.attempts.map((attempt) => <tr key={attempt.id}>
          <td><code>{attempt.question_id}</code></td><td><strong>{attempt.domain}</strong><span>{skills[skillFor(attempt.question_id,attempt.domain)]?.name}</span></td>
          <td><span className={attempt.is_correct ? "badge badge-easy" : "badge badge-hard"}>{displayAnswer(attempt.response,attempt.type)}</span></td><td>{displayAnswer(attempt.correct_answer,attempt.type)}</td><td>{attempt.time_spent_seconds}s</td><td>{dateLabel(attempt.created_at)}</td>
        </tr>)}</tbody></table></div> : <p className="secondary">No attempts match this filter.</p>}
        {!loading && (page > 1 || page*detail.page_size < detail.total) && <nav className="pagination-row" aria-label="Attempt pages"><button className="button button-outline" disabled={page === 1} onClick={() => setPage(page-1)}><ArrowLeft size={15} /> Previous</button><span>Page {page}</span><button className="button button-outline" disabled={page*detail.page_size >= detail.total} onClick={() => setPage(page+1)}>Next <ChevronRight size={15} /></button></nav>}
      </section>
    </>}
  </Modal>;
}

function Preview({ id }: { id: string }) {
  const [question, setQuestion] = useState<Question>();
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    get<{ question: Question }>(`/api/admin/question?id=${encodeURIComponent(id)}`, controller.signal)
      .then((result) => setQuestion(result.question))
      .catch((cause) => { if (!controller.signal.aborted) setError(message(cause)); });
    return () => controller.abort();
  }, [id]);
  return <Modal title="Reported question" className="admin-question-preview" close={() => replaceQuery("question")}>
    <p className="secondary"><Flag size={14} /> <code>{id}</code></p>
    {error ? <p className="text-wrong" role="alert">{error}</p> : !question ? <p role="status">Loading question…</p> : <>
      <FigureViewer figure={question} /><div className="exam-prompt"><MathText>{question.prompt}</MathText></div>
      {question.type === "mcq" ? <ul className="admin-preview-choices">{question.choices.map((choice,index) => <li key={index} className={question.answer === index ? "correct" : ""}><strong>{"ABCD"[index]}</strong><MathText>{choice}</MathText>{question.answer === index && <span className="badge badge-easy">Correct</span>}</li>)}</ul> : <div className="notice"><strong>Correct answer </strong><MathText>{`$${question.answer}$`}</MathText></div>}
    </>}
  </Modal>;
}

export function AdminDetails() {
  const params = useSearchParams();
  const student = params.get("student");
  const question = params.get("question");
  if (student) return <StudentInspector key={student} id={student} />;
  if (question) return <Preview key={question} id={question} />;
  return null;
}
