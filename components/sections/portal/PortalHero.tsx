import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function PortalHero() {
  return (
    <Section animate={false} className="bg-neutral-50 pt-16 md:pt-24 pb-16 md:pb-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 md:text-5xl">
            Web portal
          </h1>
          <p className="mt-6 text-lg text-neutral-600">
            Onze webportal is binnenkort beschikbaar. Hier kunt u straks ook via de browser aanvragen doen, status volgen en uw account beheren. We houden u op de hoogte.
          </p>
        </div>
      </Container>
    </Section>
  );
}
