import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function WhatWeDo() {
  return (
    <Section>
      <Container>
        <div className="max-w-3xl text-left">
          <h2 className="text-3xl font-bold text-neutral-900 md:text-4xl">
            Wat we doen
          </h2>
          <p className="mt-6 text-lg text-neutral-600">
            FleetCare Connect koppelt vlootbeheerders en bedrijven met LEV-voertuigen aan betrouwbare servicepartners. U doet een aanvraag, wij regelen de matching, en u volgt de status in de app. Eén platform voor pechhulp, onderhoud en service — met minder gedoe en minder uitvaltijd.
          </p>
        </div>
      </Container>
    </Section>
  );
}
