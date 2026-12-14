"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { defaultInterests, interests, MAX_INTERESTS, type Interest } from "@/data/content";
import { update, useStore } from "@/lib/store";
import { Button } from "./button";
import { Icon } from "./icon";

export function Onboarding() {
  const router = useRouter();
  const saved = useStore();
  const [own, setOwn] = useState<Interest[] | null>(null);
  const [full, setFull] = useState(false);
  const picked = own ?? (saved.interests.length ? saved.interests : saved.onboarded ? [] : defaultInterests);

  function toggle(i: Interest) {
    const on = picked.includes(i);
    const tooMany = !on && picked.length >= MAX_INTERESTS;
    setFull(tooMany);
    if (!tooMany) setOwn(on ? picked.filter((p) => p !== i) : [...picked, i]);
  }

  function go(list: Interest[]) {
    update({ interests: list, onboarded: true });
    setOwn(null);
    setFull(false);
    router.push("/");
  }

  const message = full
    ? { title: `You can pick up to ${MAX_INTERESTS}`, text: "Take one off first, then pick another one." }
    : !saved.onboarded && own === null
      ? { title: `We picked ${MAX_INTERESTS} to start with`, text: "These are popular in Eindhoven. Tap one to remove it, then pick your own." }
      : { title: `${picked.length} of ${MAX_INTERESTS} picked`, text: picked.length ? "Tap one to remove it." : "Without any, your feed shows what's popular." };

  return (
    <div className="on-dark flex min-h-dvh flex-col bg-ink text-paper">
      <header className="mx-auto flex min-h-14 w-full max-w-[1440px] items-center px-4 laptop:min-h-16 laptop:px-[60px] laptop:pt-2">
        <span className="font-title text-message font-bold">My Library</span>
      </header>
      <main className="mx-auto flex w-full max-w-[852px] flex-1 flex-col px-4 pb-7 pt-5 laptop:justify-center laptop:pb-24">
        <h1 className="font-title text-hero laptop:text-welcome-l">What are you into?</h1>
        <p className="mt-2 max-w-[720px] text-lead laptop:mt-4 laptop:text-story">
          Pick up to 3 things you&apos;re into. We use them to fill your feed with books, activities and memories from Eindhoven. You can change this or turn it off at any time.
        </p>
        <h2 id="pick" className="mt-6 text-lead font-bold laptop:mt-8">Your interests (up to 3)</h2>
        <div role="group" aria-labelledby="pick" className="mt-3 flex flex-wrap gap-[9px] laptop:mt-4 laptop:gap-3">
          {interests.map((i) => {
            const on = picked.includes(i);
            return (
              <button key={i} type="button" aria-pressed={on} onClick={() => toggle(i)}
                className={`flex min-h-12 items-center gap-[9px] rounded-pill border-[1.5px] pl-3 pr-[18px] text-base font-semibold transition-colors laptop:min-h-14 laptop:pl-[17px] laptop:pr-[22px] laptop:text-lead ${on ? "border-lime bg-lime text-ink" : "border-paper hover:border-lime hover:text-lime"}`}>
                <Icon name={on ? "pill-check" : "pill-plus"} size={19} />
                {i}
              </button>
            );
          })}
        </div>
        <div aria-live="polite" className="mt-6 laptop:mt-8">
          <p className="font-title text-message font-bold">{message.title}</p>
          <p className="mt-1">{message.text}</p>
        </div>
        <div className="mt-auto pt-8 laptop:mt-0">
          <p className="mb-3 text-label laptop:hidden">Skip shows a mix of what&apos;s popular in your library.</p>
          <div className="flex flex-row-reverse gap-3 laptop:flex-row laptop:gap-4">
            <Button main onClick={() => go(picked)} className="flex-1 hover:border-paper laptop:w-60 laptop:flex-none">Continue</Button>
            <Button onClick={() => go([])} className="flex-1 hover:border-paper laptop:w-60 laptop:flex-none">Skip for now</Button>
          </div>
          <p className="mt-8 hidden text-label laptop:block">Skip shows a mix of what&apos;s popular in your library.</p>
        </div>
      </main>
    </div>
  );
}
