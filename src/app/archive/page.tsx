import type { Metadata } from "next";
import Link from "next/link";
import { Archive } from "@/components/archive";

export const metadata: Metadata = { title: "Community archive" };

export default function Page() {
  return (
    <>
      <h1 className="font-title text-hero laptop:text-hero-l">Community archive</h1>
      <Archive />
      <p className="mt-10 text-label text-ink-soft laptop:mt-16">
        Example content for a prototype. <Link href="/credits" className="font-semibold text-ink underline underline-offset-4">Photo credits</Link>
      </p>
    </>
  );
}
