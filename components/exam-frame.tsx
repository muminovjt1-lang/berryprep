"use client";

import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "framer-motion";
import { BookMarked, Calculator, ChevronUp } from "lucide-react";
import { forwardRef, type ReactNode } from "react";
import { BerryLogo } from "./BerryLogo";
import { Modal } from "./modal";

export function ExamHeader({ title, details, center, tools, calculator, toggleCalculator, openReference }: {
  title: string; details?: ReactNode; center?: ReactNode; tools?: ReactNode; calculator: boolean; toggleCalculator: () => void; openReference: () => void;
}) {
  return <header className="exam-header">
    <div className="exam-head-name"><BerryLogo size={30} /><div><strong>{title}</strong>{details}</div></div>
    <div className="exam-timer">{center}</div>
    <div className="bluebook-tools" aria-label="Exam tools">
      <button aria-pressed={calculator} onClick={toggleCalculator}><Calculator size={18} /><span>Calculator</span></button>
      <button onClick={openReference}><BookMarked size={18} /><span>Reference</span></button>
      {tools}
    </div>
  </header>;
}

export function ExamFooter({ student, index, count, open, map, children }: {
  student: string; index: number; count: number; open: boolean; map: () => void; children: ReactNode;
}) {
  const reduce = useReducedMotion();
  return <footer className="exam-footer"><div><span className="exam-footer-brand">{student}</span></div>
    <motion.button whileTap={reduce ? undefined : { scale: .98 }} className="button navigator-pill" onClick={map} aria-expanded={open} disabled={!count}>Question {count ? index + 1 : 0} of {count} <ChevronUp size={16} /></motion.button>
    <div className="button-row">{children}</div>
  </footer>;
}

export function QuestionMap({ title, close, legend, children, actions }: {
  title: string; close: () => void; legend: ReactNode; children: ReactNode; actions?: ReactNode;
}) {
  return <Modal title={title} className="exam-navigator" close={close}>
    <div className="navigator-status">{legend}</div><div className="navigator-grid">{children}</div>{actions}
  </Modal>;
}

const AnimatedQuestion = forwardRef<HTMLDivElement, { children: ReactNode; layout?: "numeric" }>(function AnimatedQuestion({ children, layout }, ref) {
  const reduce = useReducedMotion();
  const present = useIsPresent();
  return <motion.div ref={ref} inert={!present} aria-hidden={!present || undefined}
      initial={reduce ? false : { opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
      exit={reduce ? undefined : { opacity: 0, x: -10 }} transition={{ duration: reduce ? 0 : .18, ease: "easeOut" }} className={`math-column${layout === "numeric" ? " numeric-layout" : ""}`}>
    {children}
  </motion.div>;
});

export function QuestionTransition({ id, children, layout }: { id: string; children: ReactNode; layout?: "numeric" }) {
  return <div className="exam-question-transition"><AnimatePresence initial={false} mode="popLayout">
    <AnimatedQuestion key={id} layout={layout}>{children}</AnimatedQuestion>
  </AnimatePresence></div>;
}
