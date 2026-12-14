import type { ReactNode } from "react";

/** Header band for inner pages: plain, typographic, separated by a single rule. */
export function PageHero({ title, intro, children }: { title: ReactNode; intro: ReactNode; children?: ReactNode }) {
  return (
    <section aria-labelledby="page-title" className="border-b border-line bg-white">
      <div className="wrap grid gap-10 pb-16 pt-16 sm:pb-20 sm:pt-24 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h1 id="page-title" className="h1">{title}</h1>
          <div className="lead mt-6 max-w-[62ch] text-body">{intro}</div>
        </div>
        {children && <div className="lg:col-span-4 lg:self-end">{children}</div>}
      </div>
    </section>
  );
}
