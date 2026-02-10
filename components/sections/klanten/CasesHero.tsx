import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function CasesHero() {
  return (
    <Section animate={false} className="bg-neutral-50 pt-16 md:pt-24 pb-16 md:pb-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 md:text-5xl">
            Tevreden klanten
          </h1>
          <p className="mt-6 text-lg text-neutral-600">
            Binnenkort vindt u hier cases en ervaringen van vlootbeheerders en bedrijven die met FleetCare Connect werken. Heeft u nu al vragen? Neem gerust contact op.
          </p>
          <div className="mt-10">
            <Button href="/contact" variant="primary">
              Neem contact op
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
