import type { ReactNode } from "react";

/** Header band for inner pages: plain, typographic, separated by a single rule. */
export function PageHero({ label, title, intro, children }: { label?: string; title: ReactNode; intro: ReactNode; children?: ReactNode }) {
  return (
    <section aria-labelledby="page-title" className="border-b border-line bg-white">
      <div className="wrap grid gap-8 py-12 sm:py-16 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {label && <p className="label mb-4">{label}</p>}
          <h1 id="page-title" className="h1">{title}</h1>
          <div className="lead mt-5 max-w-[62ch] text-body">{intro}</div>
        </div>
        {children && <div className="lg:col-span-4 lg:self-end">{children}</div>}
      </div>
    </section>
  );
}
