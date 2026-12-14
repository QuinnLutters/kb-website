"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { decades } from "@/data/content";
import { chooseFile, removeFile, sendDraft, setDraft, update, useDraft, useStore, type Draft } from "@/lib/store";
import { Chip } from "./archive";
import { Button, ButtonLink } from "./button";
import { Icon } from "./icon";

export function FilePreview({ file, className = "" }: { file: Pick<Draft, "url" | "media" | "fileName">; className?: string }) {
  if (!file.url) return null;
  if (file.media === "image") return <Image src={file.url} alt="The photo you chose" fill unoptimized className={`object-cover ${className}`} />;
  if (file.media === "video") return <video src={file.url} controls className="absolute inset-0 size-full bg-ink" aria-label="The video you chose" />;
  if (file.media === "audio") return <audio src={file.url} controls className="absolute inset-x-4 top-1/2 w-[calc(100%-32px)] -translate-y-1/2" aria-label="The recording you chose" />;
  return <p className="grid size-full place-items-center p-4 text-center font-semibold">{file.fileName}</p>;
}

function FilePicker({ onChosen }: { onChosen?: () => void }) {
  const draft = useDraft();
  const id = useId();
  function choose(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    chooseFile(file);
    onChosen?.();
  }
  return (
    <div>
      <div className={`relative overflow-hidden ${draft.url ? "bg-block" : "border-2 border-dashed border-ink hover:bg-block"} h-[220px] laptop:h-[400px]`}>
        <FilePreview file={draft} />
        <input id={id} type="file" accept="image/*,video/*,audio/*,.pdf,.txt,.doc,.docx" onChange={choose} className="peer sr-only" />
        {!draft.url && (
          <label htmlFor={id} className="absolute inset-0 flex items-center justify-center p-4 text-center text-lead font-semibold laptop:text-reason-l">
            <span><span aria-hidden>+ </span>Choose a photo, video, song or story</span>
          </label>
        )}
        <span className="pointer-events-none absolute inset-1 hidden border-[3px] border-ink peer-focus-visible:block" />
      </div>
      {draft.url && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="min-w-0 break-all text-label">{draft.fileName}</p>
          <span className="flex gap-4">
            <label htmlFor={id} className="grid min-h-11 place-items-center font-semibold underline underline-offset-4">Change</label>
            <button type="button" onClick={removeFile} className="min-h-11 font-semibold underline underline-offset-4">Remove</button>
          </span>
        </div>
      )}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return <p id={id} className="flex items-center gap-1.5 text-label font-semibold"><Icon name="info" size={18} />{children}</p>;
}

function Field({ label, optional, error, multiline, ...input }: {
  label: string; optional?: boolean; error?: string; multiline?: boolean; name: string; value: string; placeholder: string; onChange: (v: string) => void;
}) {
  const id = useId();
  const { onChange, ...rest } = input;
  const props = {
    ...rest, id, "aria-invalid": !!error, "aria-describedby": error ? `${id}-e` : undefined, "aria-required": !optional,
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
    className: `min-h-[52px] w-full rounded-field bg-paper px-4 py-3 placeholder:text-ink-soft ${error ? "border-[3px]" : "border-[1.5px]"} border-ink`,
  };
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-label font-bold uppercase">
        {label}{optional && <span className="ml-2 text-small font-semibold text-ink-soft">optional</span>}
      </label>
      {multiline ? <textarea rows={1} {...props} className={`${props.className} field-sizing-content resize-none`} /> : <input type="text" autoComplete="off" {...props} />}
      {error && <ErrorText id={`${id}-e`}>{error}</ErrorText>}
    </div>
  );
}

export function Consent({ error, big }: { error?: string; big?: boolean }) {
  const draft = useDraft();
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label className={`flex items-start ${big ? "gap-3 text-lead" : "gap-2.5"}`}>
        <span className="relative grid shrink-0 place-items-center">
          <input type="checkbox" name="consent" checked={draft.consent} onChange={(e) => setDraft({ consent: e.target.checked })} aria-required aria-invalid={!!error} aria-describedby={error ? id : undefined}
            className={`peer appearance-none rounded-check border-ink bg-paper checked:bg-lime ${big ? "size-[26px]" : "size-[22px]"} ${error ? "border-[3px]" : "border-[1.5px]"}`} />
          <Icon name="check" size={18} className="pointer-events-none absolute opacity-0 peer-checked:opacity-100" />
        </span>
        I made this, or I have permission to share it.
      </label>
      {error && <ErrorText id={id}>{error}</ErrorText>}
    </div>
  );
}

