import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function AboutCTA() {
  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-neutral-900 md:text-3xl">
            Meer weten?
          </h2>
          <p className="mt-4 text-neutral-600">
            Bekijk onze oplossingen of neem direct contact op.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/oplossingen" variant="primary">
              Oplossingen
            </Button>
            <Button href="/contact" variant="outline">
              Contact
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
