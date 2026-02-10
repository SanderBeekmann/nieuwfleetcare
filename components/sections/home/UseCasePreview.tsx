import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const scenarios = [
  {
    title: "Pech onderweg",
    description: "Een LEV in uw vloot heeft pech. U meldt dit in de app, wij zorgen voor een partner ter plaatse en u volgt de status tot de rit weer kan.",
  },
  {
    title: "Gepland onderhoud",
    description: "Periodiek onderhoud voor meerdere voertuigen? Plan het in, wij matchen met partners en u houdt overzicht in één dashboard.",
  },
];

export function UseCasePreview() {
  return (
    <Section>
      <Container>
        <h2 className="text-center text-3xl font-bold text-neutral-900 md:text-4xl">
          Voorbeeldsituaties
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-neutral-600">
          Zo zet FleetCare Connect zich in voor uw vloot.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {scenarios.map((s) => (
            <Card key={s.title}>
              <h3 className="text-lg font-semibold text-neutral-900">{s.title}</h3>
              <p className="mt-3 text-neutral-600">{s.description}</p>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-center">
          <Button href="/tevreden-klanten" variant="secondary">
            Bekijk klantcases (binnenkort)
          </Button>
        </p>
      </Container>
    </Section>
  );
}
