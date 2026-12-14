import Link from "next/link";
import { ArrowRight, Gauge, Layers, Scale, ShieldCheck, SlidersHorizontal, Timer, Waves, Workflow, Zap } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { LoopFigure, LoopStages } from "@/components/diagrams/ControlLoop";
import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagram";
import { CellPattern } from "@/components/sections/CellPattern";
import { UseCasePhotoStrip } from "@/components/sections/UseCasePhotos";
import { useCases } from "@/content/useCases";
import { developmentPath, partnerAreas, partnerTypes } from "@/content/engagement";
import { asset, cta, site } from "@/config/site";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata({
  title: "Home",
  description: site.messaging.valueProposition,
  path: "/",
});

const challenges = [
  { icon: Waves, title: "Dynamic network conditions", text: "Traffic demand, radio conditions and user mobility change continuously, so fixed resource allocation can fall short at the wrong moment." },
  { icon: Layers, title: "Competing service requirements", text: "Performance-critical applications share finite radio resources with conventional traffic, and each service has different expectations." },
  { icon: Timer, title: "Reactive service assurance", text: "When degradation is addressed only after a service target has been missed, the impact on the application has already occurred." },
];

const progression = [
  { name: "Observe", text: "Network and service measurements are collected from the RAN." },
  { name: "Understand", text: "Conditions are interpreted to identify services at risk." },
  { name: "Decide", text: "A control action is selected that balances protection with resource cost." },
  { name: "Intervene", text: "The action is applied within the near-real-time control loop." },
];

const values = [
  { icon: ShieldCheck, title: "Proactive service assurance", text: "Identify emerging degradation risk and support intervention before service targets are missed." },
  { icon: Zap, title: "Protection of performance-critical applications", text: "Prioritise applications with demanding latency and reliability requirements." },
  { icon: Gauge, title: "Adaptive radio resource utilisation", text: "Adjust allocation to observed conditions instead of reserving capacity permanently." },
  { icon: Workflow, title: "Intelligent network automation", text: "Support timely control decisions within the near-real-time RAN control loop." },
  { icon: Scale, title: "SLA-aware resource allocation", text: "Balance service-level requirements against resource cost and the impact on other users." },
  { icon: SlidersHorizontal, title: "Less dependence on static control", text: "Reduce reliance on manually configured, static control strategies." },
];

