# DIV — Next.js 15 (App Router, JavaScript)

Production build of the DIV home page: Server Components by default, Tailwind CSS v4,
next/font, next/image, Metadata API and JSON-LD.

## Install

```bash
npm install
npm run dev
```

## Environment

| Variable | Needed for |
|---|---|
| `RESEND_API_KEY` | Contact and booking emails. Missing in production → the forms return an error (leads never vanish silently). |
| `BOOKING_FROM_EMAIL` | Sender, default `DIV <info@thediv.in>` (domain must be verified in Resend). |
| `OG_SIGNING_KEY` | Any long random string, set for **build and runtime**. Signs the text on `/og` social cards; without it, production serves only the default card. |
| `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Optional. |

## File structure

```
app/
  layout.jsx                 root layout, font variables, base metadata, skip link
  page.jsx                   home route — static `metadata` export + section composition
  fonts.js                   next/font: Instrument Sans / Serif, IBM Plex Mono
  globals.css                Tailwind v4 @theme tokens, keyframes, base layer
  sitemap.js                 /sitemap.xml
  robots.js                  /robots.txt
components/
  layout/Navbar.jsx          "use client" — mobile disclosure; glassmorphism rail
  layout/SiteFooter.jsx      server
  seo/StructuredData.jsx     Organization + Service + WebSite JSON-LD (@graph)
  sections/HeroSection.jsx   <h1>, LCP image (priority)
  sections/HowItWorksSection.jsx
  sections/PlatformSection.jsx
  sections/PillarsSection.jsx
  sections/LookInsideSection.jsx   "use client" — product tabs, search, sort, filters
  sections/ProductsSection.jsx
  sections/EngagementsSection.jsx
  sections/FaqSection.jsx    "use client" — accordion
  sections/ContactSection.jsx
  ui/PillButton.jsx          pill CTA + rotating arrow chip (server, CSS-only hover)
  ui/Eyebrow.jsx  ui/ArrowIcon.jsx  ui/Serif.jsx
lib/
  siteConfig.js              NAP, canonical URL, social profiles
  content.js                 nav, steps, pillars, products, plans, FAQ, footer
  shots.js                   demo datasets for the "Look inside" browser
public/images/               see below
```

## Required assets (`public/`)

| Path | Notes |
| --- | --- |
| `images/hero-managed-software-development-india.jpg` | LCP hero, ≥2400px wide |
| `images/platform-hills.jpg`, `images/platform-engineer.jpg` | platform panel |
| `images/pillars/pillar-1..3.jpg` | 4:3 |
| `images/steps/step-1..5.jpg` | 1:1 |
| `images/mobile-dusk.jpg`, `images/shots/samadhan-app.png`, `images/shots/samadhan-app-list.png` | mobile band |
| `images/engagements-hills.jpg`, `images/contact-first-light.jpg` | closing sections |
| `images/og-div-managed-software-development-india.jpg` | 1200×630 |
| `images/div-logo.png`, `favicon.ico`, `apple-touch-icon.png` | brand |

## SEO notes

- Primary keyword *Managed Software Development Services India* sits in the `<title>`,
  meta description, OG title, the `Service` schema `name`, and the H1's supporting copy
  (the H1 itself stays the brand line — there is exactly one `<h1>` on the page).
- `metadataBase` + `alternates.canonical` emit an absolute canonical.
- JSON-LD is one `@graph` so `Organization`, `Service` and `WebSite` cross-reference by `@id`;
  `areaServed` and `PostalAddress` carry the geographic signal, `hasOfferCatalog` enumerates
  the thirteen products as services.
- Contact policy: the site publishes only `info@thediv.in`. No phone number, WhatsApp or street
  address appears anywhere (schema included); location is city-level (Noida, Uttar Pradesh).

## Core Web Vitals

- Hero image: `fill` + `priority` + `fetchPriority="high"` + `sizes="100vw"`; every other
  image is lazy by default with explicit `sizes`.
- `next/font` self-hosts all three families and reserves fallback metrics — no FOUT shift.
- Client JS is limited to three components (Navbar, LookInside, Faq); hover, focus and the
  marquee are CSS-only.
- Decorative animations collapse under `prefers-reduced-motion`.

## Accessibility

- Skip link, single H1, sequential heading levels, `aria-label` on icon-only and ambiguous
  controls, `aria-expanded`/`aria-controls` on the mobile menu and FAQ, `aria-sort` on table
  headers, `aria-pressed` on filter chips, `role="img"` + labels on data graphics.
- Body copy on dark grounds is white at ≥0.9 alpha over a ≥0.42 scrim to hold 4.5:1.


## Inner pages (added)

| Route | Source |
|---|---|
| /services | app/services/page.jsx |
| /cloud-native-deployments, /api-backend-development, /microservices-architecture, /database-integration | app/[service]/page.jsx + lib/services.js |
| /work, /work/[slug] | app/work + lib/caseStudies.js |
| /about | app/about/page.jsx |
| /contact | app/contact/page.jsx + components/contact/ContactForm.jsx + app/api/contact/route.js |
| /sla, /privacy, /terms | app/{sla,privacy,terms}/page.jsx + lib/legal.js |

Before launch:
- **Legal review.** lib/legal.js is a draft for Indian law (DPDP Act 2023, IT Act 2000). Set `draft: false` after counsel signs off (the draft notice only shows in dev).
- **Contact details.** lib/siteConfig.js publishes the email only; do not add a phone number or street address back.
- **Founder portrait:** public/images/team/harsh-jha.jpg, then swap the initials block in app/about/page.jsx.

## Images pulled from the live repo (administrator-cpu/DIV)
- public/images/div-logo.png — brand logo (used by navbar, footer, schema). div-logo.webp is the original 256px square version.
- public/images/products/connect-crm-dashboard.webp, samadhan-helpdesk.webp, bahikhata-ledger-app.webp — product login/landing screenshots, for product pages or OG cards.
- app/favicon.ico — live favicon.
All other homepage images were downloaded from the live thediv.in into public/images/ with the same names. Still missing: public/images/team/harsh-jha-founder-div.jpg (founder portrait, used on /about).
