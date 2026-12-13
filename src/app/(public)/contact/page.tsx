import ContactBranchesSection from "@/components/sections/contact/ContactBranchesSection";
import type { Metadata } from "next";
import PageHeroSection from "@/components/sections/shared/PageHeroSection";
import { createPublicMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPublicMetadata({ title: "تماس با ترخینه", image: "/images/contact/slider.png" });

export default function ContactPage() {
  return (
    <>
      <PageHeroSection
        image="/images/contact/slider.png"
        title="با ترخینه در تماس باشید."
      />
      <ContactBranchesSection />
    </>
  );
}
