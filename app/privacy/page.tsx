import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return <main className="legal-sheet"><h1>Privacy Policy</h1>
    <section className="study-card account-card"><h2>What BerryPrep stores</h2><p>For signed-in accounts, BerryPrep stores your name, email, submitted answers, study goals, and progress in Supabase. Feedback you send is available to site administrators. Guest practice is saved in your browser.</p></section>
    <section className="study-card account-card"><h2>How your data is used</h2><p>BerryPrep uses this data to sign you in, track progress, and help administrators manage practice content and respond to reports. Signed-in students can see weekly rankings that show distinct correct-answer counts without names or email addresses. The optional Desmos calculator loads from Desmos when you open it.</p></section>
    <section className="study-card account-card"><h2>Account deletion</h2><p>Sign in and use <strong>Contact the site admin</strong> on the Account page to request deletion of your account and results. Clear BerryPrep’s site data in your browser to remove your local practice data.</p></section>
    <Link className="text-link" href="/account">Go to account settings</Link>
  </main>;
}
