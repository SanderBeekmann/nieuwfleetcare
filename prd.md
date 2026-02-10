# Product Requirements Document — FleetCare Connect

**Versie:** 1.0  
**Datum:** 10 februari 2025  
**Stack:** Next.js (latest)

---

## 1. Doel van het platform

**FleetCare Connect** is een informatieve en conversiegerichte website die:

- LEV-vlootbeheerders en bedrijven **overtuigt** van de meerwaarde van het FCC-platform
- Bezoekers **aanzet tot actie**: contact opnemen of de app gaan gebruiken

Het platform is dus zowel informatief (uitleg, oplossingen, abonnementen) als gericht op conversie (contact, app-gebruik).

---

## 2. Doelgroep

| Type | Beschrijving |
|------|--------------|
| **Fleet owners** | Zakelijke gebruikers met LEV-voertuigen |
| **Servicepartners** | Partijen die LEV-vloten onderhouden of beheren |
| **Bedrijven** | Organisaties die downtime willen minimaliseren |

Gemeenschappelijke behoefte: **betrouwbaar vlootbeheer** en **minimale uitvaltijd** van LEV’s.

---

## 3. Kernfunctionaliteiten

| # | Functionaliteit | Toelichting |
|---|-----------------|-------------|
| 1 | **Duidelijke presentatie van oplossingen en abonnementen** | Overzichtelijke weergave van wat FCC biedt en welke abonnementen er zijn |
| 2 | **Conversiegerichte call-to-actions** | CTAs richting de app en richting contact (formulier, telefoon, e-mail) |
| 3 | **Professionele uitstraling met soepele animaties** | Moderne, rustige look & feel met animaties die de ervaring ondersteunen |
| 4 | **Voorbereid op uitbreiding** | Structuur en contentmodel klaar voor o.a. klantcases en webportal |

---

## 4. Design- en UX-richtlijnen

- **Uitstraling:** modern, rustig, veel witruimte
- **Animatie:** consistent bij scroll, hover en paginawissels; ondersteunt de content, leidt niet af
- **Responsive:** volledig responsive, met **speciale aandacht voor mobiel gebruik**

---

## 5. Animatie en interactie

| Element | Richtlijn |
|--------|-----------|
| **Page transitions** | Zachte fades of slide-ins |
| **Scroll** | Scroll-based animaties voor secties |
| **Buttons en kaarten** | Micro-interacties (hover, focus) |
| **Algemeen** | Geen zware of drukke effecten; animaties ondersteunen, niet overheersen |

---

## 6. Technische randvoorwaarden

- **Framework:** Next.js (latest)
- **Architectuur:** component-based
- **Uitbreidbaarheid:** eenvoudig uitbreidbaar met o.a. CMS en app-koppelingen
- **SEO:** SEO-vriendelijke structuur (semantische HTML, metadata, routing)

---

## 7. Contentstatus

| Pagina / onderdeel | Status |
|--------------------|--------|
| **Home** | Direct invulbaar |
| **Oplossingen** | Direct invulbaar |
| **Over ons** | Direct invulbaar |
| **Contact** | Direct invulbaar |
| **Tevreden klanten** | Voorbereid, nog niet actief |
| **Web portal** | Voorbereid, nog niet actief |
| **Download de app** | Voorbereid; knoppen/links voor App Store en Play Store (nog niet actief) |

---

## 8. Pagina-structuur en wireframe

Hieronder de secties per pagina. Componentnamen zijn bruikbaar als technische referentie (bijv. `HomeHero`, `TrustBar`).

### Home

| Sectie | Beschrijving |
|--------|--------------|
| **HomeHero** | Slogan, korte uitleg en primaire knop *Download de app*. Optioneel een rustige visual of device mockup. |
| **TrustBar** | Smalle band direct onder de hero met 3–5 korte claims, bijv. Landelijk netwerk, Realtime updates, Gecertificeerde partners, Snelle afhandeling. Snelle overtuiging. |
| **WhatWeDo** | Kort tekstblok dat uitlegt wat FCC doet. |
| **HowItWorks** | Drie stappen in kaarten of horizontale flow: aanvraag doen → matching met servicepartner → status volgen in de app. Geen procesdetails, wel begrijpelijk voor nieuwe bezoekers. |
| **Benefits** | Grid met 6 voordelen (titel + één regel). Compacter en meer marketinggericht dan “Met FCC kunt u”. |
| **Plans** | De drie abonnementen met *Meer informatie*-knoppen. |
| **UseCasePreview** | Teaser met 1–2 korte voorbeeldsituaties (scenario’s, bijv. pechhulp onderweg of gepland onderhoud). Geen echte klantcases nodig. |
| **PartnerNetwork** | Sectie over het netwerk van gecertificeerde servicepartners. Placeholders voor partnerlogo’s of kaartachtige visual. |
| **FAQ** | 6–8 veelgestelde vragen. Vermindert contactdruk en verhoogt vertrouwen. |
| **ContactInline** | Compact contactformulier. |
| **Footer** | |

