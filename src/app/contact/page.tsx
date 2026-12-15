import { Suspense } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { site } from "@/config/site";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Request a demonstration, discuss technology integration or a partnership, or arrange a use-case evaluation with the RANControl team.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <section aria-labelledby="page-title" className="bg-white">
      <div className="wrap grid gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="label">Contact</p>
          <h1 id="page-title" className="h1 mt-4">Talk to the team.</h1>
          <p className="mt-4 text-body">Request a demonstration, discuss integration or a partnership, or tell us about a use case.</p>
          <div className="mt-8 border-t border-line pt-6">
            <p className="text-[0.8rem] font-semibold text-muted">Primary contact</p>
            <p className="mt-1 font-display text-lg font-semibold text-ink">{site.contact.name}</p>
            <p className="text-muted">{site.contact.position}</p>
            <p className="text-muted">{site.contact.institution}</p>
            <a href={`mailto:${site.contact.email}`} className="mt-3 inline-flex items-center gap-2 font-semibold text-blue underline underline-offset-4 [overflow-wrap:anywhere]">
              <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
              {site.contact.email}
            </a>
          </div>
          <div className="mt-6 border-t border-line pt-6">
            <p className="text-[0.8rem] font-semibold text-muted">Project lead</p>
            <p className="mt-1 font-display font-semibold text-ink">
              {site.technologyResearcher.name}, <span className="font-medium text-steel">{site.technologyResearcher.postNominals}</span>
            </p>
            <p className="text-muted">{site.technologyResearcher.role}</p>
            <p className="text-muted">{site.technologyResearcher.institution}</p>
          </div>
          <p className="mt-8 text-[0.88rem] text-muted">
            {site.formEndpoint
              ? "Your enquiry is sent to the RANControl team and used only to respond to you."
              : "The form does not send or store data on this website: it opens your own email app."}{" "}
            See the <Link className="text-blue underline" href="/privacy/">Privacy Policy</Link>.
          </p>
        </div>
        <div className="lg:col-span-8">
          <div className="rounded-[10px] border border-line bg-mist p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-ink">Enquiry form</h2>
            <div className="mt-6">
              <Suspense fallback={<p className="text-muted">Loading the enquiry form…</p>}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
