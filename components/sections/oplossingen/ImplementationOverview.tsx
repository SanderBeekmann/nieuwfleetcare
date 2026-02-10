import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const steps = [
  { title: "Activatie", description: "Na aanmelding activeren we uw account en koppelen we uw gegevens." },
  { title: "Koppeling", description: "Eventuele koppeling met uw systemen of vlootdata wordt ingesteld." },
  { title: "Gebruik", description: "U kunt direct aanvragen doen en de status in de app volgen." },
];

export function ImplementationOverview() {
  return (
    <Section className="bg-neutral-50">
      <Container>
        <h2 className="text-center text-3xl font-bold text-neutral-900 md:text-4xl">
          Hoe onboarding werkt
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-neutral-600">
          Hoog over: wat u kunt verwachten na uw aanmelding.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.title} className="text-center">
              <h3 className="font-semibold text-neutral-900">{step.title}</h3>
              <p className="mt-2 text-sm text-neutral-600">{step.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
