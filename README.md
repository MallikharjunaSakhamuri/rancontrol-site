# RANControl website

Commercially oriented product website for **RANControl**: *Intelligent RAN control. Proactive service assurance.*

Status: **draft, not for publication** until approved by the ATU Technology Transfer Office, the PI and ARC Hub for ICT. Search engines are blocked by default.

## Local development

Requirements: Node.js 20 or later (tested with Node 22) and npm.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export to ./out
npm run start        # serve ./out locally (npx serve)
npm run lint         # TypeScript check
```

## Configuration

Everything that may change lives in **`src/config/site.ts`**: brand messaging, contact details, production domain, canonical URLs, SEO defaults, social links, institutional attribution, copyright, funding acknowledgement and enquiry types. Content lists live in `src/content/`. Design tokens (colours, fonts) live in `src/app/globals.css`.

Build-time settings (see `.env.example`):

| Variable | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production URL, no trailing slash. Enables canonical links, absolute Open Graph URLs and the sitemap. | unset (domain not yet chosen) |
| `NEXT_PUBLIC_BASE_PATH` | Sub-path when served from a folder, e.g. `/rancontrol-site` | empty |
| `NEXT_PUBLIC_INDEXABLE` | `true` allows indexing (robots.txt, meta robots, sitemap link) | `false` |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Optional URL accepting a JSON POST of an enquiry | unset |

No domain is hard-coded. Until `NEXT_PUBLIC_SITE_URL` is set, the site omits canonical and absolute Open Graph URLs rather than pointing at a guessed address.

## Production deployment

`npm run build` produces a fully static site in `out/` that any static host can serve (GitHub Pages, Netlify, Cloudflare Pages, an institutional web server). There are no server functions, databases, cookies or paid services.

**Custom domain (recommended):**
```bash
NEXT_PUBLIC_SITE_URL=https://www.your-domain.example NEXT_PUBLIC_INDEXABLE=true npm run build
```
Upload `out/` to the host and point the domain at it. On GitHub Pages, also add `public/CNAME` containing the domain.

**GitHub Pages project site** (`https://<user>.github.io/rancontrol-site/`):
1. Repository Settings › Pages › Source: **GitHub Actions**.
2. Actions › *Deploy to GitHub Pages* › **Run workflow** (base path `/rancontrol-site`).

The workflow (`.github/workflows/deploy-pages.yml`) runs **only when started manually**, never on push, so committing does not publish anything.

## Contact form

Without `NEXT_PUBLIC_FORM_ENDPOINT`, the form validates the enquiry and then prepares an email for the visitor to send from their own email app (with a copy-to-clipboard fallback). It states clearly that nothing has been sent, and the website never transmits or stores form data. The submit button reads "Open email to send enquiry". The contact email address is also shown directly on the Contact, Technology and About pages and in the footer.

With an endpoint configured, the form POSTs JSON and reports success **only** on a 2xx response; on failure it says nothing was delivered and offers the email address. Any endpoint must be approved for GDPR purposes and the Privacy Policy updated before use.

## Project architecture

```
src/
  app/                      pages (App Router, static export)
    page.tsx                Home: narrative from problem to call to action
    technology/ use-cases/ partnerships/ about/ contact/ privacy/
    layout.tsx              fonts, metadata, header, footer, skip link
    robots.ts sitemap.ts    draft-aware SEO files
    globals.css             design tokens (Tailwind v4 @theme)
  config/site.ts            central configuration
  config/metadata.ts        per-page SEO and Open Graph
  content/                  use cases, loop stages, partner content
  components/
    layout/                 Header (responsive menu), Footer, CurrentYear
    ui/                     Button, Section, PageHero
    sections/               CtaBand
    ui/Photo.tsx            responsive WebP photographs (lazy below the fold)
    diagrams/               LoopDiagram + LoopStages (five-stage SVG loop), ArchitectureDiagram (O-RAN placement)
    contact/ContactForm.tsx accessible enquiry form
public/brand/               logo, favicon, Open Graph image, funder logos
public/images/use-cases/    licensed photographs (none yet)
```

Stack: Next.js 16 (static export), React 19, TypeScript, Tailwind CSS 4, Lucide icons. Fonts are self-hosted through Fontsource, so no requests go to Google.

Adding approved results later: add a section component in `src/components/sections/` and place it on the relevant page; the layout system does not need to change.

## Asset sources

| Asset | Source | Notes |
|---|---|---|
| `rancontrol-logo.png` | RANControl logo supplied by the project | Used unmodified; `-480` and `-960` are resized copies only |
| Favicon and app icons | Cropped from the supplied logo (tower and signal) | No recolouring |
| `og-image.png` | Generated from the supplied logo and approved tagline | 1200 × 630 |
| `arc-hub-for-ict-logo.png`, `research-ireland-logo.png` | Extracted from the approved RANControl one-pager | Low resolution: replace with official files |
| Architecture diagram, cell-grid pattern | Built in HTML/CSS/SVG for this site | No generated images or charts |
| Five-stage loop diagram | SVG redrawn for this site from the project's loop illustration | Logo at centre; Lucide line icons |
| `images/photos/hero-network-lab-*.webp` | Supplied by the project (Modern_Telecom_Network_Lab.png) | Source and licence to be confirmed; appears to be a generated image, so it must not be presented as a RANControl installation |
| `images/photos/industrial-automation-robotics-*.webp` | Supplied by the project | Source and licence to be confirmed; shows third-party (KUKA) logos on the robots |
| `images/photos/private-5g-enterprise-*.webp` | Supplied by the project | Source and licence to be confirmed (appears to be a stock photograph) |
| `images/photos/mixed-service-mobile-*.webp` | Supplied by the project | Source and licence to be confirmed; appears to be a generated image |
| Fonts | Manrope, Inter, IBM Plex Mono via Fontsource | SIL Open Font License 1.1 |
| Icons | Lucide | ISC licence |

The ATU logo is deliberately not used (no approved asset or permission).

## Outstanding before public deployment

1. **Approvals:** ATU TTO (public disclosure and IP), the PI, ARC Hub for ICT (send to arc@researchireland.ie), and ATU approval of the institutional attribution statement.
2. **Production domain:** choose it, then build with `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_INDEXABLE=true`.
3. **Funder logos:** obtain official high-resolution ARC Hub for ICT and Research Ireland files, and confirm with ARC Hub whether the full funder strip (EU, Government of Ireland, Southern Regional Assembly, Research Ireland) is required and where it must appear.
4. **Photographs:** confirm the source and licence of each supplied photograph (table above). Replace the robotics image, or obtain permission, because it shows KUKA logos. Do not describe any photograph as a RANControl deployment or laboratory.
5. **LinkedIn:** set `site.social.linkedin` once the page exists.
6. **Additional team members:** add confirmed profiles to `site.team`.
7. **Enquiry endpoint (optional):** only an institution-approved service; update the Privacy Policy first.
8. **Copyright holder:** confirm `site.copyright.holder` (currently Atlantic Technological University).
