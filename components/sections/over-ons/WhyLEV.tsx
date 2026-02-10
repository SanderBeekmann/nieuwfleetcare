import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function WhyLEV() {
  return (
    <Section className="bg-neutral-50">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-neutral-900 md:text-4xl">
            Waarom LEV en waarom FCC
          </h2>
          <p className="mt-6 text-neutral-600">
            De markt voor light electric vehicles groeit snel: bezorgdiensten, deelmobiliteit, fleet owners en gemeenten zetten steeds vaker LEV&apos;s in. Aftersales en service zijn daarbij vaak nog lastig: versnipperde aanbieders, onduidelijke reactietijden en weinig inzicht in status. FleetCare Connect brengt vraag en aanbod bij elkaar in één platform, met gecertificeerde partners en realtime updates, zodat u minder tijd kwijt bent aan regelen en meer aan uw core business.
          </p>
        </div>
      </Container>
    </Section>
  );
}
