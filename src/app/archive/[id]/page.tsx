import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarkButton, SavedCount } from "@/components/actions";
import { Detail, PhotoBlock } from "@/components/detail";
import { Why } from "@/components/why";
import { books, era, memories, weekEvents } from "@/data/content";

type Props = PageProps<"/archive/[id]">;
const find = async (p: Props["params"]) => {
  const { id } = await p;
  return memories.find((m) => m.id === id);
};

export const generateStaticParams = () => memories.map(({ id }) => ({ id }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => ({ title: (await find(params))?.title });

export default async function Page({ params }: Props) {
  const m = await find(params);
  if (!m) notFound();
  return (
    <Detail visual={<PhotoBlock photo={m.photo} />} title={m.title} meta={`Shared by ${m.sharedBy} · ${m.place} · ${era(m)}`} story={m.story}
      relatedTitle="Goes well with this" related={[...weekEvents, ...books].filter((x) => x.category === m.category)}>
      <div className="grid gap-3 laptop:grid-cols-2 laptop:gap-6">
        <MarkButton id={`memory:${m.id}`} off="Save" on="Saved" />
        <Why item={m} />
      </div>
      <SavedCount id={`memory:${m.id}`} count={m.saves} />
    </Detail>
  );
}
