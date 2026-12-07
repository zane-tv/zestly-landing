import { ArchitectureSection } from "@/components/ArchitectureSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { Footer } from "@/components/Footer";
import { FrostedGlassSandbox } from "@/components/FrostedGlassSandbox";
import { HeroSection } from "@/components/HeroSection";
import { InstallAndFaqSection } from "@/components/InstallAndFaqSection";
import { ModelsSection } from "@/components/ModelsSection";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <CapabilitiesSection />
        <FrostedGlassSandbox />
        <ModelsSection />
        <ArchitectureSection />
        <InstallAndFaqSection />
      </main>
      <Footer />
    </>
  );
}