export default function Home() {
  return (
    <>
      {/* Hero: project-supplied banner image, followed by the description and actions */}
      <section aria-labelledby="hero-title" className="border-b border-line bg-[#F6F9FD]">
        <div className="mx-auto max-w-[2172px]">
          <img
            src={asset("/images/rancontrol-banner.webp")}
            srcSet={`${asset("/images/rancontrol-banner-1200.webp")} 1200w, ${asset("/images/rancontrol-banner.webp")} 2172w`}
            sizes="100vw"
            width={2172}
            height={724}
            fetchPriority="high"
            decoding="async"
            alt="RANControl: Intelligent RAN control. Proactive service assurance. Adaptive network intelligence for Open RAN. The banner shows radio cells connected to RANControl in the Near-RT RIC, running a Monitor, Assess, Decide, Act and Learn loop."
            className="block h-auto w-full"
          />
        </div>
        <div className="wrap grid gap-8 pb-14 pt-8 lg:grid-cols-12 lg:items-center lg:pt-10">
          <div className="lg:col-span-8">
            <h1 id="hero-title" className="h1 md:sr-only">
              Intelligent RAN control. Proactive service assurance.
            </h1>
            <p className="lead mt-5 max-w-[44rem] text-body md:mt-0">
              RANControl helps wireless networks anticipate service degradation, make adaptive resource allocation
              decisions and protect performance-critical applications through intelligent, near-real-time control.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <ButtonLink href={cta.technology.href} arrow>{cta.technology.label}</ButtonLink>
            <ButtonLink href={cta.partnership.href} variant="secondary">{cta.partnership.label}</ButtonLink>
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
            <p>Holding capacity in reserve for those services is costly. Relying on fixed rules or manual tuning cannot keep pace with changing load and radio conditions. When degradation is detected only after a service-level agreement (SLA) has been breached, intervention may come too late to protect the application.</p>
          </div>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {challenges.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-[10px] border border-line bg-white p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-sky text-navy">
                <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <h3 className="h3 mt-5">{title}</h3>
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
        <ol className="mt-14 grid gap-4 md:grid-cols-4">
          {progression.map((s, i) => (
            <li key={s.name} className="relative rounded-[10px] border border-line bg-white p-6">
              <p className="font-display text-sm font-semibold text-steel">Step {i + 1}</p>
              <h3 className="mt-2 h3">{s.name}</h3>
              <p className="mt-2 text-[0.97rem] text-body">{s.text}</p>
              {i < progression.length - 1 && (
                <span aria-hidden="true" className="absolute -right-[13px] top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-mist text-steel md:flex">
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.25} />
                </span>
              )}
            </li>
          ))}
        </ol>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-[10px] border border-line bg-white p-7">
            <p className="font-display text-sm font-semibold text-muted">Reactive operation</p>
            <p className="mt-3 text-body">Monitoring shows where performance has degraded. Action follows once a service target has already been missed, so the application has already been affected.</p>
          </div>
          <div className="rounded-[10px] bg-navy p-7 text-onnavy">
            <p className="font-display text-sm font-semibold text-ice">Proactive control with RANControl</p>
            <p className="mt-3 text-white">RANControl is designed to recognise a developing risk while the service is still within its target, and to apply a bounded control action in time to protect it.</p>
          </div>
        </div>
      </Section>

      {/* Customer value */}
      <section id="value" aria-labelledby="value-title" className="relative overflow-hidden bg-navy-2 text-onnavy on-navy">
        <div className="wrap section relative">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading id="value-title" onNavy title="Designed for networks where performance matters." />
              <p className="mt-6 text-[0.95rem] text-onnavy">Intended benefits of the design. Quantified outcomes will be published only when supported by approved evidence.</p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-[10px] bg-white/10 sm:grid-cols-2 lg:col-span-8">
              {values.map(({ icon: Icon, title, text }) => (
                <div key={title} className="bg-navy-2 p-7">
                  <Icon aria-hidden="true" className="h-6 w-6 text-ice" strokeWidth={1.8} />
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-[0.97rem] text-onnavy">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <Section id="how-it-works" labelledBy="how-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <LoopFigure />
          </div>
          <div className="lg:col-span-6">
            <SectionHeading
              id="how-title"
              title="The RANControl intelligence loop."
              intro="A continuous feedback loop, running as an xApp in the near-real-time RAN Intelligent Controller."
            />
            <div className="mt-8"><LoopStages /></div>
          </div>
        </div>
      </Section>

      {/* Open RAN integration */}
      <Section id="architecture" tone="mist" labelledBy="arch-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading id="arch-title" title="Built for the Open RAN ecosystem." />
            <div className="mt-6 space-y-4 text-body">
              <p>Open RAN separates network intelligence from the underlying radio infrastructure, so that applications in the Near-RT RIC can observe and influence the RAN through standard interfaces.</p>
              <p>RANControl is designed around this architecture. It runs as an xApp in the Near-RT RIC, receives network telemetry over the E2 interface and returns control actions to E2-enabled RAN nodes.</p>
            </div>
            <div className="mt-8"><ButtonLink href="/technology/" variant="secondary" arrow>Explore the technology</ButtonLink></div>
          </div>
          <div className="lg:col-span-7"><ArchitectureDiagram /></div>
        </div>
      </Section>

      {/* Applications */}
      <Section id="applications" labelledBy="uc-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="uc-title" title="Where RANControl could deliver value." />
            <p className="mt-6 text-[0.95rem] text-muted">Potential application scenarios, not existing customer deployments.</p>
            <div className="mt-8"><ButtonLink href="/use-cases/" variant="secondary" arrow>Explore use cases</ButtonLink></div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {useCases.map((u) => (
              <li key={u.slug}>
                <Link href={`/use-cases/#${u.slug}`} className="group flex h-full flex-col rounded-[10px] border border-line bg-white p-6 transition-colors hover:border-steel">
                  <h3 className="h3 group-hover:text-steel">{u.title}</h3>
                  <p className="mt-2 flex-1 text-[0.97rem] text-body">{u.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[0.92rem] font-semibold text-steel">Read more<ArrowRight aria-hidden="true" className="h-4 w-4" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <UseCasePhotoStrip />
      </Section>

      {/* Development direction */}
      <Section id="development" tone="mist" labelledBy="dev-title">
        <SectionHeading
          id="dev-title"
          title="From network intelligence research towards industry deployment."
          intro="RANControl is a research-driven technology progressing towards industry validation. Its development includes experimental network environments, intelligent control mechanisms and performance evaluation."
        />
        <ol className="mt-14 grid md:grid-cols-5">
          {developmentPath.map((m, i) => (
            <li key={m.name} className="relative pb-8 pl-8 md:pb-0 md:pl-0 md:pr-6">
              <span aria-hidden="true" className={`absolute left-0 top-1 h-4 w-4 rounded-full border-2 md:static md:block ${m.status === "current" ? "border-steel bg-steel" : "border-slate bg-mist"}`} />
              {i < developmentPath.length - 1 && <span aria-hidden="true" className="absolute left-[7px] top-6 h-[calc(100%-1rem)] w-px bg-slate/60 md:left-6 md:right-2 md:top-[9px] md:h-px md:w-auto" />}
              <p className={`text-[0.85rem] font-semibold md:mt-5 ${m.status === "current" ? "text-steel" : "text-muted"}`}>{m.status === "current" ? "In progress" : "Planned direction"}</p>
              <h3 className="mt-1 font-display text-[1.08rem] font-semibold text-ink">{m.name}</h3>
              <p className="mt-2 text-[0.93rem] text-body">{m.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Partnerships */}
      <Section id="partnerships" labelledBy="partner-title">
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
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-[10px] bg-mist p-6">
              <h3 className="h3">Who we want to work with</h3>
              <ul className="mt-4 space-y-2.5">
                {partnerTypes.map((p) => (
                  <li key={p.name} className="flex gap-3 text-ink"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-steel" />{p.name}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[10px] bg-mist p-6">
              <h3 className="h3">Collaboration areas</h3>
              <ul className="mt-4 space-y-2.5">
                {partnerAreas.map((a) => (
                  <li key={a} className="flex gap-3 text-ink"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-steel" />{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Final call to action */}
      <section aria-labelledby="final-title" className="relative overflow-hidden bg-navy on-navy">
        <CellPattern className="[mask-image:linear-gradient(90deg,transparent_0%,transparent_45%,#000_90%)]" />
        <div className="wrap relative grid gap-8 py-20 sm:py-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 id="final-title" className="h2 text-white">Explore what intelligent RAN control can do for your network.</h2>
            <p className="lead mt-5 max-w-[48rem] text-onnavy">Talk to the RANControl team about your network requirements, integration opportunities, a collaborative evaluation or a guided technical demonstration.</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <ButtonLink href={cta.contactUs.href} variant="onNavy">{cta.contactUs.label}</ButtonLink>
            <ButtonLink href={cta.partnership.href} variant="onNavyGhost">{cta.partnership.label}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
