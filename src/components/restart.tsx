"use client";

import { useEffect } from "react";
import { STORAGE_KEY } from "@/lib/settings-script";

// Clears everything and opens the onboarding. For in between two test participants.
export function Restart() {
  useEffect(() => {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* nothing stored */ }
    // A full page load, so nothing from the last visitor stays in memory.
    window.location.replace("/welcome");
  }, []);
  return <p className="p-6 text-paper">Starting again…</p>;
}
