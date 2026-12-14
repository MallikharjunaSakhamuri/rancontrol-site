import Link from "next/link";
import { asset, nav, site } from "@/config/site";
import { CurrentYear } from "@/components/layout/CurrentYear";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="wrap grid gap-10 py-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link href="/" aria-label="RANControl home" className="inline-block">
            <img src={asset("/brand/rancontrol-logo-480.png")} width={480} height={160} alt="RANControl" className="h-[48px] w-auto" />
          </Link>
          <p className="mt-4 max-w-[44ch] text-[0.95rem] text-body">{site.messaging.positioning}</p>
          <p className="mt-3 max-w-[50ch] text-[0.9rem] text-muted">{site.institution.statement}</p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-[1fr_1fr_1.7fr] lg:col-span-7">
          <div>
            <h2 className="font-display text-sm font-semibold text-ink">Product</h2>
            <ul className="mt-4 space-y-3 text-[0.95rem]">
              <li><Link className="text-muted hover:text-blue" href="/technology/">Technology</Link></li>
              <li><Link className="text-muted hover:text-blue" href="/use-cases/">Use Cases</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-sm font-semibold text-ink">Engage</h2>
            <ul className="mt-4 space-y-3 text-[0.95rem]">
              {nav.filter((n) => ["/partnerships/", "/about/", "/contact/"].includes(n.href)).map((n) => (
                <li key={n.href}><Link className="text-muted hover:text-blue" href={n.href}>{n.label}</Link></li>
              ))}
              {site.social.linkedin && (
                <li><a className="text-muted hover:text-blue" href={site.social.linkedin}>LinkedIn</a></li>
              )}
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h2 className="font-display text-sm font-semibold text-ink">Contact</h2>
            <ul className="mt-4 space-y-3 text-[0.95rem]">
              <li><a className="text-blue [overflow-wrap:anywhere] hover:underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>
              <li><Link className="text-muted hover:text-blue" href="/privacy/">Privacy Policy</Link></li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="border-t border-line bg-mist">
        <div className="wrap grid gap-5 py-7 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 lg:col-span-5">
            <img src={asset("/brand/atu-logo.png")} width={241} height={151} alt="Atlantic Technological University, Ollscoil Teicneolaíochta an Atlantaigh" className="h-[60px] w-auto mix-blend-multiply" />
            <img src={asset("/brand/arc-hub-for-ict-logo.png")} width={235} height={176} alt="ARC Hub for ICT" className="h-12 w-auto mix-blend-multiply" />
            <img src={asset("/brand/research-ireland-logo.png")} width={372} height={76} alt="Taighde Éireann, Research Ireland" className="h-7 w-auto mix-blend-multiply" />
          </div>
          <div className="space-y-2 text-[0.82rem] leading-relaxed text-muted lg:col-span-7">
            <p>{site.funding.supportLine} {site.funding.statementEn}</p>
            <p lang="ga">{site.funding.statementGa}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 pt-1">
              {site.funding.links.map((l) => (
                <li key={l.href}><a className="text-blue underline-offset-2 hover:underline" href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="wrap flex flex-wrap justify-between gap-3 border-t border-line py-5 text-[0.82rem] text-muted">
          <p>© <CurrentYear /> {site.copyright.holder}. All rights reserved.</p>
          
        </div>
      </div>
    </footer>
  );
}
