import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FreelanceConversionSection } from "@/components/FreelanceConversionSection";
import { Hero } from "@/components/Hero";
import {
  AmbientBackground,
  MotionProvider,
} from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TechStackSection } from "@/components/TechStackSection";
import { WhyWorkWithMeSection } from "@/components/WhyWorkWithMeSection";

export default function Home() {
  return (
    <MotionProvider>
      <div className="relative flex min-h-screen flex-col">
        <AmbientBackground />
        <Navbar />
        <main id="main-content" className="flex-1">
          <Hero />
          <FreelanceConversionSection />
          <ServicesSection />
          <TechStackSection />
          <ProjectsSection />
          <AboutSection />
          <ProcessSection />
          <WhyWorkWithMeSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