### Oplossingen

| Sectie | Beschrijving |
|--------|--------------|
| **SolutionsHero** | Korte introductie + duidelijke CTA naar contact. |
| **PlanComparison** | Vergelijkingstabel of pricing grid met alle features. |
| **PlanDetails** | Per plan een sectie met extra context: voor wie, wanneer kies je dit, wat krijg je concreet. |
| **EnterpriseBlock** | Sectie voor Enterprise: maatwerk, white label, persoonlijk contact. CTA: *Plan een gesprek* of *Vraag offerte aan*. |
| **ImplementationOverview** | Korte uitleg hoe onboarding werkt (activatie, koppeling, gebruik). Hoog over, geruststellend. |
| **SecurityAndReliability** | Rustige sectie over betrouwbaarheid en continuïteit; statusupdates en communicatie centraal vastgelegd. Geen vage claims. |
| **FAQ** | FAQ gericht op prijzen, afname, portal, support. |
| **ContactInline** | Kort formulier of CTA naar Contact. |
| **Footer** | |

### Over ons

| Sectie | Beschrijving |
|--------|--------------|
| **AboutHero** | Korte intro: wat FCC is en voor wie. |
| **MissionVision** | Twee blokken: missie en visie. Kort en concreet. |
| **AboutCapabilities** | De bullets “Met FCC kunt u” als duidelijke punten met compacte toelichting. |
| **OurStory** | Het verhaal van FCC. |
| **WhyLEV** | Context van de LEV-markt en waarom aftersales vaak lastig is. Framing van het probleem. |
| **Values** | 3–5 waarden, bijv. snelheid, betrouwbaarheid, eenvoud, transparantie. |
| **TeamPreview** | Placeholder voor team of oprichters. Nu algemeen, later foto’s. |
| **CTA** | Afsluiter met knoppen naar Oplossingen en Contact. |
| **Footer** | |

### Tevreden klanten (voorbereid, nog niet actief)

| Sectie | Beschrijving |
|--------|--------------|
| **CasesHero** | Korte intro dat cases volgen en dat bezoekers nu al kunnen informeren. |
| **CaseGrid** | 3–5 case-kaarten met placeholders: klantnaam, situatie, oplossing, resultaat, quote. |
| **CaseDetailPlaceholders** | Optioneel: “Resultaten in cijfers” met placeholders voor latere metrics. |
| **IndustryFit** | Voorbeelden van type klanten: bezorgdiensten, deelmobiliteit, fleet owners, gemeenten, servicepartners. Vult de pagina als cases nog leeg zijn. |
| **TestimonialStrip** | Placeholder band met 2–3 quotes (later vervangen). |
| **CTA** | *Vraag een demo* of *Neem contact op*. |
| **Footer** | |

### Contact

| Sectie | Beschrijving |
|--------|--------------|
| **ContactHero** | Korte intro en geruststelling over reactietijd. |
| **ContactOptions** | Tegels: e-mail, telefoon, eventueel WhatsApp, kantooradres. Placeholders mogelijk. |
| **ContactForm** | Volledig formulier. |
| **ReasonToContact** | Korte sectie met voorbeelden: onboarding, enterprise offerte, partnership. |
| **FAQ** | Contactgerelateerde FAQ. |
| **Footer** | |

### Web portal (placeholder, nog niet actief)

| Sectie | Beschrijving |
|--------|--------------|
| **PortalHero** | Uitleg dat de webportal binnenkort beschikbaar is. |
| **PortalPreview** | Placeholder: screenshot-frame of featurelijst. |
| **CTA** | Knop naar Contact en knop terug naar Oplossingen. |
| **Footer** | |

---

## 9. Volgende stappen

1. ~~**Wireframe** aanleveren~~ → Opgenomen in sectie 8.
2. **Design** (optioneel) → visuele stijl, componenten, design system.
3. **Development** → implementatie in Next.js (latest) volgens dit PRD.

---

*Dit document vormt de basis voor de FleetCare Connect-website. Wijzigingen worden hier vastgelegd bij nieuwe versies.*
