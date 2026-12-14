import type { ReactNode } from "react";
import type { Book } from "@/data/content";

// Made-up books with drawn covers, in the same flat style as the covers in the design.
const art: Record<string, { bg: string; fg: string; draw: ReactNode }> = {
  "light-for-the-street": {
    bg: "#1b2a52", fg: "#ffe08a",
    draw: <><circle cx="50" cy="80" r="22" /><rect x="41" y="100" width="18" height="6" /><rect x="43" y="108" width="14" height="5" /><path d="M42 82q4-10 8 0q4-10 8 0" fill="none" stroke="#1b2a52" strokeWidth="2.5" /></>,
  },
  "drie-dagen-lampegat": {
    bg: "#b3261e", fg: "#ffe9c7",
    draw: <><path d="M18 108 30 66l14 22 8-32 12 32 16-22 6 42Z" /><circle cx="30" cy="64" r="5" /><circle cx="52" cy="54" r="5" /><circle cx="80" cy="64" r="5" /><rect x="18" y="112" width="68" height="7" /></>,
  },
  "row-twelve": {
    bg: "#f3efe6", fg: "#b3261e",
    draw: <>{[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => <rect key={`${r}${c}`} x={17 + c * 15} y={60 + r * 16} width="11" height="11" rx="3" fill={r === 2 && c === 3 ? "#111111" : undefined} />))}</>,
  },
  "three-chords-one-basement": {
    bg: "#41155c", fg: "#ff8fc0",
    draw: <><path d="M20 66h64M20 76h64M20 86h64M20 96h64M20 106h64M20 116h64" stroke="#ff8fc0" strokeWidth="1.6" /><circle cx="36" cy="76" r="6" /><circle cx="54" cy="96" r="6" /><circle cx="72" cy="86" r="6" /></>,
  },
  "room-for-rent": {
    bg: "#2f5d50", fg: "#fff6dc",
    draw: <><path d="M26 64h48v54H26z" /><path d="M50 64v54M26 91h48" stroke="#2f5d50" strokeWidth="4" /><path d="M32 70h12v15H32z" fill="#2f5d50" opacity="0.35" /><rect x="20" y="118" width="60" height="5" /></>,
  },
};

export function Cover({ book, className = "" }: { book: Book; className?: string }) {
  const a = art[book.id];
  return (
    <svg viewBox="0 0 100 150" role="img" aria-label={`Cover of ${book.title}`} className={className}>
      <rect width="100" height="150" rx="3" fill={a.bg} />
      <g fill={a.fg}>{a.draw}</g>
      <rect width="5" height="150" fill="#000" opacity="0.16" />
      <g fill={a.fg} fontFamily="var(--font-inter)" aria-hidden>
        <text fontSize="13" fontWeight="700">{book.lines.map((l, i) => <tspan key={l} x="12" y={21 + i * 14}>{l}</tspan>)}</text>
        <text x="12" y="140" fontSize="7.5" fontWeight="500">{book.author}</text>
      </g>
    </svg>
  );
}
