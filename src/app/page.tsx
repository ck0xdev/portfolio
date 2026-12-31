import { Preloader } from "@/components/ui/Preloader";
import { BackToTop } from "@/components/ui/BackToTop";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { buildStructuredData } from "@/lib/seo";

const STRUCTURED_DATA = buildStructuredData();

export default function Home() {
  return (
    <SmoothScroll>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c"),
        }}
      />

      <Preloader />
      <BackToTop />

      <div className="flex min-h-full flex-col">
        <Navbar />

        <main id="main-content" className="flex-1">
          <HeroSection />
          <AboutSection />
          <WorkSection />
          <ExperienceSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
