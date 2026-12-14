"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { era, href, type Item } from "@/data/content";
import { photos } from "@/data/photos";
import { dayName } from "@/lib/dates";
import { useStore } from "@/lib/store";
import { Cover } from "./cover";
import { Icon } from "./icon";

const looks = {
  memory: { card: "border-ink bg-ink text-paper", line: "border-paper", reason: "text-lime" },
  book: { card: "border-ink bg-paper text-ink", line: "border-ink", reason: "" },
  event: { card: "border-ink bg-lime text-ink", line: "border-ink", reason: "" },
};

export type FrameProps = {
  look: keyof typeof looks; type: string; detail?: string; title: string; titleLang?: string; meta: string; note: string;
  thumb: ReactNode; large?: boolean; className?: string; link?: string;
};

export function CardFrame({ look, type, detail, title, titleLang, meta, note, thumb, large, className = "", link }: FrameProps) {
  const l = looks[look];
  const inside = (
    <>
      <span className={`flex min-h-[34.5px] items-center justify-between gap-3 border-b-[1.5px] px-4 ${l.line}`}>
        <span className="font-title text-card-type font-bold">{type}</span>
        {detail && <span className="text-small">{detail}</span>}
      </span>
      <span className="flex flex-1 flex-col gap-3.5 p-4">
        <span className="relative flex min-h-24 flex-1 items-center justify-center overflow-hidden bg-ink">{thumb}</span>
        <span className="flex flex-col gap-2.5">
          <span className="flex flex-col gap-1">
            <span lang={titleLang} className={`u text-base font-semibold underline-offset-4 group-hover:underline ${large ? "laptop:text-card-large" : ""}`}>{title}</span>
            <span className={`text-small ${large ? "laptop:text-base" : ""}`}>{meta}</span>
          </span>
          <span className={`flex items-start gap-1.5 text-small font-medium ${l.reason} ${large ? "laptop:text-base" : ""}`}>
            <Icon name="info" size={16} className={large ? "laptop:mt-1" : ""} />
            {note}
          </span>
        </span>
      </span>
    </>
  );
  const cls = `group flex flex-col rounded-card border-[1.5px] ${l.card} ${className}`;
  return link ? <Link href={link} className={cls}>{inside}</Link> : <div className={cls}>{inside}</div>;
}

export function useReason(item: Item) {
  const { interests, personal } = useStore();
  if (item.kind === "event" && item.meetup) return item.reason;
  return personal && interests.includes(item.category) ? `Because you picked ${item.category}` : item.reason;
}

const SIZES = { small: "(min-width: 1024px) 280px, 360px", large: "(min-width: 1024px) 620px, 360px" };

export function ItemCard({ item, large, wide, className }: { item: Item; large?: boolean; wide?: boolean; className?: string }) {
  const note = useReason(item);
  const photo = item.kind === "book" ? null : photos[item.photo];
  const sizes = large || wide ? SIZES.large : SIZES.small;
  return (
    <CardFrame
      look={item.kind} large={large} className={className} link={href(item)} title={item.title} note={note}
      titleLang={item.kind === "book" && item.language === "Dutch" ? "nl" : undefined}
      type={item.kind === "memory" ? item.type : item.kind === "book" ? "Book" : "Event"}
      detail={item.kind === "memory" ? era(item) : item.kind === "book" ? item.genre : item.meetup ? "Free" : undefined}
      meta={item.kind === "memory" ? `Shared by ${item.sharedBy}` : item.kind === "book" ? `${item.author} · ${item.onShelf ? "on the shelf at your branch" : "on loan at your branch"}` : `${dayName(item.weekday)} · ${item.time.slice(0, 5)}`}
      thumb={item.kind === "book"
        ? <Cover book={item} className="absolute inset-0 m-auto h-[87%] max-w-[80%]" />
        : photo && <Image src={photo.file} alt="" fill sizes={sizes} className="object-cover" />}
    />
  );
}
