import Image from "next/image";
import type { ReactNode } from "react";
import type { Item } from "@/data/content";
import { photos, type PhotoId } from "@/data/photos";
import { BackLink } from "./back-link";
import { ItemCard } from "./card";

export function PhotoBlock({ photo }: { photo: PhotoId }) {
  const p = photos[photo];
  return (
    <figure className="flex flex-col gap-2.5">
      <div className="relative aspect-[358/270] w-full overflow-hidden bg-ink laptop:aspect-[648/562]">
        <Image src={p.file} alt={p.alt} fill preload sizes="(min-width: 1024px) 648px, 100vw" className="object-cover" />
      </div>
      <figcaption className="text-small text-ink-soft">
        Photo: <a className="u underline underline-offset-2" href={p.source}>{p.maker}</a>,{" "}
        <a className="u underline underline-offset-2" href={p.licenceUrl}>{p.licence}</a>, cropped. Example content for this prototype.
      </figcaption>
    </figure>
  );
}

export function Detail({ visual, title, titleLang, meta, story, children, relatedTitle, related }: {
  visual: ReactNode; title: string; titleLang?: string; meta: string; story: string; children: ReactNode; relatedTitle: string; related: Item[];
}) {
  return (
    <>
      <BackLink />
      <div className="mt-2 grid gap-6 laptop:mt-8 laptop:grid-cols-2">
        {visual}
        <div className="flex flex-col gap-6 laptop:gap-8">
          <div className="flex flex-col gap-2 laptop:gap-3">
            <h1 lang={titleLang} className="font-title text-detail laptop:text-detail-l">{title}</h1>
            <p className="text-lead text-ink-soft">{meta}</p>
          </div>
          <p className="text-story">{story}</p>
          {children}
        </div>
      </div>
      <section className="mt-14 flex flex-col gap-4 laptop:mt-28 laptop:gap-6">
        <h2 className="font-title text-section font-bold laptop:text-section-l">{relatedTitle}</h2>
        <ul role="list" className="grid gap-4 tablet:grid-cols-2 laptop:gap-6">
          {related.map((r) => <li key={r.id} className="flex min-h-[312px] laptop:min-h-[486px]"><ItemCard item={r} wide className="w-full" /></li>)}
        </ul>
      </section>
    </>
  );
}

export function Facts({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="flex flex-col gap-3">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[minmax(0,2fr)_minmax(0,5fr)] gap-x-6 laptop:grid-cols-[144px_1fr]">
          <dt className="font-bold">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
