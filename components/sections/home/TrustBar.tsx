import { Container } from "@/components/ui/Container";

const claims = [
  "Landelijk netwerk",
  "Realtime updates",
  "Gecertificeerde partners",
  "Snelle afhandeling",
  "Minder downtime",
];

export function TrustBar() {
  return (
    <div className="border-y border-neutral-200 bg-white py-4">
      <Container>
        <ul className="flex flex-wrap items-center justify-center gap-6 md:gap-10 text-sm font-medium text-neutral-600">
          {claims.map((claim) => (
            <li key={claim} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-fcc-primary" />
              {claim}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
