import Link from "next/link";
import { ArrowRight, Building2, Check, Mail, RadioTower, Server } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { engagementTopics, evaluationFocus, partnerGroups, pathway } from "@/content/engagement";
import { contactHref, enquiryTypes, site } from "@/config/site";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata({
  title: "Partnerships",
  description:
    "Collaboration opportunities with RANControl for network operators, RAN and RIC technology providers, system integrators and private network providers.",
  path: "/partnerships/",
});

const groupIcons = [RadioTower, Server, Building2];

const firstMessage = [
  "Your organisation and its role in the Open RAN ecosystem",
  "The network, services or applications you need to protect",
  "Your RIC, RAN or test environment, where relevant",
  "What you would like to explore or evaluate",
];

export default function PartnershipsPage() {
  const email = site.contact.email;
  const mailto = `mailto:${email}?subject=${encodeURIComponent("RANControl partnership enquiry")}`;

  return (
    <>
      {/* Hero: the offer and the topics, side by side */}
      <section aria-labelledby="page-title" className="border-b border-line bg-white">
        <div className="wrap grid gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-6">
            <p className="label mb-4">Partnerships</p>
            <h1 id="page-title" className="h1">{site.messaging.partnership}</h1>
            <p className="lead mt-5 max-w-[58ch] text-body">
              RANControl is progressing from research towards industry validation. We are looking for partners to evaluate and
              validate it in practice.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={contactHref("partnership")} arrow>Discuss a Partnership</ButtonLink>
              <a
                href={mailto}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border border-navy/25 bg-white px-5 font-display text-[0.98rem] font-semibold text-navy transition-colors hover:border-navy hover:bg-mist"
              >
                <Mail aria-hidden="true" className="h-4 w-4" /> Email the team
              </a>
            </div>
          </div>

          <aside aria-labelledby="topics-title" className="rounded-[10px] border border-line bg-mist p-6 sm:p-8 lg:col-span-6">
            <h2 id="topics-title" className="font-display text-[1.05rem] font-semibold text-ink">We would like to hear from you about</h2>
            <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {engagementTopics.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[0.95rem] text-body">
                  <Check aria-hidden="true" className="mt-[3px] h-4 w-4 shrink-0 text-blue" strokeWidth={2.4} />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-5 text-[0.88rem] leading-relaxed text-muted">
              A two-year research and commercialisation project (2026 to 2028), supported by Research Ireland through ARC Hub for
              ICT. Current stage: experimental validation in a proof-of-concept closed-loop environment.
            </p>
          </aside>
        </div>
      </section>

      {/* Who we work with */}
      <section aria-labelledby="who-title" className="section bg-white">
        <div className="wrap">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-14">
            <h2 id="who-title" className="h2 lg:col-span-6">Who we work with</h2>
            <p className="text-body lg:col-span-6">Three groups of partners, each with its own starting point. Choose the one closest to you and the enquiry form opens with the right topic selected.</p>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[10px] border border-line bg-line md:grid-cols-3">
            {partnerGroups.map((p, i) => {
              const Icon = groupIcons[i];
              const label = enquiryTypes.find((e) => e.key === p.enquiry)?.label;
              return (
                <article key={p.name} className="flex flex-col bg-white p-6 sm:p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-sky text-navy">
                    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-5 font-display text-[1.15rem] font-semibold leading-snug text-ink">{p.name}</h3>
                  <p className="mt-2 text-body">{p.text}</p>
                  <p className="mt-6 text-[0.8rem] font-semibold text-muted">Typical starting points</p>
                  <ul className="mt-2 flex-1 space-y-1.5">
                    {p.areas.map((a) => (
                      <li key={a} className="flex items-start gap-2 text-[0.93rem] text-ink">
                        <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                        {a}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={contactHref(p.enquiry)}
                    className="mt-7 inline-flex items-center gap-1.5 border-t border-line pt-4 text-[0.95rem] font-semibold text-blue hover:underline"
                  >
                    {label}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How engagement works */}
      <section aria-labelledby="path-title" className="section bg-mist">
        <div className="wrap">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-14">
            <h2 id="path-title" className="h2 lg:col-span-6">How engagement works</h2>
            <p className="text-body lg:col-span-6">Engagement moves one step at a time, from understanding your requirements to joint validation.</p>
          </div>

          <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {/* connecting track */}
            <span aria-hidden="true" className="absolute left-[19px] top-5 bottom-5 w-px bg-ice md:left-5 md:right-[calc(33.333%-1.25rem)] md:top-5 md:bottom-auto md:h-px md:w-auto" />
            {pathway.map((s, i) => (
              <li key={s.name} className="relative grid grid-cols-[2.5rem_1fr] gap-x-5 md:block">
                <span
                  aria-hidden="true"
                  className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full font-display text-[1rem] font-bold ${
                    i === 0 ? "bg-navy text-white" : "border border-ice bg-white text-navy"
                  }`}
                >
                  {i + 1}
                </span>
                <div className="md:mt-6">
                  <h3 className="font-display text-[1.35rem] font-semibold text-ink">
                    <span className="sr-only">Step {i + 1}: </span>{s.name}
                  </h3>
                  <p className="mt-1.5 text-body">{s.text}</p>
                  <div className="mt-5 rounded-[8px] border border-line bg-white p-5">
                    <p className="text-[0.8rem] font-semibold text-muted">What it involves</p>
                    <ul className="mt-2 space-y-1.5">
                      {s.involves.map((x) => (
                        <li key={x} className="flex items-start gap-2 text-[0.93rem] text-ink">
                          <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                          {x}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 border-t border-line pt-3 text-[0.8rem] font-semibold text-muted">Outcome</p>
                    <p className="mt-1 text-[0.93rem] text-ink">{s.outcome}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What evaluation looks at */}
      <section aria-labelledby="eval-title" className="section bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 id="eval-title" className="h2">What we evaluate together</h2>
            <p className="mt-4 text-body">
              Evaluation looks at what an operator should be able to see in practice: the service operating envelope as a whole,
              not one network metric in isolation.
            </p>
            <p className="mt-4 text-[0.9rem] text-muted">These are evaluation criteria, not published results.</p>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-[10px] border border-line bg-line sm:grid-cols-2 lg:col-span-7">
            {evaluationFocus.map((e) => (
              <div key={e.title} className="bg-white p-6">
                <dt className="font-display font-semibold text-ink">{e.title}</dt>
                <dd className="mt-1.5 text-[0.95rem] text-body">{e.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Start the conversation */}
      <section aria-labelledby="cta-title" className="bg-navy on-navy">
        <div className="wrap grid gap-10 py-14 sm:py-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <h2 id="cta-title" className="h2 text-white">Let&rsquo;s discuss a partnership.</h2>
            <p className="lead mt-4 max-w-[46ch] text-onnavy">
              Tell us about your network, platform or application, and what you would like to explore.
            </p>
            <div className="mt-8">
              <ButtonLink href={contactHref("partnership")} variant="onNavy" arrow>Discuss a Partnership</ButtonLink>
            </div>
          </div>
          <div className="rounded-[10px] border border-white/15 bg-navy-2 p-6 sm:p-8 lg:col-span-6">
            <h3 className="font-display text-[1.05rem] font-semibold text-white">Helpful to include in a first message</h3>
            <ul className="mt-4 space-y-2.5">
              {firstMessage.map((m) => (
                <li key={m} className="flex items-start gap-2.5 text-[0.95rem] text-onnavy">
                  <Check aria-hidden="true" className="mt-[3px] h-4 w-4 shrink-0 text-cyan" strokeWidth={2.4} />
                  {m}
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-white/15 pt-5 text-[0.93rem]">
              <p className="font-semibold text-white">{site.contact.name}</p>
              <p className="text-onnavy">{site.contact.position}, {site.contact.institution}</p>
              <a href={mailto} className="mt-1 inline-block font-medium text-white underline underline-offset-4 hover:text-[#CFE0FF]">{email}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
