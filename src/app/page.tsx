import { WeddingExperience } from "@/components/layout/WeddingExperience";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ScheduleSection } from "@/components/sections/ScheduleSection";
import { VenueSection } from "@/components/sections/VenueSection";
import { WishesSection } from "@/components/sections/WishesSection";

export default function Home() {
  return (
    <>
      {/* Without JavaScript, skip the envelope and show the invitation directly. */}
      <noscript>
        <style>{`[data-envelope]{display:none!important}body{overflow:auto!important}`}</style>
      </noscript>
      <WeddingExperience>
        <main className="overflow-x-clip">
          <HeroSection />
          <CountdownSection />
          <ScheduleSection />
          <VenueSection />
          <GallerySection />
          <WishesSection />
        </main>
        <FooterSection />
      </WeddingExperience>
    </>
  );
}
