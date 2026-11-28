"use client";

import { useEffect, useState, type FormEvent } from "react";
import { message, postJson } from "@/lib/client-http";

export function ResetPassword() {
  const [link, setLink] = useState<{ accessToken: string; refreshToken: string } | null>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [changed, setChanged] = useState(false);
  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const accessToken = hash.get("access_token"), refreshToken = hash.get("refresh_token");
    setLink(hash.get("type") === "recovery" && accessToken && refreshToken ? { accessToken, refreshToken } : null);
    window.history.replaceState(null, "", "/auth/reset");
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !link) return;
    const fields = new FormData(event.currentTarget);
    const password = fields.get("password");
    if (password !== fields.get("confirmation")) { setError("The passwords don’t match."); return; }
    setBusy(true);
    setError("");
    try {
      await postJson("/api/auth/reset", { ...link, password });
      setChanged(true);
      setLink(null);
    } catch (cause) { setError(message(cause)); } finally { setBusy(false); }
  }
  return changed ? <p className="notice" role="status">Your password has changed. Sign in with your new password.</p> :
    link === null ? <p className="text-wrong" role="alert">Open the password reset link from your email, or ask for a fresh link.</p> :
    link && <form className="auth-form reset-form" onSubmit={submit}>
      <label>New password<input name="password" type="password" autoComplete="new-password" minLength={12} maxLength={128} required /></label>
      <label>Confirm password<input name="confirmation" type="password" autoComplete="new-password" minLength={12} maxLength={128} required /></label>
      {error && <p role="alert" className="text-wrong">{error}</p>}
      <button className="button button-primary" disabled={busy}>Update password</button>
    </form>;
}
