import FaqContentSection from "@/components/sections/information/FaqContentSection";
import type { Metadata } from "next";
import InformationTabs from "@/components/sections/information/InformationTabs";
import PageHeroSection from "@/components/sections/shared/PageHeroSection";
import { createPublicMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPublicMetadata({ title: "پرسش‌های متداول", image: "/images/faq/slider.png" });

export default function FaqPage() {
  return (
    <>
      <PageHeroSection
        image="/images/faq/slider.png"
        title="سوالات متداول از ترخینه"
      />
      <InformationTabs activeTab="faq" />
      <FaqContentSection />
    </>
  );
}
