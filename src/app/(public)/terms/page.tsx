import InformationTabs from "@/components/sections/information/InformationTabs";
import type { Metadata } from "next";
import TermsContentSection from "@/components/sections/information/TermsContentSection";
import PageHeroSection from "@/components/sections/shared/PageHeroSection";
import { createPublicMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPublicMetadata({ title: "قوانین و مقررات", image: "/images/terms/slider.png" });

export default function page() {
  return (
    <>
      <PageHeroSection image="/images/terms/slider.png" title="قوانین ترخینه" />
      <InformationTabs activeTab="terms" />
      <TermsContentSection />
    </>
  );
}
