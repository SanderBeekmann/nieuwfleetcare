import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

const placeholders = [
  { name: "Klant 1", situation: "Situatie placeholder", solution: "Oplossing placeholder", result: "Resultaat placeholder", quote: "Quote placeholder." },
  { name: "Klant 2", situation: "Situatie placeholder", solution: "Oplossing placeholder", result: "Resultaat placeholder", quote: "Quote placeholder." },
  { name: "Klant 3", situation: "Situatie placeholder", solution: "Oplossing placeholder", result: "Resultaat placeholder", quote: "Quote placeholder." },
];

export function CaseGrid() {
  return (
    <Section>
      <Container>
        <h2 className="text-center text-3xl font-bold text-neutral-900 md:text-4xl">
          Cases (binnenkort)
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-neutral-600">
          Voorbeelden van hoe klanten FleetCare Connect inzetten. Placeholders tot echte cases beschikbaar zijn.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {placeholders.map((c) => (
            <Card key={c.name}>
              <p className="text-xs font-semibold uppercase text-neutral-500">{c.name}</p>
              <p className="mt-2 text-sm font-medium text-neutral-900">Situatie</p>
              <p className="text-sm text-neutral-600">{c.situation}</p>
              <p className="mt-3 text-sm font-medium text-neutral-900">Oplossing</p>
              <p className="text-sm text-neutral-600">{c.solution}</p>
              <p className="mt-3 text-sm font-medium text-neutral-900">Resultaat</p>
              <p className="text-sm text-neutral-600">{c.result}</p>
              <blockquote className="mt-4 border-l-2 border-fcc-primary pl-4 text-sm italic text-neutral-600">
                {c.quote}
              </blockquote>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
