import { Suspense } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { site } from "@/config/site";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Request a demonstration, discuss technology integration or a commercial partnership, or arrange a use-case evaluation with the RANControl team.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <section aria-labelledby="page-title" className="border-b border-line bg-white">
        <div className="wrap pb-16 pt-16 sm:pt-24">
          <h1 id="page-title" className="h1 max-w-[20ch]">Talk to the RANControl team.</h1>
          <p className="lead mt-6 max-w-[60ch] text-body">Request a demonstration, explore integration, discuss a partnership or tell us about a use case you would like to evaluate.</p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="h3 mb-8 text-2xl">Enquiry form</h2>
            <Suspense fallback={<p className="text-muted">Loading the enquiry form…</p>}>
              <ContactForm />
            </Suspense>
          </div>

          <aside aria-labelledby="direct-title" className="lg:col-span-5">
            <div className="rounded-[10px] bg-navy p-7 text-onnavy on-navy lg:sticky lg:top-28">
              <h2 id="direct-title" className="font-display text-xl font-semibold text-white">Email us directly</h2>
              <p className="mt-6 font-display text-lg font-semibold text-white">{site.contact.name}</p>
              <p>{site.contact.position}</p>
              <p>{site.contact.institution}</p>
              <a href={`mailto:${site.contact.email}`} className="mt-5 inline-flex items-center gap-2 break-all font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
                {site.contact.email}
              </a>
              <div className="mt-8 border-t border-white/15 pt-6 text-[0.93rem]">
                <h3 className="font-display font-semibold text-white">How your details are handled</h3>
                <p className="mt-2">
                  {site.formEndpoint
                    ? "Your enquiry is sent to the RANControl team and used only to respond to you."
                    : "The form does not send or store data on this website. Your enquiry reaches us only when you send it by email."}{" "}
                  The site uses no cookies or tracking. See the <Link className="text-white underline" href="/privacy/">Privacy Policy</Link>.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
