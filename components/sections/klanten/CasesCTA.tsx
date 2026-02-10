import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function CasesCTA() {
  return (
    <Section className="bg-neutral-50">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-neutral-900 md:text-3xl">
            Interesse in een demo?
          </h2>
          <p className="mt-4 text-neutral-600">
            Vraag een demo aan of neem contact op voor meer informatie.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/contact" variant="primary">
              Vraag een demo
            </Button>
            <Button href="/contact" variant="outline">
              Neem contact op
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
