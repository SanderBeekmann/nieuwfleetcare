import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const industries = [
  "Bezorgdiensten",
  "Deelmobiliteit",
  "Fleet owners",
  "Gemeenten",
  "Servicepartners",
];

export function IndustryFit() {
  return (
    <Section className="bg-neutral-50">
      <Container>
        <h2 className="text-center text-3xl font-bold text-neutral-900 md:text-4xl">
          Voor wie we werken
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-neutral-600">
          FleetCare Connect is relevant voor verschillende type klanten met LEV-vloten.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {industries.map((ind) => (
            <span
              key={ind}
              className="rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium text-neutral-700"
            >
              {ind}
            </span>
          ))}
        </div>
      </Container>
    </Section>
  );
}
