"use client";

import { useId, useLayoutEffect, useRef } from "react";
import type { Book, Memory } from "@/data/content";
import { useStore } from "@/lib/store";
import { Button, ButtonLink } from "./button";
import { Icon, type IconName } from "./icon";

export function Why({ item }: { item: Memory | Book }) {
  const ref = useRef<HTMLDialogElement>(null);
  const title = useId();
  const { interests, personal } = useStore();

  // Next.js keeps the last pages alive, so close the pop-up when you leave.
  useLayoutEffect(() => {
    const d = ref.current;
    return () => d?.close();
  }, []);

  const reasons: [IconName, string][] = [];
  if (personal && interests.includes(item.category)) reasons.push(["heart", `You picked ${item.category}`]);
  if (item.kind === "memory") {
    reasons.push(["pin", item.place === "Elsewhere in Eindhoven" ? "It is from Eindhoven" : `It is from near you: ${item.place}`]);
    reasons.push(["users", `${item.saves} people saved it`]);
  } else {
    reasons.push(["recipe", `It goes with memories about ${item.category}`]);
    reasons.push(["pin", item.onShelf ? "It is on the shelf at your branch" : "It is back at your branch next week"]);
  }
  const close = () => ref.current?.close();

  return (
    <>
      <Button onClick={() => ref.current?.showModal()}>Why am I seeing this?</Button>
      <dialog ref={ref} aria-labelledby={title} onClick={(e) => e.target === ref.current && close()}
        className="m-0 mt-auto max-h-[90dvh] w-full max-w-none overflow-y-auto overscroll-contain rounded-t-tab bg-paper text-ink laptop:m-auto laptop:w-[648px] laptop:rounded-button">
        <div className="p-5 pb-8 laptop:p-9">
          <div className="flex items-start justify-between gap-2">
            <h2 id={title} className="font-title text-dialog font-bold laptop:text-dialog-l">Why am I seeing this?</h2>
            <button type="button" onClick={close} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-pill bg-block-2 hover:bg-ink hover:text-paper"><Icon name="close" /></button>
          </div>
          <p className="mt-2 text-story text-ink-soft">You see <span lang={item.kind === "book" && item.language === "Dutch" ? "nl" : undefined}>{item.title}</span> because:</p>
          <ul role="list" className="mt-6 flex flex-col gap-4">
            {reasons.map(([icon, text]) => (
              <li key={text} className="flex items-center gap-4 text-lead font-semibold laptop:text-reason-l">
                <span className="grid size-11 shrink-0 place-items-center rounded-pill border border-ink bg-lime"><Icon name={icon} size={22} /></span>
                {text}
              </li>
            ))}
          </ul>
          <div className="mt-7 rounded-button bg-block px-6 py-5">
            <h3 className="text-lead font-bold">Not an ad</h3>
            <p className="mt-1">The library suggests this from your interests and from what people near you share. We do not sell your data, and you can switch personal suggestions off.</p>
          </div>
          <div className="mt-7 grid gap-3 laptop:grid-cols-2 laptop:gap-6">
            <Button main onClick={close}>Got it</Button>
            <ButtonLink href="/welcome">Change my interests</ButtonLink>
          </div>
        </div>
      </dialog>
    </>
  );
}
