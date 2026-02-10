"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { UnicornHeroBackground } from "./UnicornHeroBackground";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const HERO_TITLE = "LEV VLOOTBEHEER VAN DE TOEKOMST";
const titleParts = HERO_TITLE.split(" ");
const lastWord = titleParts[titleParts.length - 1] ?? "";
const lastWordStartIndex = HERO_TITLE.length - lastWord.length;

const heroClaims = [
  "Landelijk netwerk",
  "Realtime updates",
  "Gecertificeerde partners",
  "Snelle afhandeling",
  "Minder downtime",
];

export function HomeHero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const titleLetters = titleRef.current?.querySelectorAll(".hero-title-char");
      const ctaChildren = ctaRef.current?.children;
      const statItems = statsRef.current?.querySelectorAll("li");

      const tl = gsap.timeline();

      if (titleLetters?.length) {
        tl.fromTo(
          titleLetters,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.03,
            ease: "power2.out",
          }
        );
      }

      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
        }
      );

      const buttonDuration = 0.9;
      if (ctaRef.current && ctaChildren?.length) {
        tl.to(ctaRef.current, { opacity: 1, duration: 0.01 });
        tl.fromTo(
          ctaChildren[0],
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: buttonDuration,
            ease: "expo.out",
          }
        );
        if (ctaChildren[1]) {
          tl.fromTo(
            ctaChildren[1],
            { opacity: 0, y: 8 },
            {
              opacity: 1,
              y: 0,
              duration: buttonDuration,
              ease: "expo.out",
            }
          );
        }
      }

      if (statItems?.length) {
        tl.fromTo(
          statItems,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <Section
        animate={false}
        className="fixed inset-0 z-0 flex h-screen flex-col items-center justify-center overflow-hidden !py-0"
      >
        <UnicornHeroBackground />
        <div
          className="absolute inset-0 bg-white/60 backdrop-blur-[1px]"
          aria-hidden
        />
        <Container className="relative z-10 flex flex-col items-center justify-center">
        <div className="mx-auto flex w-full max-w-2xl flex-wrap justify-center text-center lg:max-w-5xl">
          <h1
            ref={titleRef}
            className="font-sans text-5xl font-black italic uppercase tracking-tight text-neutral-900 md:text-6xl lg:text-7xl"
            aria-label={HERO_TITLE}
          >
            {HERO_TITLE.split("").map((char, i) => {
              const isLastWord = i >= lastWordStartIndex;
              const span = (
                <span
                  key={i}
                  className="hero-title-char inline-block opacity-0"
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              );
              if (i === lastWordStartIndex) {
                return (
                  <span key={i} className="inline-block whitespace-nowrap">
                    {HERO_TITLE.slice(lastWordStartIndex).split("").map((c, j) => (
                      <span
                        key={j}
                        className="hero-title-char inline-block opacity-0"
                      >
                        {c === " " ? "\u00A0" : c}
                      </span>
                    ))}
                  </span>
                );
              }
              if (isLastWord) return null;
              return span;
            })}
          </h1>
        </div>
        <div className="mx-auto mt-6 w-full max-w-2xl text-center">
          <p
            ref={subtitleRef}
            className="text-sm text-fcc-hero-subtitle md:text-base"
            style={{ opacity: 0 }}
          >
            Verbind uw vloot met ons landelijk netwerk van gecertificeerde servicepartners. Realtime updates, snelle afhandeling en minder downtime.
          </p>
          <div
            ref={ctaRef}
            className="mt-10 flex flex-wrap justify-center gap-4 opacity-0"
          >
            <Button href="#contact-inline" variant="primary">
              Download de app
            </Button>
            <Button href="/contact" variant="outline">
              Neem contact op
            </Button>
          </div>
        </div>
      </Container>
        <ul
          ref={statsRef}
          className="absolute bottom-6 left-0 right-0 z-10 flex flex-wrap items-center justify-center gap-6 px-4 text-sm font-medium text-neutral-600 md:flex-nowrap md:gap-10"
        >
          {heroClaims.map((claim) => (
            <li
              key={claim}
              className="hero-stat-item flex items-center gap-2 shrink-0 opacity-0"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-fcc-primary" />
              {claim}
            </li>
          ))}
        </ul>
      </Section>
      <div className="h-screen" aria-hidden />
    </>
  );
}
