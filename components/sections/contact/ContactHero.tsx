import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function ContactHero() {
  return (
    <Section animate={false} className="bg-neutral-50 pt-16 md:pt-24 pb-12 md:pb-16">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 md:text-5xl">
            Contact
          </h1>
          <p className="mt-6 text-lg text-neutral-600">
            Heeft u vragen, wilt u een offerte of een gesprek inplannen? Neem contact op. We streven ernaar binnen enkele werkdagen te reageren.
          </p>
        </div>
      </Container>
    </Section>
  );
}
