"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export type FAQItem = { question: string; answer: string };

type FAQProps = {
  title?: string;
  items: FAQItem[];
};

export function FAQ({ title = "Veelgestelde vragen", items }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section>
      <Container>
        <h2 className="text-center text-3xl font-bold text-neutral-900 md:text-4xl">
          {title}
        </h2>
        <div className="mx-auto mt-12 max-w-2xl space-y-3">
          {items.map((item, i) => (
            <div
              key={item.question}
              className="rounded-xl border border-neutral-200 bg-white overflow-hidden"
            >
              <button
                type="button"
                className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-medium text-neutral-900 hover:bg-neutral-50 transition"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                {item.question}
                <span
                  className={`ml-2 shrink-0 text-neutral-400 transition ${openIndex === i ? "rotate-180" : ""}`}
                >
                  ▼
                </span>
              </button>
              {openIndex === i && (
                <div className="border-t border-neutral-100 px-6 py-4 text-sm text-neutral-600">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
