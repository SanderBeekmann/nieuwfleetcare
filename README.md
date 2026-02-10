# FleetCare Connect

Informatieve en conversiegerichte website voor LEV-vlootbeheerders en bedrijven. Gebouwd met **Next.js 15**, TypeScript en Tailwind CSS.

## Doel

- Overtuigen van de meerwaarde van het FCC-platform
- Bezoekers aanzetten tot contact of app-gebruik

## Starten

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Structuur

- **`app/`** — Routes (Home, Oplossingen, Over ons, Contact, Tevreden klanten, Portal)
- **`components/`** — `ui/` (Button, Card, Container, Section), `layout/` (Header, Footer), `sections/` (per pagina)
- **`content/`** — FAQ en andere content-data
- **`lib/`** — GSAP animatie-utilities (scroll reveal)

## Pagina’s

| Route | Beschrijving |
|-------|--------------|
| `/` | Home — Hero, TrustBar, WhatWeDo, HowItWorks, Benefits, Plans, UseCasePreview, PartnerNetwork, FAQ, ContactInline |
| `/oplossingen` | Oplossingen — Vergelijking, plannen, Enterprise, onboarding, FAQ |
| `/over-ons` | Over ons — Missie, visie, verhaal, waarden, team placeholder |
| `/contact` | Contact — Opties, formulier, redenen, FAQ |
| `/tevreden-klanten` | Tevreden klanten (placeholder) — Cases, industry, testimonials |
| `/portal` | Web portal (placeholder) — Binnenkort beschikbaar |

## Technisch

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS** — rustige styling, veel witruimte
- **GSAP** — scroll-based sectie-animaties
- **SEO** — metadata per pagina, semantische HTML

Zie **prd.md** voor het volledige Product Requirements Document en **STAPPENPLAN.md** voor het uitgevoerde stappenplan.
