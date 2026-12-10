import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HireSection } from "@/components/HireSection";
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
          <ServicesSection />
          <ProjectsSection />
          <ProcessSection />
          <TechStackSection />
          <CredentialsSection />
          <AboutSection />
          <WhyWorkWithMeSection />
          <HireSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
