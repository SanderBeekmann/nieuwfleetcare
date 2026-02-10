"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/oplossingen", label: "Oplossingen" },
  { href: "/over-ons", label: "Over ons" },
  { href: "/tevreden-klanten", label: "Tevreden klanten" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBackground, setShowBackground] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const isHome = pathname === "/";
      if (!isHome) {
        setShowBackground(window.scrollY > 0);
        return;
      }
      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 72;
      const contentTopReachesNavBottom = window.scrollY >= window.innerHeight - headerHeight;
      setShowBackground(contentTopReachesNavBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 border-b transition-[border-color] duration-300 ${
        showBackground ? "border-neutral-200" : "border-transparent"
      }`}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 bg-white/95 backdrop-blur transition-opacity duration-300 supports-[backdrop-filter]:bg-white/80 ${
          showBackground ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="container-narrow relative z-10 flex h-16 items-center justify-between md:justify-normal md:h-18">
        <nav className="hidden md:flex md:flex-1 md:items-center md:justify-start md:gap-8">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium transition hover:text-fcc-primary ${
                pathname === href ? "text-fcc-primary" : "text-neutral-600"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          className="text-xl font-semibold text-fcc-primary transition hover:text-fcc-primary-dark md:absolute md:left-1/2 md:-translate-x-1/2"
        >
          FleetCare Connect
        </Link>

        <div className="hidden md:flex md:flex-1 md:items-center md:justify-end">
          <Link
            href="/contact"
            className="rounded-lg bg-fcc-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-fcc-primary-dark"
          >
            Contact
          </Link>
        </div>

        <button
          type="button"
          className="flex flex-col gap-1.5 p-2 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu openen"
          aria-expanded={menuOpen}
        >
          <span
            className={`block h-0.5 w-6 bg-neutral-700 transition ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-neutral-700 transition ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-neutral-700 transition ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-neutral-200 bg-white px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navItems.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`py-2 text-sm font-medium ${pathname === href ? "text-fcc-primary" : "text-neutral-600"}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 rounded-lg bg-fcc-primary px-4 py-3 text-center text-sm font-medium text-white"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
