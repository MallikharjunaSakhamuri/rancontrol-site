"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AlertCircle, Check, Copy, Mail } from "lucide-react";
import { enquiryTypes, site, type EnquiryKey } from "@/config/site";

type Fields = {
  name: string;
  organisation: string;
  jobTitle: string;
  email: string;
  country: string;
  enquiry: EnquiryKey | "";
  message: string;
  consent: boolean;
};

type Errors = Partial<Record<keyof Fields, string>>;

const MAX_MESSAGE = 1500;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const labels: Record<keyof Fields, string> = {
  name: "Full name",
  organisation: "Organisation",
  jobTitle: "Job title",
  email: "Business email",
  country: "Country",
  enquiry: "Enquiry type",
  message: "Message",
  consent: "Consent",
};

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Enter your full name.";
  if (!f.organisation.trim()) e.organisation = "Enter your organisation.";
  if (!f.jobTitle.trim()) e.jobTitle = "Enter your job title.";
  if (!f.email.trim()) e.email = "Enter your business email address.";
  else if (!EMAIL_RE.test(f.email.trim())) e.email = "Enter an email address in the format name@organisation.com.";
  if (!f.country.trim()) e.country = "Enter your country.";
  if (!f.enquiry) e.enquiry = "Select an enquiry type.";
  if (f.message.trim().length < 20) e.message = "Enter a message of at least 20 characters.";
  else if (f.message.length > MAX_MESSAGE) e.message = `Shorten your message to ${MAX_MESSAGE} characters or fewer.`;
  if (!f.consent) e.consent = "Confirm that we may use your details to respond to this enquiry.";
  return e;
}

function composeText(f: Fields) {
  const type = enquiryTypes.find((t) => t.key === f.enquiry)?.label ?? "";
  return [
    `Enquiry type: ${type}`,
    `Name: ${f.name.trim()}`,
    `Organisation: ${f.organisation.trim()}`,
    `Job title: ${f.jobTitle.trim()}`,
    `Email: ${f.email.trim()}`,
    `Country: ${f.country.trim()}`,
    "",
    f.message.trim(),
  ].join("\n");
}

