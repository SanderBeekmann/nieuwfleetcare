import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function EnterpriseBlock() {
  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-3xl rounded-2xl border-2 border-fcc-primary bg-fcc-primary/5 p-8 md:p-12 text-center">
          <h2 className="text-2xl font-bold text-neutral-900 md:text-3xl">
            Enterprise: maatwerk en persoonlijk contact
          </h2>
          <p className="mt-4 text-neutral-700">
            Voor grote vloten en specifieke eisen bieden we maatwerk: white label, eigen branding, integraties met uw systemen en een vaste accountmanager. Geen standaardpakket, maar een oplossing op maat.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/contact" variant="primary">
              Plan een gesprek
            </Button>
            <Button href="/contact" variant="outline">
              Vraag offerte aan
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
