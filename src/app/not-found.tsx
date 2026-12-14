import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="bg-white">
      <div className="wrap py-24 sm:py-32">
        <p className="font-display font-semibold text-muted">Error 404</p>
        <h1 id="nf-title" className="h1 mt-4">This page could not be found.</h1>
        <p className="lead mt-5 max-w-[50ch] text-body">The address may be mistyped, or the page may have moved.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <ButtonLink href="/contact/" variant="secondary">Contact the team</ButtonLink>
        </div>
      </div>
    </section>
  );
}
