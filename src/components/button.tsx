import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex min-h-[54px] items-center justify-center rounded-button border-[1.5px] border-ink px-6 py-2 text-center font-title text-button font-bold transition-colors hover:bg-ink hover:text-paper";
const look = (main?: boolean) => `${base} ${main ? "bg-lime text-ink" : "bg-paper text-ink"}`;

export function Button({ main, className = "", type = "button", ...rest }: ComponentProps<"button"> & { main?: boolean }) {
  return <button type={type} className={`${look(main)} ${className}`} {...rest} />;
}

export function ButtonLink({ main, className = "", children, ...rest }: ComponentProps<typeof Link> & { main?: boolean }) {
  return (
    <Link className={`${look(main)} ${className}`} {...rest}>
      <span className="u">{children}</span>
    </Link>
  );
}
