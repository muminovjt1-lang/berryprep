"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { HttpError, message, postJson } from "@/lib/client-http";
import { BerryLogo } from "./BerryLogo";

export function AuthForm({ register, configured, next, failed }: {
  register: boolean; configured: boolean; next: string; failed?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(failed ? "This confirmation link could not be used. Sign in or request a fresh link by registering again." : "");
  const [success, setSuccess] = useState("");
  const [limited, setLimited] = useState(false);
  const [retryAt, setRetryAt] = useState(0);
  const [clock, setClock] = useState(0);
  const wait = Math.max(0, Math.ceil((retryAt - clock) / 1000));

  useEffect(() => {
    if (!retryAt || !wait) return;
    const timer = window.setTimeout(() => setClock(Date.now()), 1000);
    return () => window.clearTimeout(timer);
  }, [retryAt, wait]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || wait) return;
    const fields = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    setLimited(false);
    try {
      const result = await postJson<{ redirect?: string; message?: string }>("/api/auth", {
        action: register ? "register" : "login",
        name: fields.get("name"),
        email: fields.get("email"),
        password: fields.get("password"),
        next,
      });
      if (result.redirect) window.location.assign(result.redirect);
      else setSuccess(result.message ?? "Check your inbox for the confirmation link.");
    } catch (cause) {
      setError(message(cause));
      if (cause instanceof HttpError && cause.status === 429) {
        setLimited(true);
        if (cause.retryAfter) {
          const now = Date.now();
          setClock(now);
          setRetryAt(now + cause.retryAfter * 1000);
        }
      }
    } finally {
      setBusy(false);
    }
  }

  const other = register ? "/login" : "/register";
  return <main className="auth-shell">
    <section className="panel auth-card">
      <BerryLogo size={44} />
      <h1>{register ? "Create your account" : "Sign in to BerryPrep"}</h1>
      <p className="auth-intro">{register ? "Create a student profile and record your SAT Math attempts." : "Pick up your Digital SAT Math practice."}</p>
      {!configured ? <p className="secondary">Accounts are temporarily unavailable.</p> :
        success ? <div className="notice auth-success" role="status"><MailCheck size={21} /><p>{success}</p></div> :
        <form className="auth-form" onSubmit={submit}>
          {register && <label>Full name<input name="name" autoComplete="name" maxLength={120} required /></label>}
          <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
          <label>Password<input name="password" type="password" autoComplete={register ? "new-password" : "current-password"} minLength={register ? 12 : 1} maxLength={128} required aria-describedby={register ? "password-hint" : undefined} /></label>
          {register && <p className="secondary" id="password-hint">Use at least 12 characters.</p>}
          {error && <div className={limited ? "auth-rate-notice" : "text-wrong"} role="alert">{error}{wait > 0 && <p>Retry in about {wait} seconds.</p>}</div>}
          <button className="button button-primary" disabled={busy || wait > 0}>{busy ? "Please wait…" : register ? "Create account" : "Sign in"}</button>
        </form>}
      <Link className={`button auth-guest ${limited || !configured ? "button-primary" : "button-outline"}`} href="/dashboard">Continue as Guest <span>Instant start</span></Link>
      {configured && <p className="auth-switch">{register ? "Already have an account? " : "New to BerryPrep? "}<Link href={`${other}?next=${encodeURIComponent(next)}`}>{register ? "Sign in" : "Create an account"}</Link></p>}
    </section>
  </main>;
}
