import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";
import { partnerAreas, partnerTypes } from "@/content/engagement";
import { contactHref, cta, enquiryTypes, site } from "@/config/site";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata({
  title: "Partnerships",
  description:
    "Work with RANControl: collaboration opportunities for network operators, RIC platform providers, RAN equipment vendors, system integrators and industrial technology providers.",
  path: "/partnerships/",
});


export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        title={site.messaging.partnership}
        intro="RANControl is moving from research towards industry validation. We are looking for organisations that build, operate and integrate wireless networks to help shape, evaluate and validate it."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={cta.partnership.href} arrow>{cta.partnership.label}</ButtonLink>
        </div>
      </PageHero>

      <Section labelledBy="who-title">
        <SectionHeading id="who-title" title="The value of collaboration for each partner." />
        <ul className="mt-12 divide-y divide-line border-y border-line">
          {partnerTypes.map((p) => {
            const label = enquiryTypes.find((e) => e.key === p.enquiry)?.label;
            return (
              <li key={p.name} className="grid gap-4 py-8 md:grid-cols-12 md:items-center md:gap-8">
                <h3 className="h3 md:col-span-4">{p.name}</h3>
                <p className="text-body md:col-span-5">{p.value}</p>
                <div className="md:col-span-3 md:text-right">
                  <ButtonLink href={contactHref(p.enquiry)} variant="text" arrow>{label}</ButtonLink>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="mist" labelledBy="areas-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="areas-title" title="Potential collaboration areas." intro="Engagement can start small, with a conversation about requirements, and develop towards joint evaluation." />
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7">
            {partnerAreas.map((a) => (
              <li key={a} className="border-t border-line py-4 text-[1.05rem] text-ink">{a}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="start-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading id="start-title" title="Start a technical or commercial discussion." />
            <p className="mt-5 text-body">Use the enquiry form to tell us about your organisation and what you would like to explore, or email the team directly. Enquiries are read by the RANControl team at {site.institution.name}.</p>
          </div>
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-[10px] border border-line p-6">
              <p className="font-display font-semibold text-ink">{site.contact.name}</p>
              <p className="text-muted">{site.contact.position}, {site.contact.institution}</p>
              <a className="mt-3 inline-block break-all font-medium text-blue underline-offset-2 hover:underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={cta.partnership.href} arrow>{cta.partnership.label}</ButtonLink>
              <ButtonLink href={contactHref("integration")} variant="secondary">Technology integration</ButtonLink>
            </div>
            <p className="text-[0.95rem] text-muted">Not sure where RANControl fits? Read about the <Link href="/technology/" className="text-blue underline underline-offset-2">technology</Link> and the <Link href="/use-cases/" className="text-blue underline underline-offset-2">use cases</Link>.</p>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Building more intelligent wireless networks, together."
        text="Whether you operate networks, build RAN or RIC platforms, or integrate wireless solutions for industry, we would like to hear about your requirements."
        primary={cta.partnership}
        secondaryLabel="Request a demonstration"
        secondaryEnquiry="demo"
      />
    </>
  );
}
