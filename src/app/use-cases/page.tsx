import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { CtaBand } from "@/components/sections/CtaBand";
import { useCases } from "@/content/useCases";
import { contactHref } from "@/config/site";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata({
  title: "Use Cases",
  description:
    "Potential applications of RANControl: industrial automation and robotics, private 5G and enterprise networks, and mixed-service mobile networks.",
  path: "/use-cases/",
});

export default function UseCasesPage() {
  return (
    <>
      <PageHero
        label="Use cases"
        title="Where adaptive RAN control could deliver value."
        intro="Three representative application areas. These are potential application scenarios, not verified customer deployments."
      />

      <section className="section bg-white">
        <div className="wrap space-y-14 lg:space-y-20">
          {useCases.map((u, i) => (
            <article key={u.slug} id={u.slug} aria-labelledby={`${u.slug}-h`} className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className={`lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                <Photo base={u.image.base} widths={[1200, 720]} alt={u.image.alt} ratio="16/10" sizes="(min-width: 1024px) 50vw, 100vw" priority={i === 0} />
              </div>
              <div className="lg:col-span-6">
                <h2 id={`${u.slug}-h`} className="h2">{u.title}</h2>
                <h3 className="mt-6 font-display font-semibold text-ink">The challenge</h3>
                <p className="mt-1.5 text-body">{u.problem}</p>
                <h3 className="mt-5 font-display font-semibold text-ink">Potential value of RANControl</h3>
                <p className="mt-1.5 text-body">{u.value}</p>
                <p className="mt-5 text-[0.9rem] text-muted"><span className="font-semibold text-ink">Performance considerations:</span> {u.considerations.join(", ")}.</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title="Have a performance-critical scenario?"
        text="Tell us about your operational environment and service requirements. We welcome industry-led use-case validation."
        primary={{ label: "Discuss your use case", href: contactHref("use-case") }}
      />
    </>
  );
}
