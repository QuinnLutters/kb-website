import type { Metadata } from "next";
import { AccessibilitySettings } from "@/components/accessibility";
import { BackLink } from "@/components/back-link";

export const metadata: Metadata = { title: "Accessibility" };

export default function Page() {
  return (
    <>
      <BackLink fallback="/profile" />
      <h1 className="mt-2 font-title text-hero laptop:mt-8 laptop:text-hero-l">Accessibility</h1>
      <p className="mt-2 text-story text-ink-soft laptop:mt-3">Choose what makes this site easier for you. It stays set on this device.</p>
      <AccessibilitySettings />
    </>
  );
}
