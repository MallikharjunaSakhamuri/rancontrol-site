import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ControlLoop } from "@/components/diagrams/ControlLoop";
import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagram";
import { UseCasePhotoStrip } from "@/components/sections/UseCasePhotos";
import { useCases } from "@/content/useCases";
import { developmentPath, partnerAreas, partnerTypes } from "@/content/engagement";
import { contactHref, cta, site } from "@/config/site";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata({
  title: "Home",
  description: site.messaging.valueProposition,
  path: "/",
});

const challenges = [
  { title: "Dynamic network conditions", text: "Traffic demand, radio conditions and user mobility change continuously, so fixed resource allocation can fall short at the wrong moment." },
  { title: "Competing service requirements", text: "Performance-critical applications share finite radio resources with conventional traffic, and each service has different expectations." },
  { title: "Reactive service assurance", text: "When degradation is addressed only after a service target has been missed, the impact on the application has already occurred." },
];

const progression = [
  { name: "Observe", text: "Network and service measurements are collected from the RAN." },
  { name: "Understand", text: "Conditions are interpreted to identify services at risk." },
  { name: "Decide", text: "A control action is selected that balances protection with resource cost." },
  { name: "Intervene", text: "The action is applied within the near-real-time control loop." },
];

const values = [
  { title: "Proactive service assurance", text: "Identify emerging degradation risk and support intervention before service targets are missed." },
  { title: "Protection of performance-critical applications", text: "Prioritise applications with demanding latency and reliability requirements." },
  { title: "Adaptive radio resource utilisation", text: "Adjust allocation to observed conditions instead of reserving capacity permanently." },
  { title: "Intelligent network automation", text: "Support timely control decisions within the near-real-time RAN control loop." },
  { title: "SLA-aware resource allocation", text: "Balance service-level requirements against resource cost and the impact on other users." },
  { title: "Less dependence on static control", text: "Reduce reliance on manually configured, static control strategies." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="border-b border-line bg-white">
        <div className="wrap grid gap-14 pb-20 pt-16 sm:pt-24 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-28">
          <div className="lg:col-span-7">
            <h1 id="hero-title" className="h1">
              Intelligent RAN control.
              <br />
              Proactive service assurance.
            </h1>
            <p className="lead mt-7 max-w-[36rem] text-body">
              RANControl helps wireless networks anticipate service degradation, make adaptive resource allocation
              decisions and protect performance-critical applications through intelligent, near-real-time control.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={cta.demo.href}>{cta.demo.label}</ButtonLink>
              <ButtonLink href={cta.technology.href} variant="secondary" arrow>{cta.technology.label}</ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-[0.95rem] text-muted">{site.messaging.positioning}</p>
            <ul className="mt-4 border-t-2 border-navy">
              {site.messaging.customer.split(". ").map((line) => (
                <li key={line} className="border-b border-line py-4 font-display text-xl font-semibold text-ink">
                  {line.replace(/\.$/, "")}.
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The challenge */}
      <Section id="challenge" labelledBy="challenge-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading id="challenge-title" title="Critical services cannot afford reactive network control." />
          </div>
          <div className="space-y-4 text-body lg:col-span-7">
            <p className="lead text-ink">Operators and service providers increasingly commit to service levels for applications with strict latency and reliability requirements, on networks that also carry everyday traffic.</p>
            <p>Holding capacity in reserve for those services is costly. Relying on fixed rules or manual tuning cannot keep pace with changing load and radio conditions.</p>
            <p>When degradation is detected only after a service-level agreement (SLA) has been breached, intervention may come too late to protect the application.</p>
          </div>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-10">
          {challenges.map(({ title, text }) => (
            <div key={title} className="border-t border-line pt-6">
              <h3 className="h3">{title}</h3>
              <p className="mt-2 text-body">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* The solution */}
      <Section id="solution" tone="mist" labelledBy="solution-title">
        <SectionHeading
          id="solution-title"
          title="From network visibility to intelligent action."
          intro="RANControl translates network measurements into adaptive control decisions. Running in the near-real-time RAN Intelligent Controller, it combines monitoring, risk assessment and control so that the network can respond while a service is still within its target."
        />
        <ol className="mt-14 grid border-t-2 border-navy md:grid-cols-4">
          {progression.map((s, i) => (
            <li key={s.name} className="border-b border-line py-6 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
              <p className="font-display text-sm font-semibold text-muted">{i + 1}</p>
              <h3 className="mt-2 h3">{s.name}</h3>
              <p className="mt-2 text-[0.97rem] text-body">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="h3">Reactive operation</h3>
            <p className="mt-2 text-body">Monitoring shows where performance has degraded. Action follows once a service target has already been missed, so the application has already been affected.</p>
          </div>
          <div>
            <h3 className="h3">Proactive control with RANControl</h3>
            <p className="mt-2 text-body">RANControl is designed to recognise a developing risk while the service is still within its target, and to apply a bounded control action in time to protect it.</p>
          </div>
        </div>
      </Section>

      {/* Customer value */}
      <Section id="value" labelledBy="value-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="value-title" title="Designed for networks where performance matters." />
            <p className="mt-6 text-[0.95rem] text-muted">Intended benefits of the design. Quantified outcomes will be published only when supported by approved evidence.</p>
          </div>
          <div className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {values.map(({ title, text }) => (
              <div key={title} className="border-t border-line py-6">
                <h3 className="h3">{title}</h3>
                <p className="mt-2 text-body">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* How it works */}
      <Section id="how-it-works" tone="mist" labelledBy="how-title">
        <SectionHeading
          id="how-title"
          title="The RANControl intelligence loop."
          intro="A continuous feedback loop, running as an xApp in the near-real-time RAN Intelligent Controller."
        />
        <div className="mt-14"><ControlLoop /></div>
      </Section>

      {/* Open RAN integration */}
      <Section id="architecture" labelledBy="arch-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading id="arch-title" title="Built for the Open RAN ecosystem." />
            <div className="mt-6 space-y-4 text-body">
              <p>Open RAN separates network intelligence from the underlying radio infrastructure, so that applications in the Near-RT RIC can observe and influence the RAN through standard interfaces.</p>
              <p>RANControl is designed around this architecture. It runs as an xApp in the Near-RT RIC, receives network telemetry over the E2 interface and returns control actions to E2-enabled RAN nodes.</p>
            </div>
            <div className="mt-8"><ButtonLink href="/technology/" variant="secondary" arrow>Explore the Technology</ButtonLink></div>
          </div>
          <div className="lg:col-span-7"><ArchitectureDiagram /></div>
        </div>
      </Section>

      {/* Applications */}
      <Section id="applications" tone="mist" labelledBy="uc-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="uc-title" title="Where RANControl could deliver value." />
            <p className="mt-6 text-[0.95rem] text-muted">Potential application scenarios, not existing customer deployments.</p>
            <div className="mt-8"><ButtonLink href="/use-cases/" variant="secondary" arrow>Explore use cases</ButtonLink></div>
          </div>
          <ul className="border-t border-line lg:col-span-8">
            {useCases.map((u) => (
              <li key={u.slug} className="border-b border-line">
                <Link href={`/use-cases/#${u.slug}`} className="group grid gap-2 py-6 sm:grid-cols-[1fr_1.2fr] sm:gap-8">
                  <h3 className="h3 group-hover:text-blue">{u.title}</h3>
                  <p className="text-[0.97rem] text-body">{u.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <UseCasePhotoStrip />
      </Section>

      {/* Development direction */}
      <Section id="development" labelledBy="dev-title">
        <SectionHeading
          id="dev-title"
          title="From network intelligence research towards industry deployment."
          intro="RANControl is a research-driven technology progressing towards industry validation. Its development includes experimental network environments, intelligent control mechanisms and performance evaluation."
        />
        <ol className="mt-14 grid border-t-2 border-navy md:grid-cols-5">
          {developmentPath.map((m) => (
            <li key={m.name} className="border-b border-line py-6 md:border-b-0 md:border-r md:px-5 md:first:pl-0 md:last:border-r-0">
              <p className={`text-[0.85rem] font-semibold ${m.status === "current" ? "text-navy" : "text-muted"}`}>{m.status === "current" ? "In progress" : "Planned direction"}</p>
              <h3 className="mt-2 font-display text-[1.08rem] font-semibold text-ink">{m.name}</h3>
              <p className="mt-2 text-[0.93rem] text-body">{m.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Partnerships */}
      <Section id="partnerships" tone="mist" labelledBy="partner-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="partner-title"
              title={site.messaging.partnership}
              intro="We welcome engagement from network operators, RAN vendors, RIC platform providers, system integrators and industrial technology partners."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={cta.partnership.href} arrow>{cta.partnership.label}</ButtonLink>
              <ButtonLink href="/partnerships/" variant="secondary">Partnership opportunities</ButtonLink>
            </div>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
            <div>
              <h3 className="h3">Who we want to work with</h3>
              <ul className="mt-4 border-t border-line">
                {partnerTypes.map((p) => <li key={p.name} className="border-b border-line py-3 text-ink">{p.name}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="h3">Collaboration areas</h3>
              <ul className="mt-4 border-t border-line">
                {partnerAreas.map((a) => <li key={a} className="border-b border-line py-3 text-ink">{a}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Final call to action */}
      <section aria-labelledby="final-title" className="bg-navy on-navy">
        <div className="wrap grid gap-8 py-20 sm:py-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 id="final-title" className="h2 text-white">Explore what intelligent RAN control can do for your network.</h2>
            <p className="lead mt-5 max-w-[48rem] text-onnavy">Talk to the RANControl team about your network requirements, integration opportunities, a collaborative evaluation or a guided technical demonstration.</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <ButtonLink href={cta.demo.href} variant="onNavy">{cta.demo.label}</ButtonLink>
            <ButtonLink href={contactHref()} variant="onNavyGhost">{cta.contact.label}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
