import type { Metadata } from "next";
import { BackLink } from "@/components/back-link";
import { Shell } from "@/components/shell";
import { photos } from "@/data/photos";

export const metadata: Metadata = { title: "Photo credits" };

export default function Page() {
  const link = "font-semibold underline underline-offset-4";
  return (
    <Shell active={null}>
      <BackLink />
      <h1 className="mt-2 font-title text-hero laptop:mt-8 laptop:text-hero-l">Photo credits</h1>
      <p className="mt-3 max-w-[648px] text-story">The photos are real and openly licensed. They are cropped to fit the cards. The people, stories, events and books on this site are made up.</p>
      <ul role="list" className="mt-8 flex flex-col gap-4 laptop:mt-16 laptop:grid laptop:grid-cols-2 laptop:gap-6">
        {Object.values(photos).map((p) => (
          <li key={p.file} className="rounded-button bg-block p-5">
            <p className="font-semibold">{p.shows}</p>
            <p className="mt-1"><a className={link} href={p.source}>{p.maker}</a>, <a className={link} href={p.licenceUrl}>{p.licence}</a></p>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
