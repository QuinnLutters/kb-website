"use client";

import Image from "next/image";
import Link from "next/link";
import { events, href, profileMemories, user } from "@/data/content";
import { photos } from "@/data/photos";
import { sentFiles, update, useStore } from "@/lib/store";
import { BringAFriend, MarkButton, NextDate } from "./actions";
import { ButtonLink } from "./button";
import { CardFrame, ItemCard } from "./card";
import { Facts } from "./detail";
import { Icon } from "./icon";
import { Switch } from "./switch";

const h2 = "font-title text-section font-bold laptop:text-section-l";

export function Profile() {
  const { interests, personal, shared } = useStore();
  const meetup = events.find((e) => e.meetup)!;
  const card = "w-[min(288px,78vw)] shrink-0 snap-start min-h-[312px] laptop:w-auto laptop:min-h-[424px]";

  return (
    <div className="flex flex-col gap-14 laptop:gap-24">
      <div className="flex flex-col gap-3 laptop:flex-row laptop:items-start laptop:justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="font-title text-hero laptop:text-hero-l">{user.name}</h1>
          <p className="text-lead text-ink-soft">{user.age} · Member of your library</p>
          <h2 className="mt-4 text-lead font-bold laptop:mt-7">Your interests</h2>
          {interests.length ? (
            <ul role="list" className="mt-1 flex flex-wrap gap-2">
              {interests.map((i) => <li key={i} className="flex min-h-11 items-center gap-1.5 rounded-pill border border-ink bg-lime px-4 text-chip font-medium"><Icon name="check" size={18} />{i}</li>)}
            </ul>
          ) : <p>You haven&apos;t picked any yet.</p>}
          <ButtonLink href="/welcome" className="mt-1 laptop:w-78">Change interests</ButtonLink>
          <div className="mt-1 flex items-center justify-between gap-5 laptop:justify-start">
            <span aria-hidden className="font-semibold">Personal suggestions</span>
            <Switch label="Personal suggestions" on={personal} onChange={(on) => update({ personal: on })} />
          </div>
        </div>
        <ButtonLink href="/profile/accessibility" className="laptop:w-78">Accessibility</ButtonLink>
      </div>

      <section className="flex flex-col gap-4 laptop:gap-6">
        <h2 className={h2}>Your memories</h2>
        <div className="flex flex-col gap-1 rounded-button bg-block p-5 laptop:flex-row laptop:items-center laptop:gap-6 laptop:px-6">
          <p className="font-title text-message font-bold">Saved 12 times this week</p>
          <p>People from Eindhoven and Waalre added your photo to their collection.</p>
        </div>
        <ul role="list" className="no-scrollbar -mx-4 -my-1.5 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 py-1.5 laptop:m-0 laptop:grid laptop:grid-cols-3 laptop:gap-6 laptop:overflow-visible laptop:p-0">
          {shared.map((s) => {
            const file = sentFiles.get(s.id);
            return (
              <li key={s.id} className={`flex ${card}`}>
                <CardFrame look="memory" type={s.type} detail="In review" title={s.title} meta={[s.place, s.decade].filter(Boolean).join(" · ")} note="Waiting for review" className="w-full"
                  thumb={file?.media === "image"
                    ? <Image src={file.url} alt="" fill unoptimized className="object-cover" />
                    : <span className="grid size-full place-items-center bg-ink-soft p-3 text-center text-small">{s.hadFile ? "Your file stays on your own device" : "Story without a photo"}</span>} />
              </li>
            );
          })}
          {profileMemories.map((m) => (
            <li key={m.title} className={`flex ${card}`}>
              <CardFrame look="memory" type={m.type} detail={m.status} title={m.title} meta={m.meta} note={m.note} link={m.href} className="w-full"
                thumb={<Image src={photos[m.photo].file} alt="" fill sizes="(min-width: 1024px) 400px, 300px" className="object-cover" />} />
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4 laptop:gap-6">
        <h2 className={h2}>Because you shared a memory</h2>
        <div className="grid gap-6 laptop:grid-cols-2">
          <div className="flex min-h-[312px] laptop:min-h-[486px]"><ItemCard item={meetup} wide className="w-full" /></div>
          <div className="hidden flex-col gap-8 laptop:flex">
            <p className="text-story">{meetup.text}</p>
            <Facts rows={[["Date", <NextDate key="d" weekday={meetup.weekday} />], ["Time", meetup.time], ["Place", meetup.place], ["Places left", meetup.placesLeft]]} />
            <div className="grid grid-cols-2 gap-6">
              <MarkButton id={`event:${meetup.id}`} off="I'm going" on="You're going" className="self-start" />
              <BringAFriend path={href(meetup)} />
            </div>
          </div>
        </div>
      </section>
      <p className="text-label text-ink-soft">
        Example content for a prototype. <Link href="/credits" className="font-semibold text-ink underline underline-offset-4">Photo credits</Link>
      </p>
    </div>
  );
}
