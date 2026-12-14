import { Mail } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { asset, cta, site } from "@/config/site";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata({
  title: "About",
  description: site.institution.statement,
  path: "/about/",
});

const journey = [
  { name: "Research", text: "Investigating intelligent RAN control for latency-critical services and developing the decision framework." },
  { name: "Proof of concept", text: "A proof-of-concept closed-loop environment has been established for experimental evaluation." },
  { name: "Industry validation", text: "Validating requirements, integration and use cases with industry partners in representative environments." },
  { name: "Commercialisation", text: "Developing a route to market with commercial and technology partners." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="Translating adaptive network intelligence into practical solutions." intro={site.institution.statement} />

      <Section labelledBy="why-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5"><SectionHeading id="why-title" title="Why RANControl exists." /></div>
          <div className="space-y-4 text-body lg:col-span-7">
            <p className="lead text-ink">Wireless networks are being asked to carry applications that cannot tolerate late data, on infrastructure shared with everything else.</p>
            <p>Meeting a service target under ideal conditions is relatively straightforward. Maintaining it as load, interference, mobility and radio conditions change is significantly harder. Operators need automation that can protect service-level performance without excessive resource reservation, rigid rules or continuous manual optimisation.</p>
            <p>Open RAN creates the opportunity to address this in software: applications in the RAN Intelligent Controller can observe the network and act on it in near real time.</p>
          </div>
        </div>
      </Section>

      <Section tone="mist" labelledBy="vision-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5"><SectionHeading id="vision-title" title="Our vision." /></div>
          <div className="space-y-4 text-body lg:col-span-7">
            <p className="lead text-ink">Wireless networks that anticipate service degradation and adapt their resources intelligently, instead of reacting after performance has already been lost.</p>
            <p>In that vision, critical services are protected when they need it, resources are released when they do not, and operators keep clear oversight of how the network is controlled.</p>
          </div>
        </div>
      </Section>

      <Section labelledBy="journey-title">
        <SectionHeading id="journey-title" title="From research to commercialisation." intro={`${site.funding.supportLine} The project is progressing towards broader network scenarios, service-assurance evaluation and O-RAN-based integration and validation.`} />
        <ol className="mt-12 grid border-t-2 border-navy md:grid-cols-4">
          {journey.map((j, i) => (
            <li key={j.name} className="border-b border-line py-6 md:border-b-0 md:border-r md:px-5 md:first:pl-0 md:last:border-r-0">
              <h3 className="h3">{j.name}</h3>
              <p className={`mt-1 text-[0.85rem] font-medium ${i < 2 ? "text-navy" : "text-muted"}`}>{i === 0 ? "Ongoing" : i === 1 ? "Established" : "Planned direction"}</p>
              <p className="mt-2 text-[0.97rem] text-body">{j.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="mist" id="team" labelledBy="team-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading id="team-title" title="Research and engineering behind RANControl." />
          </div>
          <div className="lg:col-span-7">
            <p className="lead text-body">RANControl brings together expertise in artificial intelligence, reinforcement learning, telecommunications networks and intelligent network control at Atlantic Technological University, Ireland. The project is focused on translating advances in adaptive network intelligence into practical solutions for next-generation wireless networks.</p>
            <ul className="mt-10 grid max-w-[30rem] gap-6">
              {site.team.map((m) => (
                <li key={m.email} className="rounded-[10px] border border-line bg-white p-6">
                  {m.photo && <img src={asset(m.photo)} alt={m.name} className="mb-4 h-20 w-20 rounded-full object-cover" />}
                  <p className="font-display text-lg font-semibold text-ink">{m.name}</p>
                  <p className="mt-1 text-muted">{m.position}</p>
                  <p className="text-muted">{m.institution}</p>
                  <a href={`mailto:${m.email}`} className="mt-4 inline-flex items-center gap-2 font-medium text-blue underline-offset-2 [overflow-wrap:anywhere] hover:underline">
                    <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />{m.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="funding-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5"><SectionHeading id="funding-title" title="Support and acknowledgement." /></div>
          <div className="space-y-4 text-body lg:col-span-7">
            <p>{site.funding.supportLine}</p>
            <p>{site.funding.statementEn}</p>
            <p lang="ga" className="text-muted">{site.funding.statementGa}</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
              <img src={asset("/brand/arc-hub-for-ict-logo.png")} width={235} height={176} alt="ARC Hub for ICT" className="h-14 w-auto" />
              <img src={asset("/brand/research-ireland-logo.png")} width={372} height={76} alt="Taighde Éireann, Research Ireland" className="h-8 w-auto" />
            </div>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Interested in working with us?"
        text="We welcome conversations with network operators, technology vendors, integrators, industrial partners and research collaborators."
        primary={cta.partnership}
        secondaryLabel="Research collaboration"
        secondaryEnquiry="research"
      />
    </>
  );
}
