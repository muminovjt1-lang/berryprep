import { useId } from "react";

type Pose = "waving" | "thinking" | "celebrating";

export function BerryMascot({ pose, size = 152 }: { pose: Pose; size?: number }) {
  const ink = useId();
  const berry = (thinking: boolean, wink: boolean) => <>
    <path d="M55 39C37 37 28 28 32 17c12-1 24 5 29 16C64 20 76 12 91 15c0 14-13 24-31 26Z" fill="#38bdf8" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
    <path d="M30 81c-10-5-16 0-24-10M91 78c10 1 15-6 23-13M46 109l-4 11m30-11 5 11" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
    <path d="M30 81c-10-5-16 0-24-10M91 78c10 1 15-6 23-13M46 109l-4 11m30-11 5 11" fill="none" stroke="#1d4ed8" strokeWidth="4" strokeLinecap="round" />
    <path d="M27 54q-3-14 14-17 9-8 21-3 11-5 21 3 18 2 16 21 11 8 5 21 3 17-16 24-8 13-22 10-14 7-26-5-18 1-24-16-7-15 2-24-3-8 9-14Z" fill={`url(#${ink})`} stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
    <g fill="#93c5fd" opacity=".54"><ellipse cx="42" cy="47" rx="10" ry="5" transform="rotate(-25 42 47)" /><circle cx="64" cy="46" r="4" /><circle cx="82" cy="51" r="3" /><circle cx="31" cy="87" r="3.5" /><circle cx="87" cy="90" r="4" /><circle cx="67" cy="102" r="3" /></g>
    <g stroke="#10214a" fill="none" strokeWidth="3.25" strokeLinecap="round">
      {wink ? <path d="m44 71 7-4 5 5" /> : <path d="M50 65v7" />}
      <path d="M75 65v7m-19 9q7 8 14 0" />
      {thinking && <><rect x="40" y="60" width="19" height="17" rx="6" /><rect x="65" y="60" width="19" height="17" rx="6" /><path d="M59 67h6" /></>}
    </g>
    <g fill="#f9a8d4"><ellipse cx="43" cy="79" rx="5" ry="2.5" /><ellipse cx="83" cy="79" rx="5" ry="2.5" /></g>
  </>;
  return <svg className="berry-mascot" width={size} height={size * .82} viewBox="0 0 164 134" aria-hidden="true">
    <defs><linearGradient id={ink} x2=".7" y2="1"><stop stopColor="#60a5fa" /><stop offset=".5" stopColor="#3b82f6" /><stop offset="1" stopColor="#1d4ed8" /></linearGradient></defs>
    {pose === "celebrating" ? <>
      <g transform="translate(3 34) rotate(-10 44 44) scale(.74)">{berry(false, true)}</g>
      <g transform="translate(83 18) rotate(12 41 41) scale(.66)">{berry(false, false)}</g>
      <path d="M77 10v18m-9-9h18m59-13v16m-8-8h16M120 103v16m-8-8h16" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
    </> : <>
      <g transform="translate(13 6)">{berry(pose === "thinking", pose === "waving")}</g>
      {pose === "thinking" ? <g fill="#dbeafe" stroke="#2563eb" strokeWidth="2"><circle cx="121" cy="49" r="3"/><circle cx="128" cy="40" r="5"/><path d="M131 24c0-4 4-8 8-7 3-6 11-6 14 0 8 4 5 13-3 13h-13c-4 0-7-2-6-6Z"/></g> : <path d="m129 59 6-5m-7-1 1-7m6 19 7-2" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />}
    </>}
  </svg>;
}
