import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/oplossingen", label: "Oplossingen" },
  { href: "/over-ons", label: "Over ons" },
  { href: "/tevreden-klanten", label: "Tevreden klanten" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <div className="container-narrow py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-semibold text-fcc-primary">
              FleetCare Connect
            </p>
            <p className="mt-2 text-sm text-neutral-600">
              LEV-vlootbeheer zonder gedoe. Landelijk netwerk, realtime updates.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              Navigatie
            </h3>
            <ul className="mt-3 space-y-2">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-neutral-600 transition hover:text-fcc-primary"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              App
            </h3>
            <p className="mt-3 text-sm text-neutral-600">
              Download binnenkort beschikbaar.
            </p>
            <div className="mt-3 flex gap-3">
              <span className="rounded-lg border border-neutral-300 px-3 py-2 text-xs text-neutral-500">
                App Store (binnenkort)
              </span>
              <span className="rounded-lg border border-neutral-300 px-3 py-2 text-xs text-neutral-500">
                Play Store (binnenkort)
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              Contact
            </h3>
            <p className="mt-3 text-sm text-neutral-600">
              <Link href="/contact" className="transition hover:text-fcc-primary">
                Neem contact op
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-neutral-200 pt-8 text-center text-sm text-neutral-500">
          © {new Date().getFullYear()} FleetCare Connect. Alle rechten voorbehouden.
        </div>
      </div>
    </footer>
  );
}
