"use client";

import Link from "next/link";
import { ArrowRight, ChartNoAxesCombined, ClipboardList, Flag, Zap } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { PublicQuestion } from "@/lib/question-types";
import { BerryMascot } from "./BerryMascot";
import { MiniPreview } from "./mini-preview";

export function DashboardLink() {
  return <Link className="button button-primary" href="/dashboard">Go to my dashboard <ArrowRight size={16} /></Link>;
}

export function LandingExperience({ preview, children }: { preview: Extract<PublicQuestion, { type: "mcq" }>; children: ReactNode }) {
  const [seconds, setSeconds] = useState<number>();
  return <>
    <section className="landing-hero v62-hero"><div className="shell landing-grid">
      <div className="landing-copy">
        <span className="hero-tag eyebrow"><span /> DIGITAL SAT · MATHEMATICS ONLY</span>
        <h1>SAT Math. <em>Nothing else.</em> Done properly.</h1>
        <p>Answer one real question right now. No account needed. Then see exactly why each choice is right or wrong.</p>
        <div className="button-row"><DashboardLink /><a className="text-link" href="#live-preview">or answer the question first</a></div>
        <div className="landing-berry"><BerryMascot pose="waving" /><p>This is a real question. Click A, B, C or D.</p></div>
      </div>
      <MiniPreview preview={preview} finished={setSeconds} />
    </div></section>
    {children}
    <section className="shell v62-landing-cta"><BerryMascot pose="celebrating" size={164} /><div>
      <h2>{seconds === undefined ? "Ready for five more?" : `One question took you ${seconds} second${seconds === 1 ? "" : "s"}.`}</h2>
      <p>Five more take seven minutes.</p><DashboardLink />
    </div></section>
  </>;
}

const features = [
  { label: "Daily warm-up", title: "Quick 5", icon: Zap, description: "Five short questions across the skills you’ll see on test day.", color: "sky" },
  { label: "Your best material", title: "My Mistakes", icon: Flag, description: "Revisit the questions you missed and see when a skill clicks.", color: "rose" },
  { label: "Test day rehearsal", title: "Full adaptive test", icon: ClipboardList, description: "Two 35-minute modules. The second responds to your first.", color: "mint" },
] as const;

export function LandingFeatures() {
  const [step, setStep] = useState(0);
  const [fixed, setFixed] = useState(false);
  const [hard, setHard] = useState(false);
  return <div className="v62-features">{features.map(({ label, title, icon: Icon, description, color }, index) => <article className={`study-card v62-feature ${color}`} key={title}>
    <span className="feature-icon"><Icon size={19} /></span><span className="study-kicker">{label}</span><h3>{title}</h3><p>{description}</p>
    {index === 0 ? <button className="feature-preview" onClick={() => setStep((step + 1) % 5)}><span>Question {step + 1} of 5</span><ArrowRight size={15} /></button> :
      index === 1 ? <button className="feature-preview" aria-pressed={fixed} onClick={() => setFixed(!fixed)}><span>{fixed ? "Fixed · Try another" : "Try a redo"}</span><Flag size={15} /></button> :
      <button className="feature-preview" aria-pressed={hard} onClick={() => setHard(!hard)}><span>Module 2 · {hard ? "Hard" : "Easy / Medium"}</span><ChartNoAxesCombined size={15} /></button>}
  </article>)}</div>;
}
