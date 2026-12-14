import type { Metadata } from "next";
import { Restart } from "@/components/restart";

export const metadata: Metadata = { title: "Start again" };

export default function Page() {
  return <Restart />;
}
