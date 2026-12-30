/** Logo: a developer in headphones behind a laptop. Also used as the site icon (app/icon.svg). */
export function DevMark({ size = 46 }: { size?: number }) {
  return (
    <svg className="dev-mark" viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#0b7a56" />
      <path d="M13 56c0-13 8-19 19-19s19 6 19 19Z" fill="#fbdf83" />
      <g className="dev-head">
        <circle cx="32" cy="23" r="12" fill="#f0b896" />
        <path d="M19 24C17 12 24 7 33 7s15 6 12 17c-3-6-6-8-11-8-6 0-11 2-15 8Z" fill="#14302a" />
        <path d="M18 25a14 14 0 0 1 28 0" fill="none" stroke="#fff" strokeWidth="3" />
        <rect x="14.5" y="21" width="6" height="11" rx="3" fill="#f2603c" />
        <rect x="43.5" y="21" width="6" height="11" rx="3" fill="#f2603c" />
        <circle cx="27.5" cy="24.5" r="1.7" fill="#14302a" /><circle cx="36.5" cy="24.5" r="1.7" fill="#14302a" />
        <path d="M29 29.5q3 2.5 6 0" fill="none" stroke="#14302a" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <rect x="13" y="37" width="38" height="21" rx="4" fill="#14302a" />
      <path d="m26 43-5 4.5 5 4.5M38 43l5 4.5-5 4.5" fill="none" stroke="#a9e3c5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path className="dev-cursor" d="m33.5 42.5-3 10" stroke="#f3c544" strokeWidth="3" strokeLinecap="round" />
      <rect x="8" y="56" width="48" height="4" rx="2" fill="#fff" />
    </svg>
  );
}
