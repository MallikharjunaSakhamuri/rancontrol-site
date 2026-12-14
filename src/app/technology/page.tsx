import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagram";
import { LoopDiagram, LoopProvider, LoopStages } from "@/components/diagrams/ControlLoop";
import { contactHref, site } from "@/config/site";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata({
  title: "Technology",
  description:
    "RANControl is an intelligent xApp designed for the Open RAN Near-RT RIC: it uses E2 telemetry to assess service risk and applies bounded, SLA-aware control actions.",
  path: "/technology/",
});

const control = [
  { title: "SLA awareness", text: "Decisions are driven by each service's requirements, not by a single network metric in isolation." },
  { title: "Adaptive decision-making", text: "Reinforcement learning-based decisions adapt to conditions that fixed rules cannot anticipate." },
  { title: "Constrained control", text: "Actions stay within defined limits, so that control remains predictable for the operator." },
];

const metrics = [
  { group: "Service performance", items: ["Latency", "SLA compliance", "Throughput and goodput"] },
  { group: "Radio resource utilisation", items: ["PRB allocation", "UE-level resource usage", "Cell-level resource usage"] },
  { group: "Radio conditions", items: ["RSRP", "RSRQ", "Other supported radio measurements"] },
];

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        label="Technology"
        title="An intelligent xApp for the Near‑RT RIC."
        intro="RANControl brings SLA-aware, adaptive control to the near-real-time RAN control loop, through standard Open RAN interfaces."
      />

      {/* Overview */}
      <section aria-labelledby="overview-title" className="section bg-white">
        <div className="wrap grid gap-6 lg:grid-cols-12 lg:gap-12">
          <h2 id="overview-title" className="h2 lg:col-span-5">Technology overview</h2>
          <div className="space-y-4 text-body lg:col-span-7">
            <p>RANControl is an intelligent xApp designed for the Near-RT RAN Intelligent Controller (RIC) in the Open RAN ecosystem. It observes network and service conditions, identifies performance-critical services at risk, and applies supported control actions to protect them.</p>
            <p>Its purpose is to protect service-level performance without excessive resource reservation, rigid rules or continuous manual optimisation. It works alongside the RAN scheduler and the RIC platform, not in place of them.</p>
          </div>
        </div>
      </section>

      {/* Open RAN integration */}
      <section aria-labelledby="integration-title" className="section bg-mist">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 id="integration-title" className="h2">Open RAN integration</h2>
            <div className="mt-5 space-y-4 text-body">
              <p>RANControl runs as an xApp in the Near-RT RIC. It subscribes to measurements from E2 nodes and returns control actions through the E2 interface, using the O-RAN E2 service models for measurement and RAN control.</p>
              <p>Integration depends on the measurements and control capabilities that a given RIC platform and RAN implementation expose. Assessing that support is part of every evaluation.</p>
              <p className="border-l-2 border-line pl-4 text-[0.92rem] text-muted">Timing: O-RAN defines the Near-RT RIC control-loop range as 10 ms to 1 s. This is the architectural timescale, not a measured RANControl execution latency, which is not published here.</p>
            </div>
          </div>
          <div className="lg:col-span-7"><ArchitectureDiagram /></div>
        </div>
      </section>

      {/* Intelligent network control */}
      <section aria-labelledby="control-title" className="section bg-white">
        <LoopProvider className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <h2 id="control-title" className="h2">Intelligent network control</h2>
            <p className="mt-4 text-body">RANControl follows a five-stage intelligence loop, repeated continuously in the near-real-time control loop.</p>
            <div className="mt-5"><LoopStages /></div>
            <dl className="mt-8 grid gap-5 sm:grid-cols-3">
              {control.map((c) => (
                <div key={c.title}>
                  <dt className="font-display font-semibold text-ink">{c.title}</dt>
                  <dd className="mt-1 text-[0.93rem] text-body">{c.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mx-auto w-full max-w-[540px] lg:col-span-6"><LoopDiagram /></div>
        </LoopProvider>
      </section>

      {/* Integration and evaluation */}
      <section aria-labelledby="eval-title" className="section bg-mist">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
            <h2 id="eval-title" className="h2 lg:col-span-5">Integration and evaluation</h2>
            <p className="text-body lg:col-span-7">Service protection must be evaluated alongside radio resource utilisation and the impact on other users: protecting one service always uses resources that others could have had. Evaluations therefore consider three groups of measurements, at UE level and cell level.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {metrics.map((m) => (
              <div key={m.group} className="rounded-[8px] border border-line bg-white p-6">
                <h3 className="font-display text-lg font-semibold text-ink">{m.group}</h3>
                <ul className="mt-3 space-y-1.5 text-body">
                  {m.items.map((i) => <li key={i} className="flex gap-2.5"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href={contactHref("integration")} arrow>Discuss technology integration</ButtonLink>
            <p className="text-[0.95rem] text-muted">or email <a className="text-blue underline underline-offset-2" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
          </div>
        </div>
      </section>
    </>
  );
}
