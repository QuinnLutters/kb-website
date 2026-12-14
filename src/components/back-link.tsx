"use client";

import { useRouter } from "next/navigation";
import { Icon } from "./icon";

export function BackLink({ fallback = "/" }: { fallback?: string }) {
  const router = useRouter();
  return (
    <button type="button" className="flex min-h-11 items-center gap-1.5 pr-2 text-chip font-semibold hover:underline"
      onClick={() => (window.history.length > 1 ? router.back() : router.push(fallback))}>
      <Icon name="back" />
      Back
    </button>
  );
}
