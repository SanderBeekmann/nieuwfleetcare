import { AboutHero } from "@/components/sections/over-ons/AboutHero";
import { MissionVision } from "@/components/sections/over-ons/MissionVision";
import { AboutCapabilities } from "@/components/sections/over-ons/AboutCapabilities";
import { OurStory } from "@/components/sections/over-ons/OurStory";
import { WhyLEV } from "@/components/sections/over-ons/WhyLEV";
import { Values } from "@/components/sections/over-ons/Values";
import { TeamPreview } from "@/components/sections/over-ons/TeamPreview";
import { AboutCTA } from "@/components/sections/over-ons/AboutCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Over ons — FleetCare Connect",
  description:
    "Missie, visie en verhaal van FleetCare Connect. Voor vlootbeheerders en bedrijven met LEV-voertuigen.",
};

export default function OverOnsPage() {
  return (
    <>
      <AboutHero />
      <MissionVision />
      <AboutCapabilities />
      <OurStory />
      <WhyLEV />
      <Values />
      <TeamPreview />
      <AboutCTA />
    </>
  );
}
