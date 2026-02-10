import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function OurStory() {
  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-neutral-900 md:text-4xl">
            Ons verhaal
          </h2>
          <p className="mt-6 text-neutral-600">
            FleetCare Connect is ontstaan uit de behoefte om LEV-vlootbeheer eenvoudiger en betrouwbaarder te maken. Veel bedrijven en vlootbeheerders liepen tegen fragmentatie aan: verschillende partijen, onduidelijke status en onnodige downtime. Wij willen één knooppunt bieden waar aanvragen, matching en communicatie samenkomen — met een landelijk netwerk van gecertificeerde servicepartners en een duidelijke ervaring in de app.
          </p>
        </div>
      </Container>
    </Section>
  );
}
