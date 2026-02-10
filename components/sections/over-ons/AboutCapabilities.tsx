import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const capabilities = [
  "Aanvragen doen voor pechhulp, onderhoud en service via één platform.",
  "Gekoppeld worden aan gecertificeerde servicepartners in uw regio.",
  "De status van uw aanvragen realtime volgen in de app.",
  "Minder downtime en meer voorspelbaarheid voor uw vloot.",
  "Duidelijke afspraken en communicatie rond elke klus.",
];

export function AboutCapabilities() {
  return (
    <Section className="bg-neutral-50">
      <Container>
        <h2 className="text-center text-3xl font-bold text-neutral-900 md:text-4xl">
          Met FCC kunt u
        </h2>
        <ul className="mx-auto mt-10 max-w-2xl space-y-4">
          {capabilities.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-fcc-primary" />
              <span className="text-neutral-700">{item}</span>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
