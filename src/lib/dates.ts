"use client";

import { useSyncExternalStore } from "react";

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const dayName = (weekday: number) => days[weekday];

// Always the next Saturday, Wednesday and so on, so an event is never in the past.
function nextDate(weekday: number) {
  const d = new Date();
  d.setDate(d.getDate() + (((weekday - d.getDay() + 7) % 7) || 7));
  return `${days[weekday]} ${d.getDate()} ${d.toLocaleDateString("en-GB", { month: "long" })}`;
}

const never = () => () => {};
// The page itself is built ahead of time, so the date is filled in by the visitor's browser.
export const useNextDate = (weekday: number) =>
  useSyncExternalStore(never, () => nextDate(weekday), () => dayName(weekday));
