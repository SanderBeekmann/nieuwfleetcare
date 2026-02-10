import { CasesHero } from "@/components/sections/klanten/CasesHero";
import { CaseGrid } from "@/components/sections/klanten/CaseGrid";
import { IndustryFit } from "@/components/sections/klanten/IndustryFit";
import { TestimonialStrip } from "@/components/sections/klanten/TestimonialStrip";
import { CasesCTA } from "@/components/sections/klanten/CasesCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tevreden klanten — FleetCare Connect",
  description:
    "Cases en ervaringen van vlootbeheerders en bedrijven met FleetCare Connect. Binnenkort meer.",
};

export default function TevredenKlantenPage() {
  return (
    <>
      <CasesHero />
      <CaseGrid />
      <IndustryFit />
      <TestimonialStrip />
      <CasesCTA />
    </>
  );
}
