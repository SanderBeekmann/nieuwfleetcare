import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

const steps = [
  {
    title: "Aanvraag doen",
    description: "Geef in de app of via het platform door wat er nodig is: pechhulp, onderhoud of een andere service.",
  },
  {
    title: "Matching met partner",
    description: "Wij koppelen uw aanvraag aan een gecertificeerde servicepartner in uw regio.",
  },
  {
    title: "Status volgen",
    description: "Volg de voortgang in de app en ontvang updates tot de klus is afgerond.",
  },
];

export function HowItWorks() {
  return (
    <Section className="bg-neutral-50">
      <Container>
        <h2 className="text-center text-3xl font-bold text-neutral-900 md:text-4xl">
          Zo werkt het
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-neutral-600">
          Drie eenvoudige stappen van aanvraag tot afhandeling.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <Card key={step.title} className="relative">
              <span className="absolute -top-2 -left-2 flex h-8 w-8 items-center justify-center rounded-full bg-fcc-primary text-sm font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="text-xl font-semibold text-neutral-900">{step.title}</h3>
              <p className="mt-3 text-neutral-600">{step.description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
