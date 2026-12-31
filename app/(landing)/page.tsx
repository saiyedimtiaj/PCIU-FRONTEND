import { Suspense } from "react";

import HeroSection from "./_ui/HeroSection";
import NoticeMarquee from "./_ui/NoticeMarquee";
import VCMessage from "./_ui/VCMessage";
import Faculties from "./_ui/Faculties";
import Admissions from "./_ui/Admissions";
import Research from "./_ui/Research";
import CampusLife from "./_ui/CampusLife";
import NewsEvents from "./_ui/NewsEvents";
import Stats from "./_ui/Stats";
import Keyperson from "./_ui/keypreson";

import SectionReveal from "@/components/shared/SectionReveal";

import ProgramFinderSection from "./ProgramFinderSection";

import GallerySection from "./GallerySection";
import HeroSkeleton from "./_ui/HeroSkeleton";

export default function Page() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 text-highlight-foreground px-4 py-2 rounded-lg z-50 bg-white"
      >
        Skip to main content
      </a>

      <main id="main-content">
        {/* Priority Content */}

        <Suspense fallback={<HeroSkeleton />}>
          <HeroSection />
        </Suspense>

        <Stats />

        <NoticeMarquee />

        <Keyperson />

        <VCMessage />

        {/* Independent API Section */}
        <Suspense fallback={null}>
          <ProgramFinderSection />
        </Suspense>

        <SectionReveal>
          <Faculties />
        </SectionReveal>

        <SectionReveal>
          <Admissions />
        </SectionReveal>

        <SectionReveal>
          <Research />
        </SectionReveal>

        {/* Independent Gallery API */}
        <Suspense fallback={null}>
          <SectionReveal>
            <GallerySection />
          </SectionReveal>
        </Suspense>

        <SectionReveal>
          <CampusLife />
        </SectionReveal>

        <SectionReveal>
          <NewsEvents />
        </SectionReveal>
      </main>
    </>
  );
}
