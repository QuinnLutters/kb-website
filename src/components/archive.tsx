"use client";

import { useState } from "react";
import { era, interests, memories, type Memory } from "@/data/content";
import { ItemCard } from "./card";
import { Icon } from "./icon";
import { Segments } from "./segments";

const groups = {
  Theme: (m: Memory) => m.category as string,
  Place: (m: Memory) => m.place,
  Era: era,
};
type Group = keyof typeof groups;
const places = ["City centre", "Strijp-S", "Philips Stadion", "Evoluon", "TU/e", "Waalre", "Elsewhere in Eindhoven"];

// Only filters that have memories, so new decades show up by themselves once they are added.
const options: Record<Group, string[]> = {
  Theme: interests.filter((i) => memories.some((m) => m.category === i)),
  Place: places.filter((p) => memories.some((m) => m.place === p)),
  Era: [...new Set(memories.map(era))].sort(),
};

// Six cards make the pattern from the design. What is left over gets rows of three or two.
const pattern = ["large", "small", "small", "large", "small", "small"] as const;
const spans = {
  large: "laptop:col-span-6 laptop:row-span-2 laptop:min-h-[648px]",
  small: "laptop:col-span-3",
  third: "laptop:col-span-4 laptop:min-h-[424px]",
  half: "laptop:col-span-6 laptop:min-h-[486px]",
};
function sizes(n: number): (keyof typeof spans)[] {
  const out: (keyof typeof spans)[] = [];
  let left = n;
  while (left >= 6) { out.push(...pattern); left -= 6; }
  if (left === 4) out.push("half", "half", "half", "half");
  else {
    if (left >= 3) { out.push("third", "third", "third"); left -= 3; }
    for (; left > 0; left--) out.push("half");
  }
  return out;
}

export function Archive() {
  const [group, setGroup] = useState<Group>("Theme");
  const [picked, setPicked] = useState<Record<Group, string>>({ Theme: options.Theme[0], Place: options.Place[0], Era: options.Era[0] });
  const value = picked[group];
  const shown = memories.filter((m) => groups[group](m) === value);
  const size = sizes(shown.length);
  const where = group === "Theme" ? `about ${value}` : group === "Place" ? (value === "Elsewhere in Eindhoven" ? "from elsewhere in Eindhoven" : `from ${value}`) : `from the ${value}`;

  return (
    <>
      <div className="mt-6 grid gap-6 laptop:mt-16 laptop:grid-cols-4">
        <p>Memories shared by people from Eindhoven. Browse, no search needed.</p>
        <div className="flex flex-col items-start gap-4 laptop:col-span-3">
          <Segments label="Sort the archive by" options={["Theme", "Place", "Era"]} value={group} onChange={(g) => setGroup(g as Group)} />
          <div role="group" aria-label={group} className="flex flex-wrap gap-2">
            {options[group].map((o) => <Chip key={o} on={o === value} onClick={() => setPicked({ ...picked, [group]: o })}>{o}</Chip>)}
          </div>
        </div>
      </div>
      <h2 aria-live="polite" className="mt-8 font-bold laptop:mt-16">{shown.length} {shown.length === 1 ? "memory" : "memories"} {where}</h2>
      <ul role="list" className="mt-4 grid grid-flow-row-dense grid-cols-1 gap-4 tablet:grid-cols-2 laptop:grid-cols-12 laptop:gap-6">
        {shown.map((m, i) => (
          <li key={m.id} className={`flex min-h-[312px] ${spans[size[i]]}`}><ItemCard item={m} large={size[i] === "large"} wide={size[i] !== "small"} className="w-full" /></li>
        ))}
      </ul>
    </>
  );
}

export function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: string }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick}
      className={`flex min-h-11 items-center gap-1.5 rounded-pill border border-ink px-4 text-chip font-medium transition-colors ${on ? "bg-lime" : "bg-paper hover:bg-ink hover:text-paper"}`}>
      {on && <Icon name="check" size={18} />}
      {children}
    </button>
  );
}
