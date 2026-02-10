import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const benefits = [
  { title: "Minder downtime", description: "Snelle matching en afhandeling zorgen voor kortere uitvaltijd." },
  { title: "Eén aanspreekpunt", description: "Alle service via één platform en één app." },
  { title: "Transparante status", description: "Realtime updates over de voortgang van uw aanvraag." },
  { title: "Landelijk dekkend", description: "Gecertificeerde partners in heel Nederland." },
  { title: "Voorspelbare kosten", description: "Duidelijke abonnementen en prijzen." },
  { title: "Betrouwbare partners", description: "Alleen gecertificeerde servicepartners in ons netwerk." },
];

export function Benefits() {
  return (
    <Section>
      <Container>
        <h2 className="text-center text-3xl font-bold text-neutral-900 md:text-4xl">
          Voordelen
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-neutral-600">
          Waarom vlootbeheerders en bedrijven voor FleetCare Connect kiezen.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ title, description }) => (
            <div
              key={title}
              className="rounded-xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <h3 className="font-semibold text-neutral-900">{title}</h3>
              <p className="mt-2 text-sm text-neutral-600">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
