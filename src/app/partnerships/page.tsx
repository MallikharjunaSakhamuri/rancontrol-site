import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { partnerGroups, pathway } from "@/content/engagement";
import { contactHref, enquiryTypes, site } from "@/config/site";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata({
  title: "Partnerships",
  description:
    "Collaboration opportunities with RANControl for network operators, RAN and RIC technology providers, system integrators and private network providers.",
  path: "/partnerships/",
});

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        label="Partnerships"
        title={site.messaging.partnership}
        intro="RANControl is progressing from research towards industry validation. We are looking for partners to evaluate and validate it in practice."
      />

      <section aria-labelledby="who-title" className="section bg-white">
        <div className="wrap">
          <h2 id="who-title" className="h2">Who we work with</h2>
          <div className="mt-10 grid gap-10 border-t border-line pt-8 md:grid-cols-3">
            {partnerGroups.map((p) => (
              <div key={p.name} className="flex flex-col">
                <h3 className="font-display text-lg font-semibold text-ink">{p.name}</h3>
                <p className="mt-2 flex-1 text-body">{p.text}</p>
                <Link href={contactHref(p.enquiry)} className="mt-4 inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-blue hover:underline">
                  {enquiryTypes.find((e) => e.key === p.enquiry)?.label}<ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="path-title" className="section bg-mist">
        <div className="wrap">
          <h2 id="path-title" className="h2">How engagement works</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {pathway.map((s, i) => (
              <li key={s.name} className="relative rounded-[8px] border border-line bg-white p-6">
                <p className="font-mono text-[0.85rem] text-muted">0{i + 1}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">{s.name}</h3>
                <p className="mt-1.5 text-body">{s.text}</p>
                {i < pathway.length - 1 && (
                  <span aria-hidden="true" className="absolute -right-[13px] top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-mist text-blue md:flex">
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.25} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Let's discuss a partnership."
        text="Tell us about your network, platform or application, and what you would like to explore."
        primary={{ label: "Discuss a Partnership", href: contactHref("partnership") }}
      />
    </>
  );
}
