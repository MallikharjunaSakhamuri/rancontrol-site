import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "onNavy" | "onNavyGhost" | "text";

const styles: Record<Variant, string> = {
  primary:
    "bg-blue text-white hover:bg-blue-dark border border-blue hover:border-blue-dark",
  secondary:
    "bg-white text-navy border border-navy/25 hover:border-navy hover:bg-mist",
  onNavy:
    "bg-white text-navy border border-white hover:bg-[#E6EEFF]",
  onNavyGhost:
    "bg-transparent text-white border border-white/45 hover:border-white hover:bg-white/10",
  text: "text-blue hover:text-blue-dark underline-offset-4 hover:underline px-0! min-h-0!",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  const external = /^https?:/.test(href);
  const cls = `inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] px-5 font-display text-[0.98rem] font-semibold transition-colors ${styles[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={2.25} />}
    </>
  );
  return external ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
