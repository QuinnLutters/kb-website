import type { Metadata } from "next";
import { ShareForm } from "@/components/share";

export const metadata: Metadata = { title: "Add your memory" };

export default function Page() {
  return <ShareForm />;
}
