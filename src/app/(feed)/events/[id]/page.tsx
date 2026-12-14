import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BringAFriend, MarkButton, NextDate } from "@/components/actions";
import { Detail, Facts, PhotoBlock } from "@/components/detail";
import { events, href, memories } from "@/data/content";

type Props = PageProps<"/events/[id]">;
const find = async (p: Props["params"]) => {
  const { id } = await p;
  return events.find((e) => e.id === id);
};

export const generateStaticParams = () => events.map(({ id }) => ({ id }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => ({ title: (await find(params))?.title });

export default async function Page({ params }: Props) {
  const e = await find(params);
  if (!e) notFound();
  return (
    <Detail visual={<PhotoBlock photo={e.photo} />} title={e.title} meta={e.subtitle} story={e.text}
      relatedTitle="From the archive" related={memories.filter((m) => m.category === e.category && m.photo !== e.photo).slice(0, 2)}>
      <Facts rows={[["Date", <NextDate key="d" weekday={e.weekday} />], ["Time", e.time], ["Place", e.place], [/^\d/.test(e.placesLeft) ? "Places left" : "Sign-up", e.placesLeft]]} />
      <div className="grid gap-3 laptop:grid-cols-2 laptop:gap-6">
        <MarkButton id={`event:${e.id}`} off="I'm going" on="You're going" className="self-start" />
        {e.meetup && <BringAFriend path={href(e)} />}
      </div>
      <p className="text-ink-soft">{e.interested} people are interested</p>
    </Detail>
  );
}
