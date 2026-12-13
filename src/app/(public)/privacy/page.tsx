import InformationTabs from "@/components/sections/information/InformationTabs";
import type { Metadata } from "next";
import PrivacyContentSection from "@/components/sections/information/PrivacyContentSection";
import PageHeroSection from "@/components/sections/shared/PageHeroSection";
import { createPublicMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPublicMetadata({ title: "حریم خصوصی", image: "/images/privacy/slider.png" });

export default function PrivacyPage() {
  return (
    <>
      <PageHeroSection
        image="/images/privacy/slider.png"
        title="حریم شخصی کاربران"
      />
      <InformationTabs activeTab="privacy" />
      <PrivacyContentSection />
    </>
  );
}
