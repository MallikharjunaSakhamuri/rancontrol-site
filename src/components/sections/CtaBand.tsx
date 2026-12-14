import { ButtonLink } from "@/components/ui/Button";
import { contactHref, cta, type EnquiryKey } from "@/config/site";

/** Closing call to action used on inner pages. */
export function CtaBand({
  title,
  text,
  primary = cta.contactUs,
  secondaryLabel = cta.contact.label,
  secondaryEnquiry,
}: {
  title: string;
  text: string;
  primary?: { label: string; href: string };
  secondaryLabel?: string;
  secondaryEnquiry?: EnquiryKey;
}) {
  return (
    <section aria-labelledby="cta-title" className="bg-navy on-navy">
      <div className="wrap grid gap-8 py-20 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h2 id="cta-title" className="h2 text-white">{title}</h2>
          <p className="lead mt-5 max-w-[48rem] text-onnavy">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <ButtonLink href={primary.href} variant="onNavy">{primary.label}</ButtonLink>
          <ButtonLink href={contactHref(secondaryEnquiry)} variant="onNavyGhost">{secondaryLabel}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
