import Link from "next/link";
import type { ReactNode } from "react";
import { user } from "@/data/content";
import { Icon, type IconName } from "./icon";

const tabs = [
  { id: "feed", href: "/", label: "Feed", short: "Feed" },
  { id: "archive", href: "/archive", label: "Archive", short: "Archive" },
  { id: "share", href: "/share", label: "Share a memory", short: "Share" },
  { id: "profile", href: "/profile", label: "Profile", short: "Profile" },
] as const;
export type Tab = (typeof tabs)[number]["id"];

function Foot({ d, className }: { d: string; className: string }) {
  return <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="currentColor" className={`absolute z-10 text-paper ${className}`}><path d={d} /></svg>;
}

// The black frame with the menu, and the white sheet the page sits on.
export function Shell({ active, children }: { active: Tab | null; children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-ink">
      <a href="#content" className="sr-only z-50 bg-lime p-3 font-bold focus:not-sr-only focus:absolute">Skip to the content</a>
      <header className="on-dark text-paper">
        <div className="mx-auto flex min-h-14 w-full max-w-[1440px] items-center px-4 laptop:min-h-16 laptop:items-end laptop:px-[60px]">
          <div className="flex-1 laptop:w-[25.45%] laptop:flex-none laptop:self-center laptop:pt-2">
            <Link href="/" className="u whitespace-nowrap font-title text-message font-bold">My Library</Link>
          </div>
          <nav aria-label="Main" className="hidden gap-1 laptop:flex">
            {tabs.map((t) => {
              const on = t.id === active;
              return (
                <Link key={t.id} href={t.href} aria-current={on ? "page" : undefined}
                  className={`relative flex min-h-11 min-w-38 items-center whitespace-nowrap rounded-t-tab px-[18px] font-title text-tab ${on ? "bg-paper font-bold text-ink" : "bg-ink-soft text-paper transition-colors hover:bg-ink hover:text-lime"}`}>
                  {on && <Foot d="M12 0V12H0C6.6 12 12 6.6 12 0Z" className="bottom-0 -left-3" />}
                  <span className="u">{t.label}</span>
                  {on && <Foot d="M0 0V12H12C5.4 12 0 6.6 0 0Z" className="bottom-0 -right-3" />}
                </Link>
              );
            })}
          </nav>
          <Link href="/profile" aria-label={`Profile of ${user.name}`} className="grid size-9 place-items-center self-center rounded-pill bg-paper text-small font-semibold text-ink laptop:ml-auto">
            <span aria-hidden>{user.name[0]}</span>
          </Link>
        </div>
      </header>
      <main id="content" tabIndex={-1} className="flex-1 rounded-t-tab bg-paper pb-[120px] pt-7 outline-none laptop:mx-6 laptop:pt-14">
        <div className="mx-auto w-full max-w-[1392px] px-4 laptop:px-9">{children}</div>
      </main>
      <nav aria-label="Main" className="on-dark fixed inset-x-0 bottom-0 z-20 flex min-h-[72px] items-start justify-center gap-1 bg-ink pb-[max(16px,env(safe-area-inset-bottom))] text-paper laptop:hidden print:hidden">
        {tabs.map((t) => {
          const on = t.id === active;
          return (
            <Link key={t.id} href={t.href} aria-current={on ? "page" : undefined}
              className={`relative flex min-h-14 w-[82px] flex-col items-center justify-center gap-[3px] rounded-b-tab py-1 text-small ${on ? "bg-paper font-bold text-ink" : "bg-ink-soft"}`}>
              {on && <Foot d="M0 0H12V12C12 5.4 6.6 0 0 0Z" className="-left-3 top-0" />}
              <Icon name={`tab-${t.id}` as IconName} size={22} />
              <span className="u">{t.short}</span>
              {on && <Foot d="M0 0H12C5.4 0 0 5.4 0 12V0Z" className="-right-3 top-0" />}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
