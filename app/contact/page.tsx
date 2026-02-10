import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactOptions } from "@/components/sections/contact/ContactOptions";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { ReasonToContact } from "@/components/sections/contact/ReasonToContact";
import { FAQ } from "@/components/sections/shared/FAQ";
import { faqContact } from "@/content/faq-contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — FleetCare Connect",
  description:
    "Neem contact op voor vragen, offertes of een gesprek. We reageren binnen enkele werkdagen.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactOptions />
      <ContactForm />
      <ReasonToContact />
      <FAQ title="Contact — veelgestelde vragen" items={faqContact} />
    </>
  );
}