export function ContactForm() {
  const params = useSearchParams();
  const initial = params.get("enquiry");
  const valid = enquiryTypes.some((t) => t.key === initial) ? (initial as EnquiryKey) : "";

  const [f, setF] = useState<Fields>({ name: "", organisation: "", jobTitle: "", email: "", country: "", enquiry: valid, message: "", consent: false });
  const [errors, setErrors] = useState<Errors>({});
  const [stage, setStage] = useState<"edit" | "ready" | "sending" | "sent" | "failed">("edit");
  const [copied, setCopied] = useState<"idle" | "done" | "error">("idle");
  const summaryRef = useRef<HTMLDivElement>(null);
  const readyRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  // Keep the preselected enquiry type in step with the link that brought the visitor here.
  useEffect(() => {
    if (valid) setF((p) => ({ ...p, enquiry: valid }));
  }, [valid]);

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => {
    setF((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
    if (stage !== "edit") setStage("edit");
  };

  const subject = useMemo(() => {
    const type = enquiryTypes.find((t) => t.key === f.enquiry)?.label ?? "Enquiry";
    return `RANControl enquiry: ${type}${f.organisation.trim() ? `, ${f.organisation.trim()}` : ""}`;
  }, [f.enquiry, f.organisation]);
  const body = composeText(f);
  const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    if (!site.formEndpoint) {
      setStage("ready");
      requestAnimationFrame(() => readyRef.current?.focus());
      return;
    }
    setStage("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...f, enquiryLabel: enquiryTypes.find((t) => t.key === f.enquiry)?.label, subject }),
      });
      setStage(res.ok ? "sent" : "failed");
    } catch {
      setStage("failed");
    }
    requestAnimationFrame(() => readyRef.current?.focus());
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(`To: ${site.contact.email}\nSubject: ${subject}\n\n${body}`);
      setCopied("done");
    } catch {
      setCopied("error");
    }
  }

  const errorList = (Object.keys(errors) as (keyof Fields)[]).filter((k) => errors[k]);
  const field = (k: keyof Fields) => ({
    id: `${uid}-${k}`,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });
  const input =
    "mt-2 block w-full rounded-[6px] border border-[#8C9AB0] bg-white px-3.5 py-3 text-ink placeholder:text-muted/70 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/30 aria-[invalid=true]:border-[#C2261C]";
  const Err = ({ k }: { k: keyof Fields }) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-2 flex items-start gap-1.5 text-[0.9rem] text-[#B42318]">
        <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
        {errors[k]}
      </p>
    ) : null;
  const Label = ({ k, optional = false }: { k: keyof Fields; optional?: boolean }) => (
    <label htmlFor={`${uid}-${k}`} className="font-medium text-ink">
      {labels[k]} {!optional && <span className="text-muted">(required)</span>}
    </label>
  );

  return (
    <div>
      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mb-8 rounded-[8px] border-2 border-[#C2261C] bg-[#FEF3F2] p-5 outline-none">
          <h2 className="font-display text-lg font-semibold text-ink">There {errorList.length === 1 ? "is a problem" : `are ${errorList.length} problems`} with the form</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {errorList.map((k) => (
              <li key={k}><a className="text-[#B42318] underline" href={`#${uid}-${k}`}>{errors[k]}</a></li>
            ))}
          </ul>
        </div>
      )}

      <form noValidate onSubmit={onSubmit} aria-describedby={`${uid}-how`} className="grid gap-6 sm:grid-cols-2">
        <div><Label k="name" /><input {...field("name")} className={input} autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} /><Err k="name" /></div>
        <div><Label k="organisation" /><input {...field("organisation")} className={input} autoComplete="organization" value={f.organisation} onChange={(e) => set("organisation", e.target.value)} /><Err k="organisation" /></div>
        <div><Label k="jobTitle" /><input {...field("jobTitle")} className={input} autoComplete="organization-title" value={f.jobTitle} onChange={(e) => set("jobTitle", e.target.value)} /><Err k="jobTitle" /></div>
        <div><Label k="email" /><input {...field("email")} type="email" inputMode="email" className={input} autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} /><Err k="email" /></div>
        <div><Label k="country" /><input {...field("country")} className={input} autoComplete="country-name" value={f.country} onChange={(e) => set("country", e.target.value)} /><Err k="country" /></div>
        <div>
          <Label k="enquiry" />
          <select {...field("enquiry")} className={`${input} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230A2540%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_14px_center] bg-no-repeat pr-10`} value={f.enquiry} onChange={(e) => set("enquiry", e.target.value as EnquiryKey)}>
            <option value="">Select an enquiry type</option>
            {enquiryTypes.map((t) => <option key={t.key} value={t.key}>{t.label}</option>)}
          </select>
          <Err k="enquiry" />
        </div>
        <div className="sm:col-span-2">
          <Label k="message" />
          <p id={`${uid}-msg-hint`} className="mt-1 text-[0.9rem] text-muted">Tell us about your network, application or the collaboration you have in mind. Please do not include confidential information.</p>
          <textarea
            {...field("message")}
            aria-describedby={[`${uid}-msg-hint`, `${uid}-msg-count`, errors.message ? `${uid}-message-err` : ""].filter(Boolean).join(" ")}
            rows={7}
            maxLength={MAX_MESSAGE}
            className={input}
            value={f.message}
            onChange={(e) => set("message", e.target.value)}
          />
          <p id={`${uid}-msg-count`} className="mt-1 text-right font-mono text-[0.8rem] text-muted">{f.message.length} / {MAX_MESSAGE}</p>
          <Err k="message" />
        </div>
        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input {...field("consent")} type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-blue" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} />
            <label htmlFor={`${uid}-consent`} className="text-[0.95rem] text-body">
              I agree that the RANControl team may use the details I provide to respond to this enquiry, as described in the <Link className="text-blue underline" href="/privacy/">Privacy Policy</Link>. <span className="text-muted">(required)</span>
            </label>
          </div>
          <Err k="consent" />
        </div>
        <div className="sm:col-span-2">
          <p id={`${uid}-how`} className="mb-4 text-[0.92rem] text-muted">
            {site.formEndpoint
              ? "Your enquiry will be sent to the RANControl team."
              : "This website does not send or store form data. When you continue, your enquiry is prepared as an email for you to send from your own email account."}
          </p>
          <button type="submit" disabled={stage === "sending"} className="inline-flex min-h-12 items-center rounded-[6px] bg-blue px-6 font-display font-semibold text-white transition-colors hover:bg-blue-dark disabled:opacity-60">
            {site.formEndpoint ? (stage === "sending" ? "Sending…" : "Send enquiry") : "Prepare enquiry email"}
          </button>
        </div>
      </form>

      <div ref={readyRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {stage === "ready" && (
          <div className="mt-8 rounded-[10px] border-2 border-blue bg-[#F2F6FF] p-6">
            <h2 className="font-display text-xl font-semibold text-ink">Your enquiry is ready to send</h2>
            <p className="mt-2 text-body">
              It has <strong>not</strong> been sent yet. Open it in your email app, check it and send it to{" "}
              <a className="break-all text-blue underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={mailto} className="inline-flex min-h-12 items-center gap-2 rounded-[6px] bg-navy px-5 font-display font-semibold text-white hover:bg-blue">
                <Mail aria-hidden="true" className="h-4 w-4" /> Open in email app
              </a>
              <button type="button" onClick={copy} className="inline-flex min-h-12 items-center gap-2 rounded-[6px] border border-navy/30 bg-white px-5 font-display font-semibold text-navy hover:border-navy">
                {copied === "done" ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
                {copied === "done" ? "Copied" : "Copy enquiry text"}
              </button>
            </div>
            <p className="mt-3 text-[0.9rem] text-muted" role="status">
              {copied === "done" && "The enquiry text, with the address and subject, is on your clipboard."}
              {copied === "error" && `Copying is not available in this browser. Please email ${site.contact.email} directly.`}
            </p>
          </div>
        )}
        {stage === "sent" && (
          <div className="mt-8 rounded-[10px] border-2 border-[#1F7A4D] bg-[#F0FAF4] p-6">
            <h2 className="font-display text-xl font-semibold text-ink">Enquiry received</h2>
            <p className="mt-2 text-body">Thank you. The RANControl team has received your enquiry.</p>
          </div>
        )}
        {stage === "failed" && (
          <div className="mt-8 rounded-[10px] border-2 border-[#C2261C] bg-[#FEF3F2] p-6">
            <h2 className="font-display text-xl font-semibold text-ink">Your enquiry could not be sent</h2>
            <p className="mt-2 text-body">
              Nothing was delivered. Please try again, or email <a className="break-all text-blue underline" href={mailto}>{site.contact.email}</a> directly.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
