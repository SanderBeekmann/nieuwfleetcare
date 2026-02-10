import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const quotes = [
  { text: "Placeholder quote 1 — ervaring van een klant.", author: "— Placeholder" },
  { text: "Placeholder quote 2 — ervaring van een klant.", author: "— Placeholder" },
];

export function TestimonialStrip() {
  return (
    <Section>
      <Container>
        <div className="grid gap-8 md:grid-cols-2">
          {quotes.map((q, i) => (
            <blockquote
              key={i}
              className="rounded-xl border border-neutral-200 bg-white p-6 italic text-neutral-700"
            >
              &ldquo;{q.text}&rdquo;
              <footer className="mt-3 text-sm text-neutral-500">{q.author}</footer>
            </blockquote>
          ))}
        </div>
      </Container>
    </Section>
  );
}
