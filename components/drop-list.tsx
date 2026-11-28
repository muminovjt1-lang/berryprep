"use client";

import { motion } from "framer-motion";
import { ArrowRight, ClipboardList } from "lucide-react";
import type { Result, TestForm } from "@/lib/study-types";
import type { summarize } from "@/lib/progress";
import type { Launch, Pack } from "./workspace";
import { BerryMascot } from "./BerryMascot";
import { StudyLink } from "./study-link";

type Summary = ReturnType<typeof summarize>;
const upcoming = ["Vector", "Zenith"];

export function DropList({ packs, featured, summary, tests, results, upcomingVisible, launch }: {
  packs: Pack[]; featured?: Pack; summary: Summary; tests: TestForm[]; results: Result[]; upcomingVisible: boolean; launch: (request: Launch) => void;
}) {
  function stats(pack: Pack) {
    const attempted = pack.ids.filter((id) => summary.byQuestion.has(id)).length;
    const missed = pack.ids.filter((id) => summary.byQuestion.get(id)?.latest.feedback.isCorrect === false).length;
    const forms = tests.filter((test) => test.dropId === pack.id && !test.archived);
    const formIds = new Set(forms.map(({ id }) => id));
    const scores = results.filter((result) => result.test && result.format === "adaptive" && result.ids.length === 44 && result.formId && formIds.has(result.formId)).map(({ score }) => score);
    return { attempted, missed, forms, best: scores.length ? Math.max(...scores) : null };
  }

  function start(form: TestForm) {
    launch({ title: `${form.title} · Full adaptive test`, ids: form.first.map(({ id }) => id), test: form.id, format: "adaptive", reveal: "end", minutes: 35 });
  }

  const latest = featured && stats(featured);
  return <>
    {featured && latest && <section className="study-card latest-drop" aria-label="Latest Drop">
      <div className="latest-drop-art"><span className="study-kicker">Latest · {featured.year}</span><strong>{featured.codename}</strong><BerryMascot pose="waving" size={153} /></div>
      <div className="latest-drop-content"><h2>{featured.title}</h2>
        <div className="drop-progress"><span className="secondary">{latest.attempted} / {featured.ids.length} answered</span><progress max={featured.ids.length || 1} value={latest.attempted} aria-label={`${featured.title} progress`} /></div>
        <dl className="latest-drop-stats"><div><dt>To fix</dt><dd>{latest.missed}</dd></div><div><dt>Full tests</dt><dd>{latest.forms.length}</dd></div><div><dt>Best test</dt><dd>{latest.best ?? "—"}</dd></div></dl>
        <div className="button-row"><StudyLink className="button button-primary" href={`/drops/${featured.id}`}>Start practice <ArrowRight size={15} /></StudyLink>{latest.forms[0] && <button className="button button-outline" onClick={() => start(latest.forms[0])}>Full test</button>}</div>
      </div>
    </section>}
    <div className="named-drop-grid">{packs.map((pack, index) => {
      const item = stats(pack);
      return <motion.article whileHover={{ y: -4 }} key={pack.id} className="study-card named-drop" data-color={index % 4}>
        <StudyLink className="named-drop-main" href={`/drops/${pack.id}`} aria-label={`Practise ${pack.title}`}>
          <span className="drop-emblem">{pack.codename}</span><h2>{pack.title}</h2>
          <p className="secondary">{pack.ids.length} questions · {item.forms.length} full test{item.forms.length === 1 ? "" : "s"}</p>
          <div className="drop-progress"><progress max={pack.ids.length || 1} value={item.attempted} aria-label={`${pack.title} progress`} /></div>
          <span className="text-link">Practise <ArrowRight size={14} /></span>
        </StudyLink>
        {item.forms[0] ? <button type="button" className="text-link drop-test-link" onClick={() => start(item.forms[0])}><ClipboardList size={14} /> Full test</button> : <span className="secondary drop-test-link">Full test unavailable</span>}
      </motion.article>;
    })}
    {upcomingVisible && upcoming.map((name) => <article key={name} className="study-card upcoming-drop"><span className="drop-emblem">{name}</span><h2>Coming soon</h2><p className="secondary">New questions are on the way.</p></article>)}</div>
  </>;
}
