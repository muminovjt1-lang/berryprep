import { BlockMath, InlineMath } from "react-katex";
import { mathPattern, normalizeMath } from "@/lib/questions";

export function MathText({ children }: { children: string }) {
  const normalized = normalizeMath(children);
  const error = () => <span className="math-render-error" role="note">Math expression unavailable</span>;
  return normalized.split(mathPattern).map((part, index) => {
    if (index % 2 === 0) return <span key={index}>{part.replaceAll("\\$", "$")}</span>;
    const display = part.startsWith("$$");
    return display
      ? <BlockMath key={index} renderError={error} math={part.slice(2, -2)} />
      : <InlineMath key={index} renderError={error} math={part.slice(1, -1)} />;
  });
}

export function QuestionDiagram({ diagram }: { diagram: "triangle" | "circle" | "linear-graph" }) {
  const description = diagram === "triangle"
    ? "Right triangle ABC. AB is 6, BC is 8, and angle B is 90 degrees."
    : diagram === "linear-graph" ? "Coordinate grid with a line through (0, 1) and (2, 5)." : "Circle centered at O with a shaded sector between radii OA and OB. Angle AOB is 120 degrees.";
  return <img className="question-diagram" draggable={false} src={`/${diagram}.svg`} width={280} height={diagram === "triangle" ? 210 : 230} alt={description} />;
}
