import type { Metadata } from "next";
import { Thanks } from "@/components/thanks";

export const metadata: Metadata = { title: "Thank you" };

export default function Page() {
  return <Thanks />;
}
