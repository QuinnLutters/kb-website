"use client";

export function Switch({ label, describedBy, on, onChange }: { label: string; describedBy?: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} aria-describedby={describedBy} onClick={() => onChange(!on)} className="flex min-h-11 shrink-0 items-center gap-2.5">
      <span aria-hidden>{on ? "On" : "Off"}</span>
      <span className={`relative h-8 w-14 rounded-pill border-[1.5px] border-ink transition-colors ${on ? "bg-lime" : "bg-paper"}`}>
        <span className={`absolute left-[4.5px] top-[4.5px] size-5 rounded-pill bg-ink transition-transform ${on ? "translate-x-6" : ""}`} />
      </span>
    </button>
  );
}
