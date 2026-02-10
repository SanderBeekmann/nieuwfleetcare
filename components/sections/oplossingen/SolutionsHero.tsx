import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function SolutionsHero() {
  return (
    <Section animate={false} className="bg-neutral-50 pt-16 md:pt-24 pb-16 md:pb-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 md:text-5xl">
            Oplossingen voor elk type vloot
          </h1>
          <p className="mt-6 text-lg text-neutral-600">
            Of u nu een kleine vloot heeft of enterprise-behoefte: FleetCare Connect biedt duidelijke abonnementen en maatwerk. Bekijk het overzicht en neem contact op voor een passend voorstel.
          </p>
          <div className="mt-10">
            <Button href="#contact-inline" variant="primary">
              Contact opnemen
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
