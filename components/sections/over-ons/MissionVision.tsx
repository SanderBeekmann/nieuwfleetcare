import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export function MissionVision() {
  return (
    <Section>
      <Container>
        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <h2 className="text-xl font-semibold text-neutral-900">Missie</h2>
            <p className="mt-4 text-neutral-600">
              LEV-vlootbeheer toegankelijk en eenvoudig maken door één platform te bieden waar aanvragen, matching en status samenkomen — met minder gedoe en minder uitvaltijd voor onze klanten.
            </p>
          </Card>
          <Card>
            <h2 className="text-xl font-semibold text-neutral-900">Visie</h2>
            <p className="mt-4 text-neutral-600">
              Een landelijk netwerk van gecertificeerde servicepartners waar elke vlootbeheerder en elk bedrijf met LEV&apos;s op kan vertrouwen. Transparant, snel en schaalbaar.
            </p>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
