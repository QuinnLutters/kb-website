"use client";

import { useState } from "react";
import { toggleMarked, useStore } from "@/lib/store";
import { useNextDate } from "@/lib/dates";
import { Button } from "./button";
import { Icon } from "./icon";

// "Save", "Keep it for me" and "I'm going": remembers the choice and shows it on the button.
export function MarkButton({ id, off, on, className = "" }: { id: string; off: string; on: string; className?: string }) {
  const active = useStore().marked.includes(id);
  return (
    <Button main aria-pressed={active} onClick={() => toggleMarked(id)} className={`gap-2 ${className}`}>
      {active && <Icon name="check" />}
      {active ? on : off}
    </Button>
  );
}

export function SavedCount({ id, count }: { id: string; count: number }) {
  const mine = useStore().marked.includes(id);
  return <p aria-live="polite" className="text-ink-soft">{mine ? `Saved by you and ${count} others` : `Saved by ${count} people`}</p>;
}

export function NextDate({ weekday }: { weekday: number }) {
  return <>{useNextDate(weekday)}</>;
}

export function BringAFriend({ path }: { path: string }) {
  const [message, setMessage] = useState("");
  async function copy() {
    const link = window.location.origin + path;
    try {
      await navigator.clipboard.writeText(link);
      setMessage("Link copied. Send it to a friend.");
    } catch {
      setMessage(`Send this link to a friend: ${link}`);
    }
  }
  return (
    <div className="flex flex-col gap-2">
      <Button onClick={copy}>Bring a friend</Button>
      <p role="status" className="text-label empty:hidden">{message}</p>
    </div>
  );
}
