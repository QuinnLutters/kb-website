"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { decades } from "@/data/content";
import { sendDraft, setDraft, update, useDraft } from "@/lib/store";
import { Button } from "./button";
import { Icon } from "./icon";
import { Consent, FilePreview } from "./share";

const UNKNOWN = "I don't know";

export function SimpleMode() {
  const router = useRouter();
  const draft = useDraft();
  const [step, setStep] = useState(1);
  const [unknown, setUnknown] = useState(false);
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const id = useId();

  // A new question: start reading at the top again.
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus();
    window.scrollTo(0, 0);
  }, [step]);

  function goTo(n: number) {
    moved.current = true;
    setError("");
    setStep(n);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (step === 1) return draft.place.trim() ? goTo(2) : setError("Type a place, or the city if you're not sure.");
    if (step === 2) return goTo(3);
    if (!draft.consent) return setError("Tick this box to share your memory.");
    sendDraft([draft.place.trim(), draft.decade].filter(Boolean).join(", "));
    moved.current = false;
    setStep(1);
    setUnknown(false);
    router.push("/share/thanks");
  }

  function back() {
    if (step > 1) return goTo(step - 1);
    update({ simple: false });
    router.push("/share");
  }

  const it = draft.media === "video" ? "video" : draft.media === "audio" ? "recording" : "photo";
  const made = draft.media === "video" || draft.media === "audio" ? "made" : "taken";
  const questions = draft.url && draft.media !== "other"
    ? [`Where was this ${it} ${made}?`, `When was this ${it} ${made}?`, "What do you remember?"]
    : ["Where was this?", "When was this?", "What do you remember?"];
  const help = ["For example: Eindhoven, Strijp-S", "A guess is fine.", "For example: who was there? You can also leave this empty."];
  const pick = (d: string) => { setUnknown(d === UNKNOWN); setDraft({ decade: d === UNKNOWN ? "" : d }); };

  return (
    <form noValidate onSubmit={submit}>
      <div aria-hidden className="grid grid-cols-3 gap-2 laptop:gap-6">
        {[1, 2, 3].map((n) => <span key={n} className={`h-2 border-[1.5px] border-ink ${n <= step ? "bg-ink" : ""}`} />)}
      </div>
      <p className="mt-3 text-lead font-semibold">Step {step} of 3</p>
      <h1 ref={heading} tabIndex={-1} id={`${id}-q`} className="mt-6 font-title text-hero outline-none laptop:mt-14 laptop:text-hero-l">{questions[step - 1]}</h1>
      <div className="mt-6 grid gap-5 laptop:mt-14 laptop:grid-cols-2 laptop:gap-6">
        {draft.url && (
          <div className="h-[196px] laptop:h-[420px]">
            <div className="relative ml-4 mt-2 h-[170px] w-60 -rotate-3 overflow-hidden bg-block laptop:ml-5 laptop:mt-4 laptop:h-[370px] laptop:w-[min(520px,90%)]"><FilePreview file={draft} /></div>
          </div>
        )}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            {step === 1 && (
              <input type="text" autoComplete="off" aria-labelledby={`${id}-q`} aria-describedby={`${id}-h`} aria-required aria-invalid={!!error} value={draft.place} placeholder="Type a place" onChange={(e) => { setDraft({ place: e.target.value }); setError(""); }}
                className={`min-h-16 w-full rounded-field border-ink px-4 py-4 text-lead placeholder:text-ink-soft ${error ? "border-[3px]" : "border-[1.5px]"}`} />
            )}
            {step === 2 && (
              <div role="group" aria-labelledby={`${id}-q`} className="mb-2 flex flex-wrap gap-[9px] laptop:gap-3">
                {[...decades, UNKNOWN].map((d) => {
                  const on = d === UNKNOWN ? unknown : draft.decade === d;
                  return (
                    <button key={d} type="button" aria-pressed={on} onClick={() => pick(d)}
                      className={`flex min-h-12 items-center gap-2 rounded-pill border-[1.5px] border-ink px-[18px] text-base font-semibold transition-colors laptop:min-h-14 laptop:px-6 laptop:text-lead ${on ? "bg-lime" : "hover:bg-ink hover:text-paper"}`}>
                      {on && <Icon name="check" />}{d}
                    </button>
                  );
                })}
              </div>
            )}
            {step === 3 && (
              <textarea rows={5} aria-labelledby={`${id}-q`} aria-describedby={`${id}-h`} value={draft.story} placeholder="Write it in your own words" onChange={(e) => setDraft({ story: e.target.value })}
                className="w-full rounded-field border-[1.5px] border-ink px-4 py-4 text-lead placeholder:text-ink-soft" />
            )}
            <p id={`${id}-h`} className="text-recipe laptop:text-lead">{help[step - 1]}</p>
          </div>
          {step === 3 && <Consent big error={draft.consent ? undefined : error} />}
          {step === 1 && <p role="alert" className="flex items-center gap-1.5 font-semibold empty:hidden">{error && <><Icon name="info" />{error}</>}</p>}
          <div className="grid gap-3 laptop:grid-cols-2 laptop:gap-6">
            <Button main type="submit">{step === 3 ? "Send for review" : "Next"}</Button>
            <Button onClick={back}>{step === 1 ? "Back to normal mode" : "Back"}</Button>
          </div>
        </div>
      </div>
    </form>
  );
}
