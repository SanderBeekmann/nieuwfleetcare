import { HomeHero } from "@/components/sections/home/HomeHero";
import { WhatWeDo } from "@/components/sections/home/WhatWeDo";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { Benefits } from "@/components/sections/home/Benefits";
import { Plans } from "@/components/sections/home/Plans";
import { UseCasePreview } from "@/components/sections/home/UseCasePreview";
import { PartnerNetwork } from "@/components/sections/home/PartnerNetwork";
import { FAQ } from "@/components/sections/shared/FAQ";
import { ContactInline } from "@/components/sections/shared/ContactInline";
import { faqHome } from "@/content/faq-home";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <div className="relative z-10 bg-white">
        <WhatWeDo />
        <HowItWorks />
      <Benefits />
      <Plans />
      <UseCasePreview />
      <PartnerNetwork />
      <FAQ items={faqHome} />
        <ContactInline />
      </div>
    </>
  );
}
