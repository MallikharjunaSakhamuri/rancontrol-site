import Link from "next/link";
import { ArrowRight, Gauge, RefreshCcwDot, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { LoopDiagram, LoopProvider, LoopStages } from "@/components/diagrams/ControlLoop";
import { useCases } from "@/content/useCases";
import { contactHref, cta, site } from "@/config/site";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata({
  title: "Home",
  description: site.messaging.valueProposition,
  path: "/",
});

const values = [
  { icon: ShieldCheck, title: "Protect critical services", text: "Identify emerging service degradation risks and support timely intervention." },
  { icon: Gauge, title: "Optimise radio resources", text: "Balance critical-service requirements against overall network resource utilisation." },
  { icon: RefreshCcwDot, title: "Adapt intelligently", text: "Support bounded control decisions as network conditions change." },
];

export default function Home() {
  return (
    <>
      {/* 1. Compact hero */}
      <section aria-labelledby="hero-title" className="hero-band on-navy relative isolate overflow-hidden">
        <svg aria-hidden="true" viewBox="0 0 1200 1200" className="hero-rings pointer-events-none absolute -z-10 h-[1200px] w-[1200px]">
          {Array.from({ length: 14 }, (_, k) => 90 + k * 62).map((r, k) => (
            <circle key={r} cx="600" cy="600" r={r} fill="none" stroke={k % 4 === 1 ? "#00B8D4" : "#FFFFFF"} strokeOpacity={k % 4 === 1 ? 0.4 : 0.15} strokeWidth={k % 4 === 1 ? 1.4 : 1.1} strokeDasharray={k % 4 === 3 ? "2 7" : undefined} />
          ))}
        </svg>
        <div className="wrap grid items-center gap-8 py-12 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-14">
          <div className="lg:col-span-6">
            <p className="label text-cyan!">Adaptive intelligence for Open RAN</p>
            <h1 id="hero-title" className="h1 mt-5 text-white">
              Intelligent RAN control.
              <br />
              Proactive service assurance.
            </h1>
            <p className="lead mt-5 max-w-[34rem] text-onnavy">
              RANControl is designed to help wireless networks anticipate service degradation, protect critical applications and adapt radio resources through intelligent, near-real-time control.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={contactHref("demo")} variant="primary">Request a Demo</ButtonLink>
              <ButtonLink href="/technology/" variant="onNavyGhost" arrow>Explore the Technology</ButtonLink>
            </div>
          </div>
          <div className="relative lg:col-span-6">
            <div aria-hidden="true" className="hero-layer absolute inset-0 translate-x-3 translate-y-3 rounded-[12px] sm:translate-x-5 sm:translate-y-5" />
            <div className="relative rounded-[10px] bg-white/[0.05] p-1.5 ring-1 ring-white/15 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)] backdrop-blur-[2px]">
            <Photo
              base="/images/photos/hero-network-lab"
              widths={[1176, 720]}
              ratioClass="aspect-[16/9] lg:aspect-[5/4]"
              sizes="(min-width: 1024px) 46vw, 100vw"
              priority
              alt="Telecommunications equipment racks and monitoring screens in a network laboratory"
              className="lg:max-h-[420px] object-[30%_50%]"
            />
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="h-[3px] w-full bg-[linear-gradient(90deg,#1565FF_0%,#00B8D4_60%,rgba(0,184,212,0)_100%)]" />
      </section>

      {/* 2. Customer problem and value */}
      <section aria-labelledby="value-title" className="section bg-white">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
            <h2 id="value-title" className="h2 lg:col-span-5">Protect the services that matter most.</h2>
            <p className="lead text-body lg:col-span-7 lg:pt-1">
              Performance-critical applications and conventional network traffic compete for finite radio resources. RANControl is designed to support timely service protection while balancing the wider network&apos;s resource requirements.
            </p>
          </div>
          <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-3 md:gap-10">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon aria-hidden="true" className="h-6 w-6 text-blue" strokeWidth={1.6} />
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-1.5 text-body">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How RANControl works */}
      <section aria-labelledby="how-title" className="section bg-mist">
        <LoopProvider className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 id="how-title" className="h2">From network intelligence to action.</h2>
            <p className="lead mt-4 text-body">A continuous, adaptive control loop designed to translate network observations into intelligent control decisions.</p>
            <div className="mt-6"><LoopStages note={false} /></div>
            <Link href="/technology/" className="mt-6 inline-flex items-center gap-1.5 font-display font-semibold text-blue hover:underline">
              Explore the Technology <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mx-auto w-full max-w-[560px] lg:col-span-7">
            <LoopDiagram />
          </div>
        </LoopProvider>
      </section>

      {/* 4. Application areas */}
      <section aria-labelledby="apps-title" className="section bg-white">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="apps-title" className="h2">Built for performance-critical networks.</h2>
              <p className="mt-2 text-[0.95rem] text-muted">Potential application scenarios, not verified customer deployments.</p>
            </div>
            <Link href="/use-cases/" className="inline-flex items-center gap-1.5 font-display font-semibold text-blue hover:underline">
              View use cases <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {useCases.map((u) => (
              <li key={u.slug}>
                <Photo base={u.image.base} widths={[1200, 720]} alt={u.image.alt} ratio="16/10" />
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{u.title}</h3>
                <p className="mt-1.5 text-[0.97rem] text-body">{u.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Industry engagement */}
      <section aria-labelledby="engage-title" className="bg-navy on-navy">
        <div className="wrap grid gap-8 py-12 sm:py-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 id="engage-title" className="h2 text-white">{site.messaging.partnership}</h2>
            <p className="lead mt-3 text-onnavy">Explore technology integration, use-case validation and industry collaboration with RANControl.</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <ButtonLink href={cta.partnership.href} variant="onNavy" arrow>Discuss a Partnership</ButtonLink>
            <ButtonLink href={contactHref()} variant="onNavyGhost">Contact Our Team</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
