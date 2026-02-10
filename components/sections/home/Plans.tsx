import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const plans = [
  {
    name: "Starter",
    description: "Voor kleine vloten en incidenteel gebruik.",
    price: "Op aanvraag",
    features: ["Beperkt aantal aanvragen", "App-toegang", "Basis support"],
  },
  {
    name: "Professional",
    description: "Voor groeiende vloten en regelmatige service.",
    price: "Op aanvraag",
    features: ["Meer aanvragen", "Prioriteit matching", "Dedicated support", "Rapportages"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "Maatwerk voor grote vloten en specifieke wensen.",
    price: "Op maat",
    features: ["Onbeperkt", "White label mogelijk", "Persoonlijk accountmanager", "Integraties"],
  },
];

export function Plans() {
  return (
    <Section className="bg-neutral-50">
      <Container>
        <h2 className="text-center text-3xl font-bold text-neutral-900 md:text-4xl">
          Abonnementen
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-neutral-600">
          Kies het plan dat past bij uw vloot en gebruik.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={
                plan.highlighted
                  ? "ring-2 ring-fcc-primary"
                  : ""
              }
            >
              {plan.highlighted && (
                <span className="mb-4 inline-block rounded-full bg-fcc-primary px-3 py-1 text-xs font-medium text-white">
                  Populair
                </span>
              )}
              <h3 className="text-xl font-semibold text-neutral-900">{plan.name}</h3>
              <p className="mt-2 text-sm text-neutral-600">{plan.description}</p>
              <p className="mt-4 text-2xl font-bold text-fcc-primary">{plan.price}</p>
              <ul className="mt-4 space-y-2 text-sm text-neutral-600">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-fcc-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Button
                  href="/oplossingen"
                  variant={plan.highlighted ? "primary" : "outline"}
                >
                  Meer informatie
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
