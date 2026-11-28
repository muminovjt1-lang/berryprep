"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Calculator, Grip, X } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";

type Box = { x: number; y: number; w: number; h: number };
type Mode = "move" | "se" | "sw" | "ne" | "nw";

function clamp(value: number, min: number, max: number) { return Math.max(min, Math.min(max, value)); }
function fit(box: Box): Box {
  const w = Math.min(box.w, window.innerWidth - 16);
  const h = Math.min(box.h, window.innerHeight - 16);
  return { w,h,x:clamp(box.x,8,window.innerWidth-w-8),y:clamp(box.y,8,window.innerHeight-h-8) };
}

export function CalculatorWindow({ open, close }: { open: boolean; close: () => void }) {
  const reduce = useReducedMotion();
  const [box, setBox] = useState<Box>({ x: 75, y: 90, w: 510, h: 500 });
  const [dragging, setDragging] = useState(false);
  const active = useRef<{ mode: Mode; box: Box; x: number; y: number } | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setBox(fit({ x: window.innerWidth-540, y: 88, w: 510, h: 500 }));
    const resize = () => setBox(fit);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  useEffect(() => { if (open) frame.current?.focus(); }, [open]);

  function begin(event: PointerEvent<HTMLElement>, mode: Mode) {
    if (event.button !== 0) return;
    active.current = { mode, box, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }
  function move(event: PointerEvent<HTMLElement>) {
    const args = active.current;
    if (!args) return;
    const dx = event.clientX-args.x, dy = event.clientY-args.y;
    const { mode, box: original } = args;
    if (mode === "move") { setBox(fit({ ...original, x: original.x+dx, y: original.y+dy })); return; }
    const west = mode.endsWith("w"), north = mode.startsWith("n");
    const maxW = west ? original.x+original.w-8 : window.innerWidth-original.x-8;
    const maxH = north ? original.y+original.h-8 : window.innerHeight-original.y-8;
    const w = clamp(original.w + (west ? -dx : dx), Math.min(280,maxW), maxW);
    const h = clamp(original.h + (north ? -dy : dy), Math.min(230,maxH), maxH);
    setBox({ w,h,x:west ? original.x+original.w-w : original.x,y:north ? original.y+original.h-h : original.y });
  }
  function end() { active.current = null; setDragging(false); }
  const handlers = { onPointerMove: move, onPointerUp: end, onLostPointerCapture: end };

  return <motion.aside initial={reduce ? false : { opacity: 0, scale: .96 }}
    animate={{ opacity: open ? 1 : 0, scale: open || reduce ? 1 : .96 }}
    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 450, damping: 38 }}
    className={`desmos-window ${dragging ? "dragging" : ""}`} inert={!open} aria-hidden={!open}
    aria-label="Desmos graphing calculator" style={{ left: box.x, top: box.y, width: box.w, height: box.h, pointerEvents: open ? undefined : "none" }}
    onKeyDown={(event) => { if (event.key === "Escape") close(); }}>
    <div className="desmos-title" tabIndex={0} ref={frame} onPointerDown={(event) => begin(event,"move")} {...handlers} onKeyDown={(event) => {
      const horizontal = event.key === "ArrowRight" ? 12 : event.key === "ArrowLeft" ? -12 : 0;
      const vertical = event.key === "ArrowDown" ? 12 : event.key === "ArrowUp" ? -12 : 0;
      if ((!horizontal && !vertical) || event.target !== event.currentTarget) return;
      event.preventDefault();
      setBox((value) => fit(event.shiftKey ? { ...value, w: Math.max(260,value.w+horizontal), h: Math.max(220,value.h+vertical) } : { ...value,x:value.x+horizontal,y:value.y+vertical }));
    }}><strong><Calculator size={17} /> Desmos Calculator</strong><Grip size={18} /><button className="icon-button" onPointerDown={(event) => event.stopPropagation()} aria-label="Close calculator" onClick={close}><X size={18} /></button></div>
    <iframe src="https://www.desmos.com/calculator" title="Desmos Graphing Calculator" referrerPolicy="no-referrer" />
    {(["se","sw","ne","nw"] as const).map((mode) => <span key={mode} className={`resize-corner ${mode}`} aria-hidden="true" onPointerDown={(event) => begin(event,mode)} {...handlers} />)}
  </motion.aside>;
}
