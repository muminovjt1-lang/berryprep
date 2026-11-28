import Link from "next/link";
import { BookOpen, CircleHelp, ClipboardList, GitBranch, Trophy, Zap } from "lucide-react";
import { Brand, Footer } from "@/components/site-chrome";
import { BerryMascot } from "@/components/BerryMascot";
import { LandingExperience, LandingFeatures } from "@/components/landing-experience";
import { questions } from "@/data/questions";
import { drops, testForms } from "@/data/study";
import { publicQuestion } from "@/lib/question-types";
import { skills } from "@/lib/skills";
import { supabaseConfig } from "@/lib/supabase/config";

const path = [
  ["Warm up", Zap], ["Drill a weak skill", BookOpen], ["Fix your mistakes", CircleHelp],
  ["Take a full test", ClipboardList], ["Watch the score move", Trophy],
] as const;

export default function Home() {
  const sample = publicQuestion(questions[0]);
  const metrics = [
    [new Set(drops.flatMap((drop) => drop.ids)).size, "questions in the Drops"],
    [testForms.length, "full adaptive tests"],
    [skills.length, "math skills, each drilled on its own"],
    [0, "EBRW questions. On purpose."],
  ] as const;
  return <div className="landing v62-landing">
    <header className="landing-nav"><div className="shell"><Brand /><nav aria-label="Main navigation"><Link href="/login">Log in</Link><Link className="button button-primary" href="/register">Sign up free</Link></nav></div></header>
    {!supabaseConfig && <p className="landing-notice">Guest practice is available. Configure Supabase to enable accounts and feedback.</p>}
    <main>{sample.type === "mcq" && <LandingExperience preview={sample}>
      <section className="shell" aria-label="What’s included"><dl className="v62-metrics">{metrics.map(([number, label]) => <div key={label}><dt>{label}</dt><dd>{number}</dd></div>)}</dl></section>
      <section className="shell v62-creator"><div className="study-card"><BerryMascot pose="thinking" size={160} /><div><p className="study-kicker">Who made this</p><h2>Built for students who take SAT Math seriously.</h2><p>BerryPrep is an independent practice workspace for building confidence one question at a time.</p></div><div className="creator-facts"><span><strong>200–800</strong> Math score scale</span><span><strong>{skills.length}</strong> core skills</span><span><strong>44</strong> questions per full test</span></div></div></section>
      <section className="shell v62-section"><h2>Three things you will do here</h2><LandingFeatures /></section>
      <section className="shell v62-section"><h2>Your path</h2><ol className="v62-roadmap">{path.map(([title, Icon], index) => <li key={title}><Icon size={19} aria-hidden="true" /><span>{index + 1}. {title}</span></li>)}</ol></section>
      <section className="shell"><div className="v62-honest"><BerryMascot pose="thinking" size={125} /><div><p className="study-kicker"><GitBranch size={15} /> The honest bit</p><h2>A starting point, not a verdict.</h2><p>Your first score here is where you begin, not what you are. Fix the mistakes, then test again.</p></div></div></section>
    </LandingExperience>}</main>
    <Footer />
  </div>;
}
