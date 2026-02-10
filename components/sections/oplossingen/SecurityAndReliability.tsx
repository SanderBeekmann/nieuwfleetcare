import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function SecurityAndReliability() {
  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-neutral-900 md:text-4xl">
            Betrouwbaarheid en continuïteit
          </h2>
          <p className="mt-6 text-lg text-neutral-600">
            Statusupdates en communicatie rond uw aanvragen worden centraal in het platform vastgelegd. Zo blijft alles traceerbaar en kunt u altijd terugvallen op een helder overzicht. We werken met betrouwbare infrastructuur en heldere afspraken met onze servicepartners.
          </p>
        </div>
      </Container>
    </Section>
  );
}
