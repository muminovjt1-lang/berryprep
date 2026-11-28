"use client";

import { CircleMinus, CirclePlus, Maximize2, RotateCcw } from "lucide-react";
import { useId, useRef, useState, type PointerEvent } from "react";
import { graphConfig, imageSource, type Graph } from "@/lib/figures";
import type { PublicQuestion } from "@/lib/question-types";
import { QuestionDiagram } from "./math-text";
import { Modal } from "./study-views";

type Figure = Pick<PublicQuestion, "diagram" | "image_url" | "figure_alt" | "graph">;
const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

function ticks(min: number, max: number) {
  const power = 10 ** Math.floor(Math.log10((max-min)/8));
  const step = [1,2,5,10].map((n) => n*power).find((n) => n >= (max-min)/9) ?? power;
  return Array.from({ length: 12 }, (_, i) => Math.round((Math.ceil(min/step)*step + i*step)*10000)/10000).filter((n) => n <= max + step/1000);
}

function CoordinateGraph({ graph }: { graph: Graph }) {
  const uuid = useId();
  const [xmin,xmax] = graph.x, [ymin,ymax] = graph.y;
  const x = (n: number) => 54 + (n-xmin)*450/(xmax-xmin);
  const y = (n: number) => 306 - (n-ymin)*269/(ymax-ymin);
  const xAxis = Math.max(ymin, Math.min(ymax, 0));
  const yAxis = Math.max(xmin, Math.min(xmax, 0));
  const xLabel = Math.min(318, Math.max(50, y(xAxis)+16));
  const yLabel = x(yAxis) < 80 ? x(yAxis)+9 : x(yAxis)-8;
  return <svg viewBox="0 0 560 352" role="img" aria-labelledby={uuid} className="coordinate-graph">
    <title id={uuid}>{graph.alt}</title>
    <rect x="53" y="36" width="452" height="272" rx="4" fill="#f8fafc" stroke="#cbd5e1" />
    {ticks(xmin,xmax).map((tick) => <g key={tick}><path d={`M${x(tick)} 37V306`} stroke="#cbd5e1" /><text x={x(tick)} y={xLabel} textAnchor="middle">{tick}</text></g>)}
    {ticks(ymin,ymax).map((tick) => <g key={tick}><path d={`M54 ${y(tick)}H504`} stroke="#cbd5e1" />{tick !== 0 && <text x={yLabel} y={y(tick)+4} textAnchor={yLabel > x(yAxis) ? "start" : "end"}>{tick}</text>}</g>)}
    <path d={`M54 ${y(xAxis)}H515m-5 -4 5 4 -5 4 M${x(yAxis)} 306V25m-4 5 4-5 4 5`} stroke="#0f172a" strokeWidth="1.6" fill="none" />
    <text x="522" y={y(xAxis)+4}>x</text><text x={x(yAxis)+10} y="23">y</text>
    <polyline points={graph.points.map(([a,b]) => `${x(a).toFixed(2)},${y(b).toFixed(2)}`).join(" ")} fill="none" stroke="#1d4ed8" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
  </svg>;
}

export function FigureViewer({ figure, bookImage }: { figure: Figure; bookImage?: string }) {
  const [zoom, setZoom] = useState(100);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [open, setOpen] = useState(false);
  const [imageError, setImageError] = useState<string>();
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const graph = graphConfig(figure.graph);
  const image = bookImage && /^\/mathbook-layout\/[a-z0-9-]+\.webp$/.test(bookImage) ? bookImage : imageSource(figure.image_url);
  if (!figure.diagram && !graph && !image) return null;
  function changeZoom(value: number) {
    setZoom(value);
    setOffset({ x: 0,y: 0 });
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const { width, height } = event.currentTarget.getBoundingClientRect();
    const { x,y,ox,oy } = drag.current;
    const scale = (zoom/100 - 1)/2;
    setOffset({ x: clamp(ox + event.clientX - x, width*scale), y: clamp(oy + event.clientY - y, height*scale) });
  }
  function card(expanded = false) {
    return <div className={`figure-card ${expanded ? "figure-expanded" : ""}`}>
      <div className="figure-controls" aria-label="Figure zoom">
        <button className="icon-button" aria-label="Zoom in" disabled={zoom >= 250} onClick={() => changeZoom(Math.min(250,zoom+25))}><CirclePlus size={18} /></button>
        <button className="icon-button" aria-label="Zoom out" disabled={zoom <= 100} onClick={() => changeZoom(Math.max(100,zoom-25))}><CircleMinus size={18} /></button>
        <output aria-live="polite">{zoom}%</output>
        <button className="figure-reset" disabled={zoom === 100} onClick={() => changeZoom(100)}><RotateCcw size={14} /> Reset</button>
        {!expanded && <button className="icon-button figure-expand" aria-label="Expand figure" onClick={() => { setOffset({ x: 0,y: 0 }); setOpen(true); }}><Maximize2 size={17} /></button>}
      </div>
      <div className="figure-viewport" data-zoomed={zoom > 100} onPointerDown={(event) => {
        if (zoom <= 100 || event.button !== 0) return;
        drag.current = { x: event.clientX,y: event.clientY,ox: offset.x,oy: offset.y };
        event.currentTarget.setPointerCapture(event.pointerId);
      }} onPointerMove={move} onLostPointerCapture={() => { drag.current = null; }}>
        <div className="figure-art" style={{ transform: `translate(${offset.x}px,${offset.y}px) scale(${zoom/100})` }}>
          {graph ? <CoordinateGraph graph={graph} /> : image ? imageError === image ? <p className="secondary">{figure.figure_alt ?? "Figure"} · Image unavailable</p> :
            <img src={image} alt={figure.figure_alt ?? "Question figure"} referrerPolicy="no-referrer" draggable={false} onError={() => setImageError(image)} /> : figure.diagram && <QuestionDiagram diagram={figure.diagram} />}
        </div>
      </div>
    </div>;
  }
  return <>{card()}{open && <Modal title="Question figure" className="figure-lightbox" close={() => { setOpen(false); setOffset({ x: 0,y: 0 }); }}>{card(true)}</Modal>}</>;
}
