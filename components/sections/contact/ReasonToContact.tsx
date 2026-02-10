import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const reasons = [
  "Onboarding en aanmelding voor een abonnement",
  "Enterprise offerte of maatwerk",
  "Partnership: servicepartner worden",
  "Algemene vragen over het platform",
];

export function ReasonToContact() {
  return (
    <Section>
      <Container>
        <h2 className="text-center text-2xl font-bold text-neutral-900 md:text-3xl">
          Waarvoor neemt u contact op?
        </h2>
        <ul className="mx-auto mt-8 max-w-md space-y-3">
          {reasons.map((r) => (
            <li key={r} className="flex gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-fcc-primary" />
              <span className="text-neutral-700">{r}</span>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
