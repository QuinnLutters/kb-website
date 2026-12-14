"use client";

import { useSent } from "@/lib/store";
import { ButtonLink } from "./button";
import { FilePreview } from "./share";

export function Thanks() {
  const sent = useSent();
  const steps = ["A librarian checks your memory first.", "Then it shows in the archive and on the wall in the library.", "We e-mail you when it is live."];
  return (
    <div className="grid gap-6 laptop:grid-cols-2">
      {sent?.url && (
        <figure className="order-last flex flex-col gap-2.5 laptop:order-first">
          <div className="relative aspect-[358/270] overflow-hidden bg-block laptop:aspect-[648/562]"><FilePreview file={sent} /></div>
          <figcaption>{sent.title}</figcaption>
        </figure>
      )}
      <div className="flex flex-col gap-6 laptop:gap-8">
        <div className="flex flex-col gap-2 laptop:gap-3">
          <h1 className="font-title text-thanks laptop:text-hero-l">Thank you!</h1>
          <p className="text-lead text-ink-soft laptop:text-reason-l">{sent && !sent.url ? `“${sent.title}” is waiting for review.` : "Your memory is waiting for review."}</p>
        </div>
        <section className="rounded-button bg-block p-6 laptop:p-9">
          <h2 className="font-title text-panel font-bold laptop:text-panel-l">What happens next</h2>
          <ol role="list" className="mt-6 flex flex-col gap-5">
            {steps.map((s, i) => (
              <li key={s} className="flex items-start gap-4 text-recipe laptop:text-lead">
                <span className="grid size-[30px] shrink-0 place-items-center rounded-pill border border-ink bg-lime text-base font-bold">{i + 1}</span>
                <span className="pt-0.5">{s}</span>
              </li>
            ))}
          </ol>
        </section>
        <div className="grid gap-3 laptop:grid-cols-2 laptop:gap-6">
          <ButtonLink main href="/profile">See your memories</ButtonLink>
          <ButtonLink href="/share">Add another memory</ButtonLink>
        </div>
        <p className="text-label text-ink-soft">This is a prototype. Your memory stays on this device and nobody else can see it.</p>
      </div>
    </div>
  );
}
