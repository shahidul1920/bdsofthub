# BDSoftHub — Website Content & Design Brief (Single Page)

> Content brief for dev/code agent: This is a **single-page site**. Sections below are in the order they should appear on the page. Use anchor links in the nav (#products, #industries, #process, #faq, #contact) for smooth-scroll navigation since there are no separate pages. A **Brand & UI Guidelines** section is included below — derived from the official logo — so the visual design stays consistent with the brand, not a copy of any reference site's look.

---

## 0. Brand & UI Guidelines

**Brand identity:** BD monogram built from a "B" and "D" merged into one shape, with a `</>` code bracket icon nested inside — reads as "we are the developers." Wordmark: **Bdsofthub**.com. Tagline under the wordmark: **"SOFTWARE DEVELOPMENT FARM"** — use this as the official tagline/positioning line site-wide, not a substitute one.

### Color Palette
Pull directly from the logo's orange-to-red gradient, paired with near-black for contrast and a clean white base:

| Role | Color | Approx. Hex |
|---|---|---|
| Primary gradient start | Warm Orange | `#F7941D` |
| Primary gradient end | Deep Red | `#E31E24` |
| Text / dark UI elements | Charcoal Black | `#1A1A1A` |
| Background | White | `#FFFFFF` |
| Secondary background (sections) | Off-white / light gray | `#F7F7F8` |
| Muted text | Slate Gray | `#5B5B63` |

**Usage rules:**
- Use the **orange→red gradient** for: primary CTA buttons, hover states, icon accents, active nav underline, and small highlight elements (numbers, tags, the word "hub" in headings if echoing the logo). Don't apply the gradient to large background blocks — it's a brand accent, not a wallpaper.
- Use **charcoal black** for body text and most headings (matches the "Bd" and "hub" portions of the wordmark).
- Keep backgrounds mostly white/off-white — the logo reads best on white, and it keeps the orange-red accent feeling energetic rather than overwhelming.
- Avoid pairing the orange-red gradient with unrelated accent colors (blue, green, purple) — keep the palette disciplined to black/white/orange/red so it stays on-brand.

### Typography
The wordmark uses a **bold, geometric, rounded-terminal sans-serif** (visually close to **Poppins Bold**, **Sora Bold**, or **Montserrat ExtraBold**). The tagline uses a **light-weight sans-serif with wide letter-spacing**, all caps.

**Recommended pairing:**
- **Headings (H1–H3):** Poppins or Sora — Bold/ExtraBold weight, tight-ish letter spacing, matches the punchy, rounded feel of the logo.
- **Body text:** Inter or Poppins Regular/Medium — clean and highly readable at small sizes.
- **Eyebrows / tags / labels:** Same body font, uppercase, letter-spacing ~0.1–0.15em, small size — mirrors the "SOFTWARE DEVELOPMENT FARM" tagline treatment. Use this treatment for section eyebrows (e.g., "OUR PRODUCT SUITE") and category tags on cards.

### UI Style Notes
- **Corners:** Rounded, not sharp — the logo's forms are all soft/rounded. Use rounded corners on buttons, cards, and image containers (e.g., 12–16px radius) rather than hard edges.
- **Buttons:** Primary buttons should use the orange→red gradient fill with white text, rounded/pill shape. Secondary buttons: outline in charcoal or a light gray fill.
- **Icons:** Simple, geometric, line or duotone icons — echo the `</>` code-bracket motif where relevant (e.g., in a "Development" step icon or footer mark).
- **Motion:** Subtle — soft fades/slides on scroll, gentle hover lift on cards and buttons. Nothing gimmicky; this is a "dev farm," not a flashy agency site.
- **Overall tone:** Confident, technical, energetic but professional — a working software studio, not a corporate enterprise brand. Slightly warmer and more approachable than a typical "enterprise SaaS" site (the orange-red palette pushes this naturally versus cold blues).
- **Dark mode (optional):** If implementing, background shifts to charcoal (`#1A1A1A`) with white text and the same orange-red gradient for accents — the gradient will pop nicely against dark backgrounds too.

---

## SEO / Meta

- **Page Title:** Bdsofthub | Software Development Farm
- **Meta Description:** Bdsofthub is a software development farm building specialized digital systems — China sourcing automation, shipping logistics, e-commerce, and restaurant operations platforms engineered to run your business.

---

## 1. Navbar

**Logo:** Bdsofthub.com (use provided logo asset, tagline "Software Development Farm" can appear as a small subline under the logo in the navbar or hero — not required in the nav itself if space is tight)

**Nav Links (anchor scroll):**
- Products (#products)
- Industries (#industries)
- Process (#process)
- FAQ (#faq)
- Contact (#contact)

**CTA Button (top-right):** Request a Demo — *(gradient pill button, per UI guidelines above)*

---

## 2. Hero Section

**Eyebrow tag:** Software Development Farm

**Headline (H1):**
# Automate Your Operations. Scale Without Limits.

**Tagline / Sub-headline:**
Bdsofthub builds specialized digital platforms — from automated China sourcing portals and shipping systems to branded e-commerce and restaurant operations software — designed to remove manual work and let your business run itself.

**CTA Buttons:**
- Primary (gradient): Request a Demo
- Secondary (outline): Explore Products

**Trust strip label:** Trusted by growing businesses

*(Placeholder for client logos — swap in once Bdsofthub has its own client list)*

**Stat strip (placeholder counters — update with real numbers before launch):**
- 0+ — Projects Delivered
- 0+ — Business Clients
- 5 — Core Products
- 99.9% — Platform Uptime SLA

---

## 3. Products Section `#products`

**Eyebrow:** Our Product Suite

**Section Heading (H2):**
## Five Specialized Platforms. Zero Generic Templates.

**Section Sub-text:**
Purpose-built software systems designed to automate operations, control supply chains, and scale digital revenue — built for how your business actually works, not a one-size-fits-all theme.

---

### Product 1: 1688 API Sourcing Portal
**Category tag:** China Sourcing Solution

Automate wholesale sourcing directly from China via 1688.com — with real-time price and stock sync, dual China/BD warehouse barcode tracking, and a full reseller CRM.

**Key features:**
- Real-time 1688 price & stock sync
- China & Bangladesh warehouse barcode scanning
- In-warehouse QC & logistics coordination
- Reseller panel with OTP verification

---

### Product 2: Shipping Management System
**Category tag:** Logistics Solution

A complete freight and shipping management platform for international importing — covering everything from sourcing and booking to customs-ready manifests.

**Key features:**
- Full sourcing & booking workflows
- China & BD warehouse logistics coordination
- Self-service client shipment portal
- Dynamic weight & tariff calculator

---

### Product 3: General E-Commerce System
**Category tag:** E-Commerce Solution

A single-vendor e-commerce platform built on Node.js, Next.js, and MongoDB — made for fast-moving retail brands that need conversion, not just a storefront.

**Key features:**
- Unlimited conversion-optimized landing pages
- Abandoned cart recovery
- Pathao & Steadfast courier API integration
- Fraud guard & bulk SMS engine

---

### Product 4: Custom Branded E-Commerce
**Category tag:** Custom Solution

Fully custom e-commerce web applications for established businesses that have outgrown templates and need a platform built entirely around their brand and operations.

**Key features:**
- Bespoke full-stack build (React, Next.js, Node.js, Express, MongoDB)
- Custom motion design & UI engineering
- Enterprise-level scalability
- Third-party logistics & payment gateway integrations

---

### Product 5: Restaurant Chain Management
**Category tag:** Restaurant Solution

An all-in-one operating system for multi-branch restaurants — unifying front-of-house ordering with back-office inventory, finance, and HR.

**Key features:**
- Centralized multi-branch dashboard
- Omnichannel POS billing (dine-in, takeaway, delivery)
- End-to-end kitchen inventory & recipe-based stock control
- Integrated finance & HRM suite

*(Each product card links to a "Learn More" anchor/section or modal — code agent to decide based on single-page structure; could expand as an accordion or modal instead of a separate route. Use rounded cards with a subtle hover-lift, per UI guidelines.)*

---

## 4. Featured Platform Spotlight

**Eyebrow:** Featured Pipeline

**Heading (H2):**
## 1688 API Sourcing — From Product Discovery to Storefront in Minutes

**Body copy:**
Connect directly to China's largest wholesale marketplace. Automate what used to take your team days: product discovery, translation, pricing, and catalog publishing — all in a single seamless workflow.

**Sub-heading:** The Solution
An automated API bridge that syncs product images, specifications, and weight-based shipping rates — with live margin calculations and one-click catalog publishing.

**Pipeline steps (numbered list — consider styling numbers with the gradient accent):**
1. **1688 Product Search** — Live API data pull
2. **Auto Translation Engine** — CN → EN/BN conversion
3. **Margin & Pricing Calculator** — Weight-based cost formulas
4. **Catalog Publishing** — One-click storefront sync
5. **Order → Supplier Bridge** — Automated order routing

**CTA:** View Full Platform Details

---

## 5. Industries Section `#industries`

**Eyebrow:** Targeted Domains

**Heading (H2):**
## Industries We Build For

**Sub-text:**
We don't build generic websites. We build sector-specific platforms configured for your industry's operational patterns, compliance needs, and growth trajectory.

---

### Import & Wholesale
**Tag:** Automation Core

Importers lose thousands of hours manually copying Chinese product details, recalculating exchange rates, and estimating shipping costs. Our automated 1688 API bridge syncs wholesale listings, converts pricing, and enables one-click cart checkouts.

**Core capabilities:**
- Direct 1688 API product feed & automated translation
- Custom RMB-to-local currency markup controls
- Automated freight weight & volume cost calculator
- Supplier rating verification & catalog filtering

---

### Shipping & Freight Logistics
**Tag:** Logistics Ready

Logistics agencies need bulletproof manifest systems that coordinate air and sea cargo across international clearing houses. We build custom cargo management systems tailored to your freight carrier routes.

**Core capabilities:**
- Custom cargo manifest creation & automated PDF generation
- Real-time shipment status tracking for clients
- Customs manifest compliance & warehouse storage logs
- Multi-branch container weight & invoice reconciliation

---

### Restaurant Chains & Hospitality
**Tag:** Zero Latency

Multi-branch restaurants need reliable table ordering with zero-latency kitchen ticket printing. Our POS platform bridges web-based QR table menus directly to thermal kitchen printers over local network connections.

**Core capabilities:**
- Sub-second QR code table menu ordering
- Direct thermal POS kitchen printer bridge
- Real-time central inventory & ingredient stock deduction
- Multi-outlet sales telemetry & cashier audit reports

---

### Retail & Omnichannel E-Commerce
**Tag:** High Conversion

Standard e-commerce templates fall short with large catalogs and high checkout volumes. We deploy custom storefronts with instant cart updates, localized payment gateways, and inventory sync across channels.

**Core capabilities:**
- High-performance custom checkout logic
- Integration with bKash, Nagad, SSLCommerz & Stripe
- Automated stock sync across online and offline branches
- Integrated promo code & volume pricing engine

---

### Manufacturing & Industrial Supply Chains
**Tag:** Industrial Scale

Manufacturers struggle with fragmented spreadsheets for tracking raw materials and finished goods. We build custom ERP platforms that give full visibility over batch production schedules.

**Core capabilities:**
- Raw material stock tracking & reorder alert automation
- Batch manufacturing stage logs & QA checkpoints
- Supplier purchase order generation & invoice matching
- Real-time plant productivity analytics dashboards

---

## 6. Why Choose Bdsofthub

**Eyebrow:** Core Strengths

**Heading (H2):**
## Built for Businesses That Have Outgrown Templates

We don't build simple brochure sites. We engineer secure, automated platforms that reduce operational overhead, integrate with your existing systems, and scale without limits.

**Feature grid (8 items — use simple line/duotone icons per UI guidelines):**

1. **Industry-Optimized Architecture** — Pre-configured database schemas and workflows tailored to your sector, not generic templates.
2. **Enterprise Security Standards** — Decoupled frontend eliminates direct database exposure. HTTPS-only, encrypted APIs, and role-based access control.
3. **Sub-Second Performance** — Server-side rendering, edge caching, and code splitting deliver loading speeds under 1.2 seconds globally.
4. **SEO-First Engineering** — Semantic HTML, structured data, dynamic meta tags, and server-rendered pages for maximum search visibility.
5. **Responsive by Default** — Every component built mobile-first with fluid scaling across phones, tablets, laptops, and 4K displays.
6. **Infinite Scalability** — Serverless deployments that auto-scale to handle traffic spikes without infrastructure management.
7. **ERP & CRM Integration** — Pre-built connectors for inventory systems, billing engines, and internal tools.
8. **Open API Architecture** — RESTful endpoints and webhook hooks for seamless third-party integrations.

---

## 7. Process Section `#process`

**Eyebrow:** Our Process

**Heading (H2):**
## A Proven Process That Turns Ideas Into Working Platforms

We follow a transparent, collaborative, and agile process to deliver high-quality software that drives real business results.

**Steps (consider numbering each step with the gradient accent, echoing the logo's code-bracket motif):**

1. **Requirement Discovery** — We understand your business goals, audience, and requirements in depth.
2. **Planning & Strategy** — We analyze, plan, and create a strategic roadmap tailored to your objectives.
3. **UI/UX Design** — We design intuitive, engaging, and user-focused interfaces that delight users.
4. **Development** — Our team builds clean, scalable, and high-performance solutions.
5. **Testing & QA** — We rigorously test every feature to ensure security, performance, and reliability.
6. **Deployment** — We deploy your platform seamlessly for a smooth, successful launch.
7. **Support & Growth** — We provide ongoing support and continuous improvements to help you grow.

**Stat strip (placeholder — update with real numbers):**
- 98% — On-Time Delivery
- 100% — Quality Commitment
- 0+ — Projects Delivered
- 0+ — Expert Team Members

**CTA:** Let's Build Together →

---

## 8. Tech Stack Strip

**Eyebrow:** Built With Modern Tools

**Heading (H2):**
## Server Components. Decoupled Backends.

Every platform is engineered on a battle-tested stack optimized for security, speed, and developer velocity.

**Stack chips (rounded pill badges, charcoal outline or light-gray fill — save the gradient for CTAs, not decorative chips):**
- Next.js — Server Components & SSR
- Node.js / Express — Backend Engine
- MongoDB — Flexible Data Layer
- Tailwind CSS — Utility-First Styling
- REST APIs — Third-Party Integrations
- Cloudflare — CDN & Edge Protection
- smooth modern ui transition and scroll animation with gsap
---

## 9. FAQ Section `#faq`

**Eyebrow:** Help Center

**Heading (H2):**
## Frequently Asked Questions

**Q: How does the 1688 sourcing platform automate product sourcing?**
A: Our system pulls raw product data (images, specifications, and pricing) directly from 1688.com's API, translates everything automatically, applies your margin rules, and publishes catalog-ready listings in seconds.

**Q: Do you offer flexible pricing for growing businesses?**
A: Yes. Every platform is modular — you can launch with core features and incrementally unlock advanced modules (analytics, multi-warehouse, API access) as your operations scale.

**Q: What security measures protect customer and order data?**
A: We implement zero-trust API architecture, SSL encryption, rate limiting, and automated cloud backups, keeping sensitive systems isolated from public web traffic.

**Q: Is every platform fully mobile responsive?**
A: All components are built mobile-first using fluid grid systems and tested across iOS, Android, tablets, and high-DPI desktop displays.

**Q: What is a typical project timeline?**
A: A general e-commerce build typically takes 3 to 5 weeks. A 1688 sourcing platform or shipping system takes 6 to 8 weeks. Custom builds with multiple integrations typically take 10 to 14 weeks.

**Q: Can restaurant orders print directly to kitchen thermal printers?**
A: Yes. Our restaurant management system integrates directly with ESC/POS thermal printers over local network connections, supporting instant kitchen ticket printing and receipt generation.

**Q: Do you provide hosting and post-launch maintenance?**
A: We deploy to modern cloud infrastructure and offer tiered support packages including uptime monitoring, security patches, and feature iterations.

**Q: Can existing website content be migrated without losing SEO?**
A: Yes. We write custom migration scripts that safely transfer databases, media assets, and URL structures while preserving search rankings through proper redirect mapping.

---

## 10. Final CTA Section

**Eyebrow:** Ready to scale?

**Heading (H2):**
## Let's Build Your Next Digital System

Partner with Bdsofthub, your software development farm, to engineer automated sourcing portals, shipping systems, and e-commerce platforms tailored precisely to your operational workflow.

**CTA Buttons:**
- Primary (gradient): Let's Collaborate
- Secondary (outline): Explore Products

---

## 11. Footer `#contact`

**Company blurb:**
Bdsofthub is a software development farm building specialized digital platforms for growing businesses — automated sourcing portals, shipping systems, and e-commerce solutions engineered for real operational scale.

**Contact:**
- Address: House 20, Road 12, Sector 03, Uttara, Dhaka
- Phone: +880 1711 994608
- Email: contact@redmun.com
- Hours: 11AM – 8PM [Sat – Thu] | Friday [Closed]

> ⚠️ Note: Using the same phone/email/address as instructed. Since Bdsofthub isn't publicly disclosed as a sister company, double-check that any auto-reply/signature text on this shared inbox doesn't reference "Redmun" by name.

**Footer columns:**

*Products*
- 1688 API Sourcing
- Shipping Management
- General E-Commerce
- Custom Branded E-Commerce
- Restaurant Management

*Industries*
- Import & Wholesale
- Shipping & Freight
- Restaurant Chains
- Retail & E-Commerce
- Manufacturing

*Company*
- About
- Process
- FAQ
- Contact

*Legal*
- Privacy Policy
- Terms of Service
- Cookie Settings

**Copyright:** © 2026 Bdsofthub. All rights reserved.

**Social links:** *(placeholder — add Bdsofthub's own social handles once created; do not reuse Redmun's social links)*