# Stappenplan — FleetCare Connect (Next.js)

## Fase 1: Projectopzet

| Stap | Actie | Details |
|------|--------|---------|
| 1.1 | Next.js project aanmaken | `create-next-app` met TypeScript, Tailwind CSS, App Router, ESLint |
| 1.2 | GSAP installeren | `npm install gsap` voor scroll- en page-animaties |
| 1.3 | Mapstructuur | `components/ui`, `components/layout`, `components/sections`, `app/(routes)`, `lib` |

## Fase 2: Basis en design

| Stap | Actie | Details |
|------|--------|---------|
| 2.1 | Globals & design tokens | Rustige kleuren, veel witruimte, typography in `globals.css` |
| 2.2 | Shared UI-componenten | Button, Card, Container, Section (met optionele GSAP scroll-reveal) |
| 2.3 | Layout | Header met nav (Home, Oplossingen, Over ons, Tevreden klanten, Contact), Footer met links en placeholders voor app-knoppen |
| 2.4 | Animatie-utilities | `lib/animations`: scroll-trigger voor secties, zachte fade/slide; wrapper voor page transitions |

## Fase 3: Pagina’s en secties

| Stap | Actie | Details |
|------|--------|---------|
| 3.1 | **Home** | HomeHero, TrustBar, WhatWeDo, HowItWorks, Benefits, Plans, UseCasePreview, PartnerNetwork, FAQ, ContactInline |
| 3.2 | **Oplossingen** | SolutionsHero, PlanComparison, PlanDetails, EnterpriseBlock, ImplementationOverview, SecurityAndReliability, FAQ, ContactInline |
| 3.3 | **Over ons** | AboutHero, MissionVision, AboutCapabilities, OurStory, WhyLEV, Values, TeamPreview, CTA |
| 3.4 | **Contact** | ContactHero, ContactOptions, ContactForm, ReasonToContact, FAQ |
| 3.5 | **Tevreden klanten** | Placeholder-pagina met alle secties (CasesHero, CaseGrid, etc.) |
| 3.6 | **Web portal** | Placeholder-pagina (PortalHero, PortalPreview, CTA) |

## Fase 4: Afronding

| Stap | Actie | Details |
|------|--------|---------|
| 4.1 | SEO | Metadata per pagina (title, description), semantische HTML |
| 4.2 | Responsive | Mobiel-first, breakpoints voor tablet/desktop |
| 4.3 | CTAs & links | Interne links naar Oplossingen/Contact; placeholder voor Download app |

---

**Volgorde uitvoering:** 1.1 → 1.2 → 1.3 → 2.1 → 2.2 → 2.3 → 2.4 → 3.1 t/m 3.6 → 4.1 → 4.2 → 4.3

---

## Uitvoering (afgerond)

- Next.js-project handmatig opgezet (TypeScript, Tailwind, App Router) i.v.m. bestaande bestanden in de map.
- GSAP geïnstalleerd; scroll-animaties in `lib/animations.ts` en `Section`-component.
- Shared UI: Button, Card, Container, Section (met optionele GSAP reveal).
- Header met navigatie (mobiel menu) en Footer met links en app-placeholders.
- Alle pagina’s gebouwd volgens wireframe in prd.md; SEO-metadata toegevoegd.
- Font: Inter (Google) i.p.v. Geist i.v.m. build-waarschuwingen.
