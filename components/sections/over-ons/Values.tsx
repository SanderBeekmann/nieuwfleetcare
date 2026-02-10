import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const values = [
  { name: "Snelheid", description: "Snelle matching en afhandeling, zodat uw vloot zo min mogelijk stil staat." },
  { name: "Betrouwbaarheid", description: "Alleen gecertificeerde partners en duidelijke afspraken." },
  { name: "Eenvoud", description: "Eén platform, één app, één aanspreekpunt." },
  { name: "Transparantie", description: "Realtime status en heldere communicatie rond elke aanvraag." },
];

export function Values() {
  return (
    <Section>
      <Container>
        <h2 className="text-center text-3xl font-bold text-neutral-900 md:text-4xl">
          Onze waarden
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div
              key={v.name}
              className="rounded-xl border border-neutral-200 bg-white p-6 text-center"
            >
              <h3 className="font-semibold text-fcc-primary">{v.name}</h3>
              <p className="mt-2 text-sm text-neutral-600">{v.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