type Errors = Partial<Record<"title" | "place" | "consent", string>>;

export function ShareForm() {
  const router = useRouter();
  const draft = useDraft();
  const { simple } = useStore();
  const [errors, setErrors] = useState<Errors>({});
  const form = useRef<HTMLFormElement>(null);
  const when = useId();

  function submit(e: FormEvent) {
    e.preventDefault();
    const found: Errors = {};
    if (!draft.title.trim()) found.title = "Give your memory a title.";
    if (!draft.place.trim()) found.place = "Type the place, or the city if you're not sure.";
    if (!draft.consent) found.consent = "Tick this box to share your memory.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    sendDraft(draft.title.trim());
    router.push("/share/thanks");
  }

  const desk = (
    <div className="rounded-card bg-ink p-6 text-paper">
      <h2 className="font-title text-panel laptop:text-panel-l">At the library desk</h2>
      <p className="mt-2">Bring your photo or tape and we scan it for you.</p>
    </div>
  );

  return (
    <>
      <div className="flex flex-col gap-4 laptop:flex-row laptop:items-end laptop:justify-between laptop:gap-6">
        <div>
          <h1 className="font-title text-hero laptop:text-hero-l">Add your memory</h1>
          <p className="mt-1 font-title text-subtitle font-bold text-ink-soft laptop:mt-2 laptop:text-subtitle-l">to the community archive</p>
        </div>
        {simple
          ? <Button className="laptop:w-78" onClick={() => update({ simple: false })}>Turn simple mode off</Button>
          : <ButtonLink href="/share/simple" className="laptop:w-78">Use simple mode</ButtonLink>}
      </div>
      <div className="mt-6 grid items-start gap-5 laptop:mt-16 laptop:grid-cols-2 laptop:gap-6">
        <div className="flex flex-col gap-5 laptop:gap-6">
          <FilePicker onChosen={simple ? () => router.push("/share/simple") : undefined} />
          <div className="hidden laptop:block">{desk}</div>
        </div>
        {simple ? (
          <div className="flex flex-col gap-6">
            <p className="text-lead">Choose a photo, video or song. Then we ask you three short questions, one at a time.</p>
            <ButtonLink main href="/share/simple">{draft.url ? "Go to the questions" : "Go on without a photo"}</ButtonLink>
          </div>
        ) : (
          <form ref={form} noValidate onSubmit={submit} className="flex flex-col gap-5 laptop:gap-6">
            <Field label="Title" name="title" value={draft.title} placeholder="Give it a short title" error={errors.title} onChange={(title) => { setDraft({ title }); setErrors({ ...errors, title: undefined }); }} />
            <Field label="The story behind it" optional multiline name="story" value={draft.story} placeholder="What happened? Who is in it?" onChange={(story) => setDraft({ story })} />
            <Field label="Where was this?" name="place" value={draft.place} placeholder="Type a place" error={errors.place} onChange={(place) => { setDraft({ place }); setErrors({ ...errors, place: undefined }); }} />
            <div role="group" aria-labelledby={when} className="flex flex-col gap-2">
              <p id={when} className="text-label font-bold uppercase">When was this?<span className="ml-2 text-small font-semibold text-ink-soft">optional</span></p>
              <div className="flex flex-wrap gap-2">
                {decades.map((d) => <Chip key={d} on={draft.decade === d} onClick={() => setDraft({ decade: draft.decade === d ? "" : d })}>{d}</Chip>)}
              </div>
            </div>
            <Consent error={draft.consent ? undefined : errors.consent} />
            <Button main type="submit">Send for review</Button>
            <p className="text-label text-ink-soft">A librarian checks every memory before it shows</p>
          </form>
        )}
        <div className="laptop:hidden">{desk}</div>
      </div>
    </>
  );
}
