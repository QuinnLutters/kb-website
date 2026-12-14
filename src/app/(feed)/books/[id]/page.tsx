import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarkButton } from "@/components/actions";
import { Cover } from "@/components/cover";
import { Detail, Facts } from "@/components/detail";
import { Why } from "@/components/why";
import { books, memories, weekEvents } from "@/data/content";

type Props = PageProps<"/books/[id]">;
const find = async (p: Props["params"]) => {
  const { id } = await p;
  return books.find((b) => b.id === id);
};

export const generateStaticParams = () => books.map(({ id }) => ({ id }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => ({ title: (await find(params))?.title });

export default async function Page({ params }: Props) {
  const b = await find(params);
  if (!b) notFound();
  const same = <T extends { category: string }>(list: T[]) => list.find((x) => x.category === b.category)!;
  return (
    <Detail
      visual={
        <figure className="flex flex-col gap-2.5">
          <div className="relative aspect-[358/270] bg-ink laptop:aspect-[648/562]"><Cover book={b} className="absolute inset-0 m-auto h-[81%]" /></div>
          <figcaption className="text-small text-ink-soft">Example book, made up for this prototype.</figcaption>
        </figure>
      }
      title={b.title} titleLang={b.language === "Dutch" ? "nl" : undefined} meta={`${b.author} · ${b.genre} · ${b.language} · ${b.pages} pages`} story={b.story}
      relatedTitle="Goes well with this" related={[same(weekEvents), same(memories)]}>
      <div className="rounded-card bg-ink p-6 text-paper">
        <p className="font-title text-message font-bold">{b.onShelf ? "On the shelf at your branch" : "On loan at your branch"}</p>
        <p className="mt-1.5">{b.onShelf ? "You can pick it up today." : "We can keep it for you when it is back."}</p>
      </div>
      <Facts rows={[["Central library", `Your branch. ${b.shelf}`], ["Woensel", b.second]]} />
      <div className="grid gap-3 laptop:grid-cols-2 laptop:gap-6">
        <MarkButton id={`book:${b.id}`} off="Keep it for me" on="Kept for you" />
        <Why item={b} />
      </div>
    </Detail>
  );
}
