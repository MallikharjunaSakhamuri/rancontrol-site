import { ButtonLink } from "@/components/ui/Button";

/** Closing call to action for inner pages: one primary action, optionally a second. */
export function CtaBand({
  title,
  text,
  primary,
  secondary,
}: {
  title: string;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section aria-labelledby="cta-title" className="bg-navy on-navy">
      <div className="wrap grid gap-8 py-12 sm:py-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <h2 id="cta-title" className="h2 text-white">{title}</h2>
          <p className="lead mt-3 max-w-[48rem] text-onnavy">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <ButtonLink href={primary.href} variant="onNavy" arrow>{primary.label}</ButtonLink>
          {secondary && <ButtonLink href={secondary.href} variant="onNavyGhost">{secondary.label}</ButtonLink>}
        </div>
      </div>
    </section>
  );
}
