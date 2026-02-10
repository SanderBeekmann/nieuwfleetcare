"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function animateSectionIn(element: HTMLElement, delay = 0) {
  gsap.fromTo(
    element,
    { opacity: 0, y: 32 },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      delay,
      ease: "power2.out",
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    }
  );
}

export function animateStaggerChildren(
  parent: HTMLElement,
  childSelector: string,
  stagger = 0.1
) {
  const children = parent.querySelectorAll(childSelector);
  gsap.fromTo(
    children,
    { opacity: 0, y: 24 },
    {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger,
      ease: "power2.out",
      scrollTrigger: {
        trigger: parent,
        start: "top 82%",
        toggleActions: "play none none none",
      },
    }
  );
}
