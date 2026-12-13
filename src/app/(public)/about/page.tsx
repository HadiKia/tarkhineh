import AboutDescriptionSection from "@/components/sections/about/AboutDescriptionSection";
import AboutValuesSection from "@/components/sections/about/AboutValuesSection";
import type { Metadata } from "next";
import PageHeroSection from "@/components/sections/shared/PageHeroSection";
import { createPublicMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPublicMetadata({ title: "درباره ترخینه", image: "/images/about/slider.png" });

export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col">
      <PageHeroSection
        image="/images/about/slider.png"
        title="درباره ترخینه بیشتر بدانید!"
      />
      <AboutDescriptionSection />
      <div className="mt-auto">
        <AboutValuesSection />
      </div>
    </div>
  );
}
