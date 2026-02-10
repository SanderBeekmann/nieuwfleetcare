import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function PartnerNetwork() {
  return (
    <Section className="bg-neutral-50">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-neutral-900 md:text-4xl">
            Netwerk van gecertificeerde partners
          </h2>
          <p className="mt-6 text-lg text-neutral-600">
            FleetCare Connect werkt uitsluitend met servicepartners die aan onze eisen voldoen. Landelijke dekking, consistente kwaliteit en snelle afhandeling. Partnerlogo&apos;s en een kaartoverzicht volgen zodra het netwerk verder is uitgerold.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4 rounded-xl border border-dashed border-neutral-300 bg-white/50 p-8">
            <span className="text-sm text-neutral-500">Placeholder: partnerlogo&apos;s</span>
          </div>
        </div>
      </Container>
    </Section>
  );
}
