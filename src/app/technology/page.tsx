import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagram";
import { ControlLoop } from "@/components/diagrams/ControlLoop";
import { CtaBand } from "@/components/sections/CtaBand";
import { ButtonLink } from "@/components/ui/Button";
import { contactHref, cta, site } from "@/config/site";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata({
  title: "Technology",
  description:
    "How RANControl works: an xApp in the Open RAN Near-RT RIC that uses E2 telemetry to assess service degradation risk and apply SLA-aware, bounded control actions.",
  path: "/technology/",
});

const toc = [
  { id: "position", label: "Position in Open RAN" },
  { id: "xapp", label: "Near-RT RIC and xApp integration" },
  { id: "telemetry", label: "Telemetry and KPI monitoring" },
  { id: "risk", label: "Degradation risk assessment" },
  { id: "control", label: "Adaptive, SLA-aware control" },
  { id: "learning", label: "Decision-making and learning" },
  { id: "integration", label: "Integration and evaluation" },
];

const kpis = [
  { name: "Latency", level: "UE and service", why: "The primary service-level indicator for latency-critical applications, including how often deadlines are met." },
  { name: "SLA violations", level: "Service", why: "Whether, and how often, a service falls outside its agreed target." },
  { name: "Throughput", level: "UE and cell", why: "Delivered data rate, for the protected service and for other users." },
  { name: "Goodput", level: "UE and service", why: "Useful data delivered to the application, excluding retransmissions and overhead." },
  { name: "PRB allocation", level: "Cell and UE", why: "Physical Resource Blocks assigned: the radio resource that control actions redistribute, and their cost." },
  { name: "RSRP", level: "UE", why: "Reference Signal Received Power: signal strength that shapes how much a device can achieve with its resources." },
  { name: "RSRQ", level: "UE", why: "Reference Signal Received Quality: signal quality including interference and load." },
  { name: "Cell load", level: "Cell", why: "Overall demand on shared resources, which indicates contention before services degrade." },
];

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-t border-line pt-10">
      <h2 id={`${id}-h`} className="font-display text-[1.6rem] font-bold leading-tight text-ink sm:text-3xl">{title}</h2>
      <div className="mt-5 space-y-4 text-body">{children}</div>
    </section>
  );
}

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        title="Adaptive intelligence in the near-real-time RAN control loop."
        intro="RANControl is designed as an xApp for the Open RAN Near-RT RIC. It uses network telemetry to assess the risk to performance-critical services and applies bounded, SLA-aware control actions through standard interfaces."
      />

      <Section labelledBy="arch-overview">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading id="arch-overview" title="Overview" />
            <div className="mt-6 space-y-4 text-body">
              <p>{site.messaging.valueProposition}</p>
              <p>RANControl does not replace the RAN scheduler or the RIC platform. It works within them: it reads measurements that E2 nodes expose, decides whether and how to intervene, and requests supported control actions that the RAN then applies.</p>
              <p>This page explains what the technology does and how it fits into a network. Implementation details of proprietary mechanisms are not published.</p>
            </div>
          </div>
          <div className="lg:col-span-7"><ArchitectureDiagram /></div>
        </div>
      </Section>

      <section className="bg-white pb-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <nav aria-label="On this page" className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="font-display text-sm font-semibold text-ink">On this page</p>
              <ul className="mt-4 space-y-2.5 border-l border-line text-[0.95rem]">
                {toc.map((t) => (
                  <li key={t.id}><a href={`#${t.id}`} className="-ml-px block border-l-2 border-transparent pl-4 text-muted hover:border-blue hover:text-blue">{t.label}</a></li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="min-w-0 space-y-14 lg:col-span-9">
            <Block id="position" title="Architectural position within Open RAN">
              <p>The O-RAN architecture separates RAN control into layers that operate at different time scales. The Service Management and Orchestration (SMO) framework and the Non-RT RIC work over seconds to hours, for example setting policies over the A1 interface. The Near-RT RIC operates control loops of roughly 10 milliseconds to 1 second.</p>
              <p>Service degradation for latency-critical applications develops within this near-real-time window, which is why RANControl is designed for the Near-RT RIC. Policies and objectives can be set from the layers above it, while RANControl acts on current conditions.</p>
            </Block>

            <Block id="xapp" title="Near-RT RIC and xApp integration">
              <p>RANControl is packaged as an xApp: an application hosted by the Near-RT RIC platform that uses the platform&apos;s services for E2 connectivity, messaging and shared data.</p>
              <p>Over the E2 interface, xApps subscribe to measurements from E2 nodes (O-CU-CP, O-CU-UP and O-DU) and can issue control requests. The O-RAN E2 service models define what is exchanged: for example, E2SM-KPM for key performance measurements and E2SM-RC for RAN control.</p>
              <p>Which measurements and control actions are available depends on the RIC platform and the RAN implementation. Assessing that support is part of every integration.</p>
            </Block>

            <Block id="telemetry" title="Network telemetry and KPI monitoring">
              <p>RANControl considers service performance and radio conditions together, at both UE level and cell level. Typical measurements include:</p>
              <div className="overflow-x-auto rounded-[8px] border border-line" tabIndex={0} role="region" aria-label="Network measurements table (scrolls horizontally on small screens)">
                <table className="w-full min-w-[560px] text-left text-[0.93rem]">
                  <caption className="sr-only">Network measurements relevant to RANControl</caption>
                  <thead className="bg-mist font-display text-ink">
                    <tr><th scope="col" className="px-4 py-3 font-semibold">Measurement</th><th scope="col" className="px-4 py-3 font-semibold">Level</th><th scope="col" className="px-4 py-3 font-semibold">Why it matters</th></tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {kpis.map((k) => (
                      <tr key={k.name}>
                        <th scope="row" className="px-4 py-3 font-mono text-[0.88rem] font-medium text-ink">{k.name}</th>
                        <td className="whitespace-nowrap px-4 py-3 text-muted">{k.level}</td>
                        <td className="px-4 py-3">{k.why}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Block>

            <Block id="risk" title="Service degradation risk assessment">
              <p>Reacting to a breach means acting after the service has already been affected. RANControl instead assesses whether a performance-critical service is moving towards its limits, using current measurements and how conditions are developing.</p>
              <p>The aim is to identify emerging risk early enough for a control action to make a difference, and to avoid acting when protection is not needed.</p>
            </Block>

            <Block id="control" title="Adaptive network control and SLA-aware resource allocation">
              <p>When intervention is warranted, RANControl selects a control action, such as a change in how radio resources are allocated between services or users, and applies it through supported control mechanisms.</p>
              <p>Protecting one service is never free. Resources given to a critical service are taken from others. RANControl therefore weighs three things together:</p>
              <ul className="ml-1 space-y-2">
                <li className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />Service performance of the protected application against its target.</li>
                <li className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />Radio resource utilisation and the cost of the action.</li>
                <li className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />The impact on other users and on overall network performance.</li>
              </ul>
              <p>Actions are bounded: they stay within limits defined for the network, so that adaptive control remains predictable for the operator.</p>
            </Block>

            <Block id="learning" title="Reinforcement learning-based decision-making and controlled learning">
              <p>Choosing the right action depends on conditions that change continuously, which is difficult to capture in fixed rules. RANControl uses reinforcement learning-based decision-making: a policy learns which actions lead to better outcomes across many network situations, while respecting the constraints above.</p>
              <p>Learning is controlled. Observed outcomes inform subsequent policy improvement, and an updated policy is evaluated before it is adopted. RANControl does not change its live behaviour unchecked.</p>
              <div className="rounded-[10px] bg-mist p-6 sm:p-8"><ControlLoop /></div>
            </Block>

            <Block id="integration" title="Integration and evaluation considerations">
              <p>For partners considering an evaluation or integration, the main questions are practical:</p>
              <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {[
                  ["RIC platform", "Support for hosting xApps and the E2 service models needed for measurement and control."],
                  ["E2 node capabilities", "Which measurements are reported, at what granularity and reporting period, and which control actions are supported."],
                  ["Service targets", "The applications to protect, their latency and reliability requirements, and the policy for other traffic."],
                  ["Evaluation method", "Comparison against a clear baseline, for example the network's existing configuration, under representative traffic and radio conditions."],
                  ["Operational boundaries", "Limits on control actions and how the operator retains oversight."],
                  ["Test environment", "Lab, testbed or relevant-environment conditions appropriate to the stage of evaluation."],
                ].map(([t, d]) => (
                  <div key={t} className="border-t border-line pt-4">
                    <dt className="font-display font-semibold text-ink">{t}</dt>
                    <dd className="mt-1 text-[0.97rem]">{d}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap gap-3 pt-4">
                <ButtonLink href={contactHref("integration")} arrow>Discuss integration</ButtonLink>
                <ButtonLink href={cta.partnership.href} variant="secondary">{cta.partnership.label}</ButtonLink>
              </div>
              <p className="text-[0.95rem] text-muted">Or email <a className="text-blue underline underline-offset-2" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>. See also <Link className="text-blue underline underline-offset-2" href="/use-cases/">use cases</Link>.</p>
            </Block>
          </div>
        </div>
      </section>

      <CtaBand
        title="Evaluate RANControl with your network requirements."
        text="Discuss integration with your RIC platform or RAN, a technical feasibility assessment, or a guided technical demonstration."
        secondaryLabel="Technology integration enquiry"
        secondaryEnquiry="integration"
      />
    </>
  );
}
