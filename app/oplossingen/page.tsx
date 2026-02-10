import { SolutionsHero } from "@/components/sections/oplossingen/SolutionsHero";
import { PlanComparison } from "@/components/sections/oplossingen/PlanComparison";
import { PlanDetails } from "@/components/sections/oplossingen/PlanDetails";
import { EnterpriseBlock } from "@/components/sections/oplossingen/EnterpriseBlock";
import { ImplementationOverview } from "@/components/sections/oplossingen/ImplementationOverview";
import { SecurityAndReliability } from "@/components/sections/oplossingen/SecurityAndReliability";
import { FAQ } from "@/components/sections/shared/FAQ";
import { ContactInline } from "@/components/sections/shared/ContactInline";
import { faqOplossingen } from "@/content/faq-oplossingen";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Oplossingen — FleetCare Connect",
  description:
    "Abonnementen en oplossingen voor LEV-vlootbeheer: Starter, Professional en Enterprise. Vergelijk plannen en vraag een offerte aan.",
};

export default function OplossingenPage() {
  return (
    <>
      <SolutionsHero />
      <PlanComparison />
      <PlanDetails />
      <EnterpriseBlock />
      <ImplementationOverview />
      <SecurityAndReliability />
      <FAQ title="Veelgestelde vragen over prijzen en plannen" items={faqOplossingen} />
      <ContactInline />
    </>
  );
}
