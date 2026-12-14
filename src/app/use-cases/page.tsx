import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";
import { UseCasePhoto } from "@/components/sections/UseCasePhotos";
import { useCases } from "@/content/useCases";
import { contactHref } from "@/config/site";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata({
  title: "Use Cases",
  description:
    "Potential applications of RANControl in smart manufacturing, industrial automation, private 5G, robotics, mixed-service mobile networks and performance-critical wireless applications.",
  path: "/use-cases/",
});

const rows: { key: "environment" | "challenge" | "consequences" | "help"; label: string }[] = [
  { key: "environment", label: "Operational environment" },
  { key: "challenge", label: "Connectivity challenge" },
  { key: "consequences", label: "Consequences of degradation" },
  { key: "help", label: "How adaptive control could help" },
];

export default function UseCasesPage() {
  return (
    <>
      <PageHero
        title="Where adaptive RAN control could deliver value."
        intro="RANControl is aimed at networks where some applications cannot tolerate late or lost data while sharing radio resources with other traffic."
      >
        <p className="border-l-2 border-navy pl-4 text-[0.95rem] text-body">These are potential application scenarios. They are not existing or validated commercial deployments.</p>
      </PageHero>

      <section className="bg-white py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <nav aria-label="Use cases" className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="font-display text-sm font-semibold text-ink">Scenarios</p>
              <ol className="mt-4 space-y-2.5 border-l border-line text-[0.95rem]">
                {useCases.map((u) => (
                  <li key={u.slug}><a href={`#${u.slug}`} className="-ml-px block border-l-2 border-transparent pl-4 text-muted hover:border-blue hover:text-blue">{u.title}</a></li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="space-y-20 lg:col-span-9">
            {useCases.map((u, i) => (
              <article key={u.slug} id={u.slug} aria-labelledby={`${u.slug}-h`} className="scroll-mt-28 border-t-2 border-navy pt-8">
                <h2 id={`${u.slug}-h`} className="h2">{u.title}</h2>
                <p className="lead mt-4 max-w-[60ch] text-body">{u.summary}</p>
                <UseCasePhoto slug={u.slug} />
                <dl className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2">
                  {rows.map((r) => (
                    <div key={r.key}>
                      <dt className="font-display font-semibold text-ink">{r.label}</dt>
                      <dd className="mt-1.5 text-body">{u[r.key]}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-5">
                  <div>
                    <p className="font-display text-[0.95rem] font-semibold text-ink">Service performance considerations</p>
                    <p className="mt-1 text-body">{u.considerations.join(", ")}.</p>
                  </div>
                  <ButtonLink href={contactHref("use-case")} variant="text" arrow>Discuss this scenario</ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Have a scenario where performance matters?"
        text="Tell us about your operational environment and service requirements. We are interested in industry-led use-case validation and collaborative evaluation."
        primary={{ label: "Discuss your use case", href: contactHref("use-case") }}
        secondaryLabel="Request a demonstration"
        secondaryEnquiry="demo"
      />
    </>
  );
}
