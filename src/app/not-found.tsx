import { ButtonLink } from "@/components/button";
import { Shell } from "@/components/shell";

export default function NotFound() {
  return (
    <Shell active={null}>
      <h1 className="font-title text-hero laptop:text-hero-l">Page not found</h1>
      <p className="mt-3 text-story">This page isn&apos;t here, or it has moved.</p>
      <ButtonLink main href="/" className="mt-8">Go to the feed</ButtonLink>
    </Shell>
  );
}
