import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return <main className="legal-sheet"><h1>Terms</h1>
    <section className="study-card account-card"><h2>Using BerryPrep</h2><p>BerryPrep is an independent Digital SAT Math practice service. Practice results and estimated scores are for study purposes. College Board administers the official SAT.</p></section>
    <section className="study-card account-card"><h2>Your account</h2><p>Keep your sign-in details private. Use BerryPrep for study and practice, and respect the accounts and data of other learners.</p></section>
    <section className="study-card account-card"><h2>Get in touch</h2><p>Use the feedback form in the study workspace to report a problem. See the <Link className="text-link" href="/privacy">Privacy Policy</Link> for information about account and practice data.</p></section>
    <Link className="text-link" href="/account">Go to account settings</Link>
  </main>;
}
