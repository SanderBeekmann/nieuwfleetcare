import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

const details = [
  {
    name: "Starter",
    forWho: "Kleine vloten en incidenteel gebruik.",
    when: "U heeft af en toe pechhulp of onderhoud nodig en wilt eenvoudig kunnen aanvragen.",
    what: "Beperkt aantal aanvragen per periode, app-toegang en basis support.",
  },
  {
    name: "Professional",
    forWho: "Groeiende vloten en regelmatige service.",
    when: "U wilt prioriteit bij matching en inzicht in rapportages.",
    what: "Meer aanvragen, dedicated support, rapportages en realtime status.",
  },
  {
    name: "Enterprise",
    forWho: "Grote vloten en specifieke wensen.",
    when: "U heeft behoefte aan maatwerk, white label of integraties.",
    what: "Onbeperkt gebruik, persoonlijk accountmanager, white label mogelijk en op maat gemaakte koppelingen.",
  },
];

export function PlanDetails() {
  return (
    <Section className="bg-neutral-50">
      <Container>
        <h2 className="text-center text-3xl font-bold text-neutral-900 md:text-4xl">
          Meer over elk plan
        </h2>
        <div className="mt-12 space-y-8">
          {details.map((d) => (
            <Card key={d.name}>
              <h3 className="text-xl font-semibold text-fcc-primary">{d.name}</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                    Voor wie
                  </p>
                  <p className="mt-1 text-neutral-700">{d.forWho}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                    Wanneer dit plan
                  </p>
                  <p className="mt-1 text-neutral-700">{d.when}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                    Wat u krijgt
                  </p>
                  <p className="mt-1 text-neutral-700">{d.what}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
