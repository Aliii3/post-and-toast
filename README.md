# Post & Toast — UGC Ads & Creator Marketing Agency

Bilingual (English + Arabic RTL) Next.js website for **Post & Toast** (`@postandtoast.ugc`), a Cairo-based UGC Ads & Creator Marketing agency.

## Tech Stack

- **Next.js 15 (App Router)** + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (scroll reveals, wavy ribbon, floating glass navbar, scroll progress, modal & accordion transitions)
- **Lucide React**
- Typography: **Bricolage Grotesque** (display), **Plus Jakarta Sans** (UI/body), **Almarai** (Arabic RTL)

## Routes

- `/` — Home (Editorial Hero, Wavy Marquee Ribbon, Sticker Manifesto, Split Bento, Polaroid "Our Work", Stacked Colorful Packages with Egypt/KSA/Global switcher, Swiss "Why UGC?" 93% Matrix, 5-Step Process, Testimonials, Creator Banner, FAQ, Contact Form)
- `/our-work` — Filterable UGC portfolio & reel preview modal linked to live Instagram Reels
- `/about-us` — About Post & Toast, studio manifesto, creator highlights, Vision & Mission
- `/creator` — For Creators landing page & journey
- `/creators-info` — Creator application form
- `/payment-checkout` — Package selection & business onboarding form
- `/privacy-and-policy`, `/terms-and-conditions`, `/request-received`, `/payment-status`
- API routes: `/api/contact`, `/api/creators`, `/api/checkout`

## Local Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

- Update contact info, WhatsApp number, booking form URL, and social handles in `src/config/brand.ts`.
- Update bilingual copy, packages, reels, testimonials, and FAQs in `src/data/content.ts`.
