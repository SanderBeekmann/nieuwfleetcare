import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function TeamPreview() {
  return (
    <Section className="bg-neutral-50">
      <Container>
        <h2 className="text-center text-3xl font-bold text-neutral-900 md:text-4xl">
          Team
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-neutral-600">
          Het team achter FleetCare Connect werkt aan een betrouwbaar netwerk en een soepele ervaring voor vlootbeheerders en servicepartners. Later vullen we deze sectie aan met een kennismaking.
        </p>
        <div className="mt-10 flex justify-center">
          <div className="rounded-xl border border-dashed border-neutral-300 bg-white/50 px-8 py-12 text-center text-sm text-neutral-500">
            Placeholder: team of oprichters
          </div>
        </div>
      </Container>
    </Section>
  );
}
