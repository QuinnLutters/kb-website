import type { Metadata } from "next";
import { Onboarding } from "@/components/onboarding";

export const metadata: Metadata = { title: "What are you into?" };

export default function Page() {
  return <Onboarding />;
}
