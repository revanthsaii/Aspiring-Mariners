# Aspiring Mariners — Official Career Guidance & Admission Assistance Platform

> **Brand Line:** "Navigate Your Future. Build Your Career at Sea."  
> **Visual Direction:** Organic Minimalism, Typography First.  
> **South India Advisory Desk:** Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana (Equal Priority).

---

## 1. Overview & Architecture

Aspiring Mariners is a single-page scrolling web application engineered for high-intent Merchant Navy candidates (Class 10–12, 12th-pass, droppers, diploma holders, graduates) and their parents. It prioritises maximum legibility, generous whitespace, organic minimalism, transparent advice, and genuine WhatsApp candidate feedback.

### Key Architectural Decisions
- **Framework:** Next.js 14 (App Router) with TypeScript and Tailwind CSS.
- **Visual Rhythm:** Alternating white (`#FFFFFF`) and off-white (`#F4F7F9`) section backgrounds for comfortable visual cadence. Maximum content width: 1120px. Text reading columns: 60–70 characters (`max-w-prose`).
- **Typography Pairing:** Refined display serif (`Playfair Display`) paired with clean, accessible sans-serif (`DM Sans`) for body and interface elements. Base body size is 18px with a 1.65 line height.
- **Strict Imagery Rules:** Zero photography, stock imagery, AI generation, ship/ocean/compass illustrations, or decorative icons. The **only** images permitted on the site are genuine WhatsApp feedback screenshots within the Testimonials section.
- **Database & Data Layer:** PostgreSQL with Prisma ORM (`prisma/schema.prisma`). Includes safe fallbacks for seamless local preview even before a live database connection is configured.
- **Transactional Notifications:** Nodemailer SMTP transport with template formatting, business notification routing, and adapter stubs for modern transactional email providers (e.g. Resend).
- **Security & Spam Protection:** Server-side Zod validation, token bucket rate limiting (5 req/min/IP), and automated bot honeypots on all enquiry and subscription endpoints.

---

## 2. Page Structure (Strict Sequence)

The website follows the exact sequential structure mandated by the design brief:

1. **Sticky Minimalist Header:** Logo placeholder (`/assets/logo.svg`), navigation links with scroll highlighting, smooth scrolling with `scroll-margin-top` offset, accessible mobile drawer, and persistent "Enquire Now" CTA.
2. **Hero:** Large serif headline, supporting line, small eyebrow label, and dual CTAs ("Explore Career Pathways" and "Enquire Now").
3. **About Us:** Introduction, business-approved placeholders, and clean Vision & Mission statement cards.
4. **Career Pathways (Launch Pathways ONLY):** 
   - 1. Diploma in Nautical Science (DNS)
   - 2. B.Sc. Nautical Science
   - 3. B.Tech Marine Engineering
   *(Pre-selects pathway in enquiry form upon clicking CTA button).*
5. **Our Services:** 11 comprehensive guidance services with single-sentence descriptions and expanded Indian Maritime University Common Entrance Test (IMU-CET) acronym.
6. **Sponsorship Guidance:** Transparent explanation of sponsorship agreements and preparation requirements, featuring the mandatory disclaimer callout.
7. **How It Works:** 5-step numbered stepper with large numerals and zero outcome guarantees.
8. **Why Choose Us:** 4 verified strengths highlighting transparent, one-to-one guidance.
9. **Student Testimonials:** The exclusive image section of the site, presenting genuine WhatsApp screenshots with neutral dashed placeholders, keyboard-operable swipe/lightbox viewer, and privacy blur notice.
10. **FAQs:** Accessible accordion with full keyboard navigation and ARIA attributes covering 6 core topics.
11. **Student Enquiry Form:** Full Name, Phone Number (Indian mobile validation), Interested Career Pathway select dropdown, honeypot, inline errors, and error summary focus.
12. **Email Newsletter:** Single email field with unchecked consent checkbox, timestamp storage, and automated unsubscribe route.
13. **Contact & Footer:** Contact details displayed strictly in **plain text** (no `tel:` links, no `wa.me` links, no WhatsApp buttons per strict brief rules), social links, and links to 4 legal draft pages.

---

## 3. Environment Variables & Setup

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `SITE_URL` | Canonical site URL (for sitemaps, Open Graph, unsubscribe links) | `http://localhost:3000` |
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/aspiring_mariners?schema=public` |
| `BUSINESS_NOTIFICATION_EMAIL` | Official inbox receiving new student enquiries | `admissions@aspiringmariners.com` |
| `EMAIL_SERVER_HOST` | SMTP server host | `smtp.example.com` |
| `EMAIL_SERVER_PORT` | SMTP port | `587` |
| `EMAIL_SERVER_USER` | SMTP username | `apikey` |
| `EMAIL_SERVER_PASSWORD` | SMTP password | `secret-smtp-password` |
| `EMAIL_FROM_ADDRESS` | Outgoing notification email sender | `Aspiring Mariners <no-reply@aspiringmariners.com>` |
| `EMAIL_API_KEY` | Optional third-party transactional email API key | `""` |
| `NEWSLETTER_PROVIDER_KEY` | Optional third-party newsletter marketing API key | `""` |

---

## 4. Installation & Local Development

### Prerequisites
- Node.js 18+ (tested on Node.js 20 & 26)
- npm or pnpm

### Steps

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Generate Prisma Client:**
   ```bash
   npm run prisma:generate
   ```

3. **Push Database Schema (when PostgreSQL is running):**
   ```bash
   npm run prisma:push
   ```
   *(Note: If running without a database, the application will automatically activate its internal fallback store for development review).*

4. **Start Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for Production:**
   ```bash
   npm run build
   npm start
   ```

---

## 5. API Endpoints

- `POST /api/enquiry`: Receives student lead submissions. Validates Indian phone numbers, checks honeypots, rate-limits requests, persists records to the database, and sends notification emails.
- `POST /api/newsletter`: Validates email and explicit user consent, logs subscription timestamp, and calls the newsletter marketing adapter.
- `GET /api/unsubscribe?token=<token>`: Validates user unsubscribe tokens and marks the subscriber as unsubscribed.

---

## 6. Accessibility & Performance Benchmarks

- **WCAG 2.2 AA Conformance:** Full keyboard navigation, logical heading hierarchy (`h1` through `h4`), visible `focus-visible` rings (2.5px outline with 3px offset), semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<dialog>`), and off-screen skip link.
- **High Contrast:** Primary Navy (`#102C46`) achieves 13.5:1 contrast against White, Slate (`#1F2D3A`) achieves 11.8:1, and Off-White (`#F4F7F9`) achieves 10.8:1, substantially exceeding the 4.5:1 WCAG AA threshold.
- **Motion Reduction:** All transitions and IntersectionObserver scroll effects respect `prefers-reduced-motion: reduce`.
