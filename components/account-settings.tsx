"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { message, postJson } from "@/lib/client-http";
import type { Theme } from "@/lib/theme";
import { ThemeChoices } from "./theme-choices";

type Notice = { text: string; error?: boolean };

function Feedback({ notice }: { notice?: Notice }) {
  return notice && <p className={notice.error ? "text-wrong" : "account-success"} role={notice.error ? "alert" : "status"}>{notice.text}</p>;
}

export function AccountSettings({ email, name, saveName, theme, setTheme, contact, openGoal }: {
  email: string; name: string; saveName: (name: string) => void;
  theme: Theme; setTheme: (theme: Theme) => void; contact: () => void; openGoal: () => void;
}) {
  const [nameBusy, setNameBusy] = useState(false);
  const [passwordBusy, setPasswordBusy] = useState(false);
  const [resetBusy, setResetBusy] = useState(false);
  const [nameNotice, setNameNotice] = useState<Notice>();
  const [passwordNotice, setPasswordNotice] = useState<Notice>();
  const [resetNotice, setResetNotice] = useState<Notice>();

  async function updateName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (nameBusy) return;
    setNameBusy(true);
    setNameNotice(undefined);
    const input = new FormData(event.currentTarget).get("name");
    try {
      const result = await postJson<{ name: string }>("/api/account", { action: "name", name: input });
      saveName(result.name);
      setNameNotice({ text: "Name saved." });
    } catch (error) {
      setNameNotice({ text: message(error), error: true });
    } finally { setNameBusy(false); }
  }

  async function updatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (passwordBusy) return;
    setPasswordBusy(true);
    setPasswordNotice(undefined);
    const form = event.currentTarget;
    const fields = new FormData(form);
    try {
      const result = await postJson<{ signInAgain: boolean }>("/api/account", {
        action: "password", current: fields.get("current"), password: fields.get("password"), confirmation: fields.get("confirmation"),
      });
      form.reset();
      setPasswordNotice({ text: result.signInAgain ? "Password changed. Sign in again with your new password." : "Password changed." });
    } catch (error) {
      setPasswordNotice({ text: message(error), error: true });
    } finally { setPasswordBusy(false); }
  }

  async function resetPassword() {
    if (resetBusy) return;
    setResetBusy(true);
    setResetNotice(undefined);
    try {
      await postJson("/api/account", { action: "reset" });
      setResetNotice({ text: "Check your email for a password reset link." });
    } catch (error) {
      setResetNotice({ text: message(error), error: true });
    } finally { setResetBusy(false); }
  }

  return <div className="account-settings">
    <header className="page-heading"><div><span className="study-kicker">Settings</span><h1>Account</h1><p>Manage your profile, appearance, and password.</p></div></header>

    <section className="study-card account-card" aria-labelledby="account-profile-heading">
      <h2 id="account-profile-heading">Profile</h2>
      <form onSubmit={updateName}>
        <label>Full name<input key={name} name="name" autoComplete="name" defaultValue={name} maxLength={120} required readOnly={nameBusy} /></label>
        <button className="button button-primary" disabled={nameBusy}>{nameBusy ? "Saving…" : "Save name"}</button>
        <Feedback notice={nameNotice} />
      </form>
      <p className="secondary">Email: <strong>{email}</strong></p>
      <button type="button" className="button button-outline" onClick={openGoal}>Set my goal</button>
    </section>

    <section className="study-card account-card" aria-labelledby="account-appearance-heading">
      <h2 id="account-appearance-heading">Appearance</h2>
      <ThemeChoices theme={theme} change={setTheme} />
      <p className="secondary">Dark mode is easier on the eyes at night. Tests stay light, like test day.</p>
    </section>

    <section className="study-card account-card" aria-labelledby="account-password-heading">
      <h2 id="account-password-heading">Password</h2>
      <form onSubmit={updatePassword}>
        <label>Current password<input type="password" name="current" autoComplete="current-password" maxLength={128} required /></label>
        <div className="account-password-row">
          <label>New password<input type="password" name="password" autoComplete="new-password" minLength={8} maxLength={128} aria-describedby="account-password-hint" required /></label>
          <label>New password again<input type="password" name="confirmation" autoComplete="new-password" minLength={8} maxLength={128} aria-describedby="account-password-hint" required /></label>
        </div>
        <p className="secondary" id="account-password-hint">At least 8 characters, with a letter and a number.</p>
        <button className="button button-primary" disabled={passwordBusy}>{passwordBusy ? "Changing…" : "Change password"}</button>
        <Feedback notice={passwordNotice} />
      </form>
      <p className="secondary">Forgot it? <button type="button" className="text-link" disabled={resetBusy} onClick={resetPassword}>{resetBusy ? "Sending…" : "Reset by email"}</button></p>
      <Feedback notice={resetNotice} />
    </section>

    <section className="study-card account-card" aria-labelledby="account-data-heading">
      <h2 id="account-data-heading">Your data</h2>
      <p>BerryPrep stores your name, email, and practice progress so you can track your results. Read our <Link className="text-link" href="/privacy">Privacy Policy</Link> and <Link className="text-link" href="/terms">Terms</Link>.</p>
      <p><button type="button" className="text-link" onClick={contact}>Contact the site admin</button> to request deletion of your account and results.</p>
    </section>
  </div>;
}
