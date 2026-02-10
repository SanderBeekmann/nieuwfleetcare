"use client";

import { ReactNode, useRef, useEffect } from "react";
import { animateSectionIn } from "@/lib/animations";

type SectionProps = {
  children: ReactNode;
  className?: string;
  animate?: boolean;
  id?: string;
};

export function Section({
  children,
  className = "",
  animate = true,
  id,
}: SectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!animate || !ref.current) return;
    animateSectionIn(ref.current);
  }, [animate]);

  return (
    <section
      id={id}
      ref={ref}
      className={`py-12 md:py-16 lg:py-20 ${className}`}
    >
      {children}
    </section>
  );
}
