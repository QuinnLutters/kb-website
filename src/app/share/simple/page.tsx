import type { Metadata } from "next";
import { SimpleMode } from "@/components/simple";

export const metadata: Metadata = { title: "Add your memory, simple mode" };

export default function Page() {
  return <SimpleMode />;
}
