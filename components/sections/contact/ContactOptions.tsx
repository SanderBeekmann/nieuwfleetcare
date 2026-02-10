import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import Link from "next/link";

const options = [
  { label: "E-mail", value: "info@fleetcareconnect.nl", href: "mailto:info@fleetcareconnect.nl" },
  { label: "Telefoon", value: "+31 (0)20 123 4567", href: "tel:+31201234567" },
  { label: "Kantoor", value: "Amsterdam (placeholder)", href: "#" },
];

export function ContactOptions() {
  return (
    <Section>
      <Container>
        <h2 className="text-center text-2xl font-bold text-neutral-900 md:text-3xl">
          Contactmogelijkheden
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {options.map((opt) => (
            <div
              key={opt.label}
              className="rounded-xl border border-neutral-200 bg-white p-6 text-center transition-shadow hover:shadow-md"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
                {opt.label}
              </p>
              {opt.href && opt.href !== "#" ? (
                <Link
                  href={opt.href}
                  className="mt-2 block text-fcc-primary hover:underline"
                >
                  {opt.value}
                </Link>
              ) : (
                <p className="mt-2 text-neutral-700">{opt.value}</p>
              )}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
