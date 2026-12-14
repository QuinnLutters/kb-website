"use client";

export function Segments({ label, options, value, onChange, className = "" }: { label: string; options: string[]; value: string; onChange: (v: string) => void; className?: string }) {
  return (
    <div role="group" aria-label={label} className={`inline-flex max-w-full flex-wrap gap-1 rounded-[26px] border border-ink bg-paper p-1 ${className}`}>
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={o === value} onClick={() => onChange(o)}
          className={`min-h-10 flex-1 whitespace-nowrap rounded-pill px-3 text-chip transition-colors tablet:px-[18px] ${o === value ? "bg-ink font-semibold text-paper" : "font-medium text-ink-soft hover:text-ink hover:underline"}`}>
          {o}
        </button>
      ))}
    </div>
  );
}
