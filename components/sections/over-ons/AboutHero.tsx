import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function AboutHero() {
  return (
    <Section animate={false} className="bg-neutral-50 pt-16 md:pt-24 pb-16 md:pb-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 md:text-5xl">
            Over FleetCare Connect
          </h1>
          <p className="mt-6 text-lg text-neutral-600">
            FleetCare Connect is er voor vlootbeheerders en bedrijven met LEV-voertuigen die downtime willen minimaliseren en één betrouwbaar aanspreekpunt zoeken voor service, pechhulp en onderhoud.
          </p>
        </div>
      </Container>
    </Section>
  );
}
