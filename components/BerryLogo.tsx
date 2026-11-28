export function BerryLogo({ size = 36 }: { size?: number }) {
  return (
    <svg className="berry-logo" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#2563EB" />
      <rect x=".75" y=".75" width="38.5" height="38.5" rx="9.25" fill="none" stroke="#FFF" strokeOpacity=".22" />
      <g fill="#FFF">
        <path d="M19.6 13.4c-5.1.7-8.1-1.5-9.5-6.2 4.8-.5 8.4 1.4 9.5 6.2Zm1.3-.4c.1-4.2 3.1-6.8 8.3-7.4-.6 4.8-3.4 7.5-8.3 7.4Z" />
        <circle cx="15" cy="17.8" r="4.2" />
        <circle cx="23.4" cy="17.5" r="4.4" />
        <circle cx="13.5" cy="24" r="3.8" />
        <circle cx="20" cy="23.6" r="4.2" />
        <circle cx="26.5" cy="23.4" r="3.9" />
        <circle cx="16.6" cy="28.7" r="3.6" />
        <circle cx="23.3" cy="28.6" r="3.7" />
        <circle cx="20" cy="32" r="3.05" />
      </g>
    </svg>
  );
}
