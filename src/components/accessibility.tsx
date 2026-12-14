"use client";

import { useId, useSyncExternalStore, type ReactNode } from "react";
import { update, useStore, type State } from "@/lib/store";
import { Segments } from "./segments";
import { Switch } from "./switch";

const sizes = ["Normal", "Large", "Largest"];
const query = "(prefers-reduced-motion: reduce)";
const watch = (l: () => void) => {
  const m = window.matchMedia(query);
  m.addEventListener("change", l);
  return () => m.removeEventListener("change", l);
};

function Setting({ title, text, control, stack }: { title: string; text: string; control: (textId: string) => ReactNode; stack?: boolean }) {
  const id = useId();
  return (
    <div className={`flex gap-4 rounded-button bg-block p-[18px] laptop:min-h-[142px] laptop:gap-6 laptop:p-8 ${stack ? "flex-col laptop:flex-row laptop:flex-wrap laptop:items-center" : "items-center"}`}>
      <div className="flex-1">
        <h2 className="font-title text-message font-bold">{title}</h2>
        <p id={id} className="mt-1">{text}</p>
      </div>
      {control(id)}
    </div>
  );
}

export function AccessibilitySettings() {
  const s = useStore();
  const device = useSyncExternalStore(watch, () => window.matchMedia(query).matches, () => false);
  return (
    <div className="mt-6 grid gap-3 laptop:mt-16 laptop:grid-cols-2 laptop:gap-6">
      <Setting stack title="Text size" text="Makes all text bigger." control={() => (
        <Segments label="Text size" options={sizes} value={sizes[s.textSize]} onChange={(v) => update({ textSize: sizes.indexOf(v) as State["textSize"] })} />
      )} />
      <Setting title="Simple mode" text="Share a memory one question at a time." control={(id) => <Switch label="Simple mode" describedBy={id} on={s.simple} onChange={(simple) => update({ simple })} />} />
      <Setting title="Underline links" text="Makes links easier to spot." control={(id) => <Switch label="Underline links" describedBy={id} on={s.underline} onChange={(underline) => update({ underline })} />} />
      <Setting title="Less movement" text="Turns off animations." control={(id) => <Switch label="Less movement" describedBy={id} on={s.lessMotion ?? device} onChange={(lessMotion) => update({ lessMotion })} />} />
    </div>
  );
}
