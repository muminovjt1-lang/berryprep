"use client";

import { ChevronDown, Grip, Maximize2, Minimize2, X } from "lucide-react";
import { useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type RefObject } from "react";

const topMargin = 54;
const bottomMargin = 28;
const minLines = 1;
const maxLines = 6;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(min, max), Math.max(value, min));
}

export function LineReader({ prompt, close }: { prompt: RefObject<HTMLDivElement | null>; close: () => void }) {
  const grip = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ mode: "move" | "resize"; y: number; top: number; lines: number } | null>(null);
  const [viewport, setViewport] = useState({ height: 0, line: 31 });
  const [top, setTop] = useState(0);
  const [lines, setLines] = useState(2.5);
  const [compact, setCompact] = useState(false);

  useLayoutEffect(() => {
    function measure() {
      const line = prompt.current && Number.parseFloat(getComputedStyle(prompt.current).lineHeight);
      setViewport({ height: window.innerHeight, line: line || 31 });
    }
    measure();
    setTop(prompt.current?.getBoundingClientRect().top ?? window.innerHeight / 3);
    grip.current?.focus({ preventScroll: true });
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [prompt]);

  const available = viewport.height - topMargin - bottomMargin;
  const limit = clamp(available / viewport.line, minLines, maxLines);
  const visibleLines = Math.min(lines, limit);
  const height = visibleLines * viewport.line;
  const y = clamp(top, topMargin, viewport.height - bottomMargin - height);

  function begin(event: PointerEvent<HTMLButtonElement>, mode: "move" | "resize") {
    if (event.button !== 0) return;
    drag.current = { mode, y: event.clientY, top: y, lines: visibleLines };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    if (!start || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const delta = event.clientY - start.y;
    if (start.mode === "move") {
      setTop(clamp(start.top + delta, topMargin, viewport.height - bottomMargin - height));
    } else {
      const maxAtTop = clamp((viewport.height - bottomMargin - start.top) / viewport.line, minLines, limit);
      setTop(start.top);
      setLines(clamp(start.lines + delta / viewport.line, minLines, maxAtTop));
    }
  }

  function adjust(event: KeyboardEvent<HTMLButtonElement>, mode: "move" | "resize") {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const step = event.key === "ArrowDown" ? 1 : -1;
    if (mode === "move") setTop(clamp(y + step * viewport.line, topMargin, viewport.height - bottomMargin - height));
    else {
      const maxAtTop = clamp((viewport.height - bottomMargin - y) / viewport.line, minLines, limit);
      setTop(y);
      setLines(clamp(visibleLines + step, minLines, maxAtTop));
    }
  }

  return <aside className="line-reader" aria-label="Line Reader controls">
    <div className="line-reader-actions">
      <button type="button" aria-label={compact ? "Use full-width reading window" : "Use compact reading window"} onClick={() => setCompact(!compact)}>
        {compact ? <Maximize2 size={19} /> : <Minimize2 size={19} />}
      </button>
      <button type="button" aria-label="Close Line Reader" onClick={close}><X size={20} /></button>
    </div>
    <div className="line-reader-window" data-compact={compact} style={{ top: y, height }}>
      <button ref={grip} type="button" className="line-reader-grip" aria-label="Move reading window with up and down arrows"
        onPointerDown={(event) => begin(event, "move")} onPointerMove={move} onLostPointerCapture={() => { drag.current = null; }} onKeyDown={(event) => adjust(event, "move")}>
        <Grip size={19} />
      </button>
      <button type="button" className="line-reader-resize" aria-label="Resize reading window with up and down arrows"
        onPointerDown={(event) => begin(event, "resize")} onPointerMove={move} onLostPointerCapture={() => { drag.current = null; }} onKeyDown={(event) => adjust(event, "resize")}>
        <ChevronDown size={19} fill="currentColor" />
      </button>
    </div>
  </aside>;
}
