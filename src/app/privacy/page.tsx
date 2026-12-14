import { site } from "@/config/site";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How the RANControl website handles personal information: no cookies, no analytics, and enquiries handled only to respond to you.",
  path: "/privacy/",
});

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-12 font-display text-2xl font-bold text-ink">{children}</h2>;
}

export default function PrivacyPage() {
  return (
    <section aria-labelledby="page-title" className="bg-white">
      <div className="wrap max-w-[52rem] py-16 sm:py-20">
        <h1 id="page-title" className="h1">Privacy Policy</h1>
        <p className="lead mt-6 text-body">This website is designed to collect as little personal information as possible.</p>

        <H>No cookies, analytics or tracking</H>
        <p className="mt-4 text-body">This website does not set cookies, does not use analytics or advertising services and does not include third-party tracking scripts. Fonts and images are served from the website itself, so visiting a page does not send your information to font or content providers.</p>

        <H>Hosting</H>
        <p className="mt-4 text-body">Like any website, the hosting provider that serves these pages may process technical information, such as your IP address and browser details, in server logs to deliver and secure the service. The website itself does not record this information.</p>

        <H>Enquiries</H>
        {site.formEndpoint ? (
          <p className="mt-4 text-body">When you submit the enquiry form, the details you enter are sent to the RANControl team so that we can respond to you.</p>
        ) : (
          <p className="mt-4 text-body">The enquiry form does not transmit or store anything. When you choose to continue, your browser prepares an email that you send from your own email account. Nothing reaches us unless you send that email.</p>
        )}
        <p className="mt-4 text-body">
          When you contact us, we use your name, organisation, job title, email address, country and message only to respond to your enquiry and to continue any discussion you request. We do not use them for marketing and do not share them outside the RANControl team at {site.institution.name} except where needed to respond to you. Enquiries are retained only as long as needed for that purpose.
        </p>
        <p className="mt-4 text-body">Please do not include confidential or sensitive personal information in an enquiry.</p>

        <H>Your rights</H>
        <p className="mt-4 text-body">
          Under the General Data Protection Regulation you can ask for access to, correction of or deletion of your personal data, and you can object to its processing. To make a request about an enquiry, email{" "}
          <a className="text-blue underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>. Questions about data protection at {site.institution.name} can be sent to its Data Protection Officer at{" "}
          <a className="text-blue underline" href={`mailto:${site.dataProtection.officerEmail}`}>{site.dataProtection.officerEmail}</a> (see <a className="text-blue underline" href={site.dataProtection.policyUrl}>{site.institution.name} data protection</a>). You also have the right to lodge a complaint with the <a className="text-blue underline" href={site.dataProtection.regulatorUrl}>Data Protection Commission</a>.
        </p>

        <H>Changes</H>
        <p className="mt-4 text-body">If the way this website handles information changes, for example if an enquiry service is added, this policy will be updated before the change takes effect.</p>
      </div>
    </section>
  );
}
