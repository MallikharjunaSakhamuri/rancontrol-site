import { Mail } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { developmentPath } from "@/content/engagement";
import { asset, site } from "@/config/site";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata({
  title: "About",
  description: site.institution.statement,
  path: "/about/",
});

export default function AboutPage() {
  const contact = site.team[0];
  const tr = site.technologyResearcher;
  const arcHub = site.funding.links[0];
  return (
    <>
      <PageHero label="About" title="Research-driven, built for industry." intro={site.institution.statement} />

      {/* Mission */}
      <section aria-labelledby="mission-title" className="section bg-white">
        <div className="wrap grid gap-6 lg:grid-cols-12 lg:gap-12">
          <h2 id="mission-title" className="h2 lg:col-span-5">Our mission</h2>
          <div className="space-y-4 text-body lg:col-span-7">
            <p className="lead text-ink">To help wireless networks protect the services that matter most, by turning network observations into timely, adaptive control decisions.</p>
            <p>Maintaining a service target under changing load, interference and mobility is hard. RANControl aims to make that protection proactive and resource-aware, within the open interfaces of Open RAN.</p>
          </div>
        </div>
      </section>

      {/* Research towards commercialisation */}
      <section aria-labelledby="journey-title" className="section bg-mist">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
            <h2 id="journey-title" className="h2 lg:col-span-5">Research towards commercialisation</h2>
            <div className="space-y-4 text-body lg:col-span-7">
              <p className="lead text-ink">
                RANControl is being developed at{" "}
                <a href={site.institution.url} className="underline decoration-ice underline-offset-4 hover:text-blue hover:decoration-blue">{site.institution.name}</a>{" "}
                as part of the{" "}
                <a href={arcHub.href} className="underline decoration-ice underline-offset-4 hover:text-blue hover:decoration-blue">{arcHub.label}</a>{" "}
                programme, led by {tr.name}, {tr.postNominals}, as the project&rsquo;s {tr.role}.
              </p>
              <p>It is a two-year research and commercialisation project (2026 to 2028). A proof-of-concept closed-loop environment has been established, and the project is progressing towards broader network scenarios, service-assurance evaluation and O-RAN-based integration and validation.</p>
            </div>
          </div>
          <ol className="mt-10 grid md:grid-cols-5">
            {developmentPath.map((m, i) => (
              <li key={m.name} className="relative pb-6 pl-8 md:pb-0 md:pl-0 md:pr-5">
                <span aria-hidden="true" className={`absolute left-0 top-1 block h-3.5 w-3.5 rounded-full border-2 md:static ${m.status === "current" ? "border-blue bg-blue" : "border-slate bg-white"}`} />
                {i < developmentPath.length - 1 && <span aria-hidden="true" className="absolute left-[6px] top-6 h-[calc(100%-1rem)] w-px bg-slate/60 md:left-5 md:right-1 md:top-[7px] md:h-px md:w-auto" />}
                <p className={`text-[0.8rem] font-semibold md:mt-4 ${m.status === "current" ? "text-blue" : "text-muted"}`}>{m.status === "current" ? "In progress" : "Planned"}</p>
                <h3 className="mt-0.5 font-display font-semibold text-ink">{m.name}</h3>
                <p className="mt-1 text-[0.9rem] text-body">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section aria-labelledby="team-title" className="section bg-white">
        <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 id="team-title" className="h2">Research and engineering team</h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-body">RANControl brings together expertise in artificial intelligence, reinforcement learning, telecommunications networks and intelligent network control at Atlantic Technological University, Ireland.</p>
            <div className="mt-6 grid gap-4">
            <div className="rounded-[8px] border border-line p-6">
              <p className="label">{tr.role}</p>
              <p className="mt-3 font-display text-lg font-semibold text-ink">{tr.name}</p>
              <p className="text-[0.9rem] font-medium text-steel">{tr.postNominals}</p>
              <p className="mt-1 text-muted">Project lead, {tr.institution}</p>
            </div>
            <div className="rounded-[8px] border border-line p-6">
              <p className="label">Primary contact</p>
              <p className="mt-3 font-display text-lg font-semibold text-ink">{contact.name}</p>
              <p className="text-muted">{contact.position}, {contact.institution}</p>
              <a href={`mailto:${contact.email}`} className="mt-3 inline-flex items-center gap-2 font-medium text-blue underline-offset-2 [overflow-wrap:anywhere] hover:underline">
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />{contact.email}
              </a>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional and funding support */}
      <section aria-labelledby="funding-title" className="section bg-mist">
        <div className="wrap grid gap-6 lg:grid-cols-12 lg:gap-12">
          <h2 id="funding-title" className="h2 lg:col-span-5">Institutional and funding support</h2>
          <div className="space-y-3 text-body lg:col-span-7">
            <p>RANControl is developed at {site.institution.name}, {site.institution.country}. {site.funding.supportLine}</p>
            <p className="text-[0.93rem]">{site.funding.statementEn}</p>
            <p lang="ga" className="text-[0.93rem] text-muted">{site.funding.statementGa}</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-3">
              <img src={asset("/brand/arc-hub-for-ict-logo.png")} width={235} height={176} alt="ARC Hub for ICT" className="h-12 w-auto mix-blend-multiply" />
              <img src={asset("/brand/research-ireland-logo.png")} width={372} height={76} alt="Taighde Éireann, Research Ireland" className="h-7 w-auto mix-blend-multiply" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
