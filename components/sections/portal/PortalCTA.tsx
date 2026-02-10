import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function PortalCTA() {
  return (
    <Section className="bg-neutral-50">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-neutral-600">
            Wilt u op de hoogte gehouden worden of heeft u vragen?
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button href="/contact" variant="primary">
              Contact
            </Button>
            <Button href="/oplossingen" variant="outline">
              Terug naar Oplossingen
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
