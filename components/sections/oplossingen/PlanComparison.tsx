import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

const features = [
  "Aantal aanvragen",
  "App-toegang",
  "Realtime status",
  "Support",
  "Rapportages",
  "Accountmanager",
  "White label / maatwerk",
];

const planFeatures: Record<string, (string | boolean)[]> = {
  Starter: ["Beperkt", true, true, "Basis", false, false, false],
  Professional: ["Uitgebreid", true, true, "Dedicated", true, false, false],
  Enterprise: ["Onbeperkt", true, true, "Premium", true, true, true],
};

export function PlanComparison() {
  return (
    <Section>
      <Container>
        <h2 className="text-center text-3xl font-bold text-neutral-900 md:text-4xl">
          Vergelijk de plannen
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-neutral-600">
          Overzicht van wat er in elk abonnement zit. Prijzen op aanvraag.
        </p>
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse rounded-xl border border-neutral-200 bg-white text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50">
                <th className="p-4 font-semibold text-neutral-900">Feature</th>
                <th className="p-4 font-semibold text-neutral-900">Starter</th>
                <th className="p-4 font-semibold text-neutral-900">Professional</th>
                <th className="p-4 font-semibold text-neutral-900">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, i) => (
                <tr key={feature} className="border-b border-neutral-100">
                  <td className="p-4 text-neutral-700">{feature}</td>
                  <td className="p-4">
                    {typeof planFeatures.Starter[i] === "boolean"
                      ? planFeatures.Starter[i]
                        ? "✓"
                        : "—"
                      : planFeatures.Starter[i]}
                  </td>
                  <td className="p-4">
                    {typeof planFeatures.Professional[i] === "boolean"
                      ? planFeatures.Professional[i]
                        ? "✓"
                        : "—"
                      : planFeatures.Professional[i]}
                  </td>
                  <td className="p-4">
                    {typeof planFeatures.Enterprise[i] === "boolean"
                      ? planFeatures.Enterprise[i]
                        ? "✓"
                        : "—"
                      : planFeatures.Enterprise[i]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-8 text-center">
          <Button href="/contact" variant="primary">
            Vraag een offerte aan
          </Button>
        </p>
      </Container>
    </Section>
  );
}
