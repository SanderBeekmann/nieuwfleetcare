import { PortalHero } from "@/components/sections/portal/PortalHero";
import { PortalPreview } from "@/components/sections/portal/PortalPreview";
import { PortalCTA } from "@/components/sections/portal/PortalCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web portal — FleetCare Connect",
  description:
    "De webportal van FleetCare Connect is binnenkort beschikbaar. Blijf op de hoogte.",
};

export default function PortalPage() {
  return (
    <>
      <PortalHero />
      <PortalPreview />
      <PortalCTA />
    </>
  );
}
