import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function PortalPreview() {
  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-3xl rounded-xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-12 text-center">
          <p className="text-neutral-500">Placeholder: screenshot of featurelijst webportal</p>
        </div>
      </Container>
    </Section>
  );
}
