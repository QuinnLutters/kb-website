"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { books, interests as all, memories, user, weekEvents, type Interest, type Item } from "@/data/content";
import { useStore } from "@/lib/store";
import { Button, ButtonLink } from "./button";
import { ItemCard } from "./card";

// Four cards: a large one, a tall one and two small ones. On the phone they are a row you can swipe.
function Section({ title, large, tall, small, largeRight, button }: { title: string; large: Item; tall: Item; small: Item[]; largeRight?: boolean; button?: ReactNode }) {
  const card = "w-[min(312px,82vw)] shrink-0 snap-start min-h-[312px] laptop:w-auto laptop:min-w-0";
  return (
    <section aria-label={title} className="flex flex-col gap-4 laptop:grid laptop:min-h-[648px] laptop:grid-cols-4 laptop:grid-rows-[auto_minmax(0,1fr)_minmax(312px,auto)] laptop:gap-6">
      <div className="laptop:col-start-1 laptop:row-start-1">
        <h2 className="font-title text-section font-bold laptop:text-[min(3rem,4.1vw,58px)] laptop:leading-none">{title}</h2>
        {button && <div className="mt-6 hidden laptop:flex">{button}</div>}
      </div>
      <ul role="list" className="no-scrollbar -mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 py-1.5 -my-1.5 laptop:contents">
        <li className={`flex ${card} laptop:col-span-2 laptop:row-span-3 laptop:row-start-1 ${largeRight ? "laptop:col-start-3" : "laptop:col-start-2"}`}><ItemCard item={large} large className="w-full" /></li>
        <li className={`flex ${card} laptop:col-start-1 laptop:row-span-2 laptop:row-start-2`}><ItemCard item={tall} className="w-full" /></li>
        {small.map((s, i) => (
          <li key={s.id} className={`flex ${card} ${largeRight ? "laptop:col-start-2" : "laptop:col-start-4"} ${i === 0 ? "laptop:row-span-2 laptop:row-start-1" : "laptop:row-start-3"}`}><ItemCard item={s} className="w-full" /></li>
        ))}
      </ul>
      {button && <div className="flex flex-col laptop:hidden">{button}</div>}
    </section>
  );
}

export function Feed() {
  const router = useRouter();
  const { interests, personal } = useStore();
  const mine = personal ? interests : [];
  const order: Interest[] = [...mine, ...all.filter((i) => !mine.includes(i))];
  const [lead, ...rest] = order;
  const of = <T extends Item>(list: T[], i: Interest) => list.filter((x) => x.category === i);

  const first = of(memories, lead);
  const archive = rest.map((i) => of(memories, i)[0]);
  const read = rest.map((i) => of(books, i)[0]);
  const week = rest.map((i) => of(weekEvents, i)[0]);

  return (
    <div className="flex flex-col gap-14 laptop:gap-36">
      <div className="flex flex-col gap-3 laptop:grid laptop:grid-cols-4 laptop:items-end laptop:gap-6">
        <h1 className="font-title text-feed laptop:col-span-2 laptop:text-hero-l">Hi {user.name}</h1>
        <p className="text-recipe laptop:text-base">Things to read, do and remember at your library this week.</p>
        <Button className="laptop:w-60" onClick={() => router.push(`/archive/${memories[Math.floor(Math.random() * memories.length)].id}`)}>Surprise me</Button>
      </div>
      <Section title={mine.length ? `Because you picked ${lead}` : "Popular in your library"} tall={of(books, lead)[0]} large={of(weekEvents, lead)[0]} small={first.slice(0, 2)} />
      <Section title="From the archive near you" largeRight large={archive[0]} tall={archive[1]} small={archive.slice(2)} button={<ButtonLink href="/archive" className="laptop:w-60">See the archive</ButtonLink>} />
      <Section title="Something to read" large={read[0]} tall={read[1]} small={read.slice(2)} />
      <Section title="Happening this week" largeRight large={week[0]} tall={week[1]} small={week.slice(2)} />
    </div>
  );
}
