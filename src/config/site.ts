/**
 * Central site configuration: brand, messaging, contact, domain, SEO, social links,
 * institutional attribution and copyright. Change values here, not in page components.
 *
 * Rule: nothing here may be invented. Leave a value null until it is confirmed.
 */

/** Sub-path when the site is served from a folder (for example a GitHub Pages project site). Empty for a custom domain. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a file in /public with the deployment base path. */
export const asset = (path: string) => `${basePath}${path}`;

/**
 * Production domain. Not yet selected, so it is supplied at build time
 * (NEXT_PUBLIC_SITE_URL, for example https://www.example.com). When it is absent, canonical links,
 * absolute Open Graph URLs and sitemap entries are omitted rather than pointing at a guessed address.
 */
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/+$/, "") || null;

export const site = {
  name: "RANControl",
  url: siteUrl as string | null,

  /**
   * Draft stage: search engines are asked not to index the site (robots.txt and meta robots).
   * Set NEXT_PUBLIC_INDEXABLE=true only after publication has been approved.
   */
  indexable: process.env.NEXT_PUBLIC_INDEXABLE === "true",

  messaging: {
    tagline: "Intelligent RAN control. Proactive service assurance.",
    positioning: "Adaptive RAN intelligence software for the Open RAN ecosystem.",
    valueProposition:
      "RANControl brings adaptive intelligence to Open RAN, helping networks anticipate service degradation, protect performance-critical applications and optimise network resource allocation.",
    customer: "Anticipate degradation. Protect critical services. Optimise network resources.",
    philosophy: "Monitor. Assess. Decide. Act. Learn.",
    partnership: "Building more intelligent wireless networks.",
  },

  /** Confirmed contact details. Do not add addresses, telephone numbers or profiles that have not been confirmed. */
  contact: {
    name: "Dr. MallikharjunaRao Sakhamuri",
    position: "Postdoctoral Researcher",
    institution: "Atlantic Technological University, Ireland",
    email: "mallikharjunarao.sakhamuri@atu.ie",
  },

  /**
   * Public team profiles. Only confirmed people appear here; more can be added once approved.
   * Photographs are optional and are shown only when supplied.
   */
  /** Project lead, as stated by the project (Dec 2026). No email or profile link until one is supplied. */
  technologyResearcher: {
    name: "Dr. Shagufta Henna",
    postNominals: "SFHEA, SMIEEE",
    role: "Technology Researcher (TR)",
    institution: "Atlantic Technological University, Ireland",
  },

  team: [
    {
      name: "Dr. MallikharjunaRao Sakhamuri",
      position: "Postdoctoral Researcher",
      institution: "Atlantic Technological University, Ireland",
      email: "mallikharjunarao.sakhamuri@atu.ie",
      photo: null as string | null,
    },
  ],

  /**
   * Optional enquiry endpoint that accepts a JSON POST (for example an institution-approved form handler).
   * While null, the contact form prepares the enquiry for the visitor's own email app; the website
   * itself never transmits or stores form data.
   */
  formEndpoint: (process.env.NEXT_PUBLIC_FORM_ENDPOINT || null) as string | null,

  /** Social profiles: add only verified URLs. */
  social: {
    linkedin: null as string | null,
  },

  /** Institutional attribution (subject to institutional approval). Shown on the About page and in the footer only. */
  institution: {
    name: "Atlantic Technological University",
    country: "Ireland",
    url: "https://www.atu.ie/",
    statement:
      "RANControl is a research-driven telecommunications innovation developed at Atlantic Technological University, Ireland, with a focus on intelligent RAN control and proactive service assurance.",
  },

  copyright: {
    holder: "Atlantic Technological University",
  },

  /** Funding acknowledgement (approved one-pager; ARC Hub communication requirements). */
  funding: {
    supportLine: "RANControl is supported by Research Ireland through ARC Hub for ICT.",
    statementEn:
      "The ARC Hub for ICT is co-funded by the Government of Ireland and the European Union through the ERDF Southern, Eastern & Midland Regional Programme 2021-2027.",
    statementGa:
      "Tá ARC Hub for ICT arna chomhchistiú ag Rialtas na hÉireann agus ag an Aontas Eorpach trí Chlár Réigiúnach an Deiscirt, an Oirthir agus Lár na Tíre 2021-27 de chuid CFRE.",
    links: [
      { label: "ARC Hub for ICT", href: "https://ict.archub.ie/" },
      { label: "Research Ireland ARC Hub Programme", href: "https://www.researchireland.ie/funded-research/arc-hub-programme/" },
      { label: "Southern, Eastern & Midland Regional Programme 2021-2027", href: "https://southernassembly.ie/erdf/regional-programme-21-27/" },
    ],
  },

  dataProtection: {
    officerEmail: "dataprotection@atu.ie",
    policyUrl: "https://www.atu.ie/data-protection",
    regulatorUrl: "https://www.dataprotection.ie/",
  },
} as const;

export const nav = [
  { label: "Technology", href: "/technology/" },
  { label: "Use Cases", href: "/use-cases/" },
  { label: "Partnerships", href: "/partnerships/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
] as const;

/** Enquiry types; the key is used in contact links, e.g. /contact/?enquiry=demo */
export const enquiryTypes = [
  { key: "demo", label: "Request a demonstration" },
  { key: "integration", label: "Technology integration" },
  { key: "partnership", label: "Commercial partnership" },
  { key: "use-case", label: "Use-case evaluation" },
  { key: "research", label: "Research collaboration" },
  { key: "general", label: "General enquiry" },
] as const;

export type EnquiryKey = (typeof enquiryTypes)[number]["key"];

export const contactHref = (key?: EnquiryKey) => (key ? `/contact/?enquiry=${key}` : "/contact/");

export const cta = {
  /** Primary site-wide call to action. "Request a demonstration" remains an enquiry type in the form. */
  contactUs: { label: "Contact us", href: contactHref() },
  demo: { label: "Request a demonstration", href: contactHref("demo") },
  partnership: { label: "Discuss a partnership", href: contactHref("partnership") },
  contact: { label: "Contact our team", href: contactHref() },
  technology: { label: "Explore the technology", href: "/technology/" },
} as const;
