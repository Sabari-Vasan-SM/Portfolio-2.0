import { useEffect } from "react";
import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import OpenSourceSection from "@/components/OpenSourceSection";
import ExperienceSection from "@/components/ExperienceSection";
import CertificationsSection from "@/components/CertificationsSection";
import TerminalSection from "@/components/TerminalSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";
import ChatBot from "@/components/ChatBot";
import ClickCursor from "@/components/ClickCursor";
import DotGrid from "@/components/DotGrid";

const Index = () => {
  useEffect(() => {
    const prevScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    return () => {
      window.history.scrollRestoration = prevScrollRestoration;
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="fixed inset-0 z-0 pointer-events-none transform-gpu">
        <DotGrid
          dotSize={5}
          gap={16}
          baseColor="#2e2e2e"
          activeColor="#c6c6c6"
          proximity={100}
          shockRadius={250}
          shockStrength={4}
          resistance={750}
          returnDuration={1.5}
        />
      </div>

      <div className="fixed inset-0 z-[1] bg-background/70" />

      <div className="relative z-10">
        <ClickCursor />
        <NavBar />

        {/* Stepped Top & Bottom Screen Blur (subtle progressive steps) */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-30">
          {[
            { height: "h-28", blur: "1px", mask: "linear-gradient(to bottom, black 0%, transparent 100%)", desktopOnly: false },
            { height: "h-20", blur: "2px", mask: "linear-gradient(to bottom, black 0%, transparent 100%)", desktopOnly: true },
            { height: "h-12", blur: "3.5px", mask: "linear-gradient(to bottom, black 0%, transparent 100%)", desktopOnly: false },
            { height: "h-7", blur: "5px", mask: "linear-gradient(to bottom, black 0%, transparent 100%)", desktopOnly: true },
          ].map((step, i) => (
            <div
              key={`top-blur-${i}`}
              className={`absolute inset-x-0 top-0 ${step.height}${step.desktopOnly ? " hidden md:block" : ""}`}
              style={{
                backdropFilter: `blur(${step.blur})`,
                WebkitBackdropFilter: `blur(${step.blur})`,
                maskImage: step.mask,
                WebkitMaskImage: step.mask,
              }}
            />
          ))}
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background/40 to-transparent" />
        </div>

        <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-0 z-30">
          {[
            { height: "h-40", blur: "1px", mask: "linear-gradient(to top, black 0%, transparent 100%)", desktopOnly: false },
            { height: "h-28", blur: "2px", mask: "linear-gradient(to top, black 0%, transparent 100%)", desktopOnly: true },
            { height: "h-20", blur: "3.5px", mask: "linear-gradient(to top, black 0%, transparent 100%)", desktopOnly: false },
            { height: "h-10", blur: "5px", mask: "linear-gradient(to top, black 0%, transparent 100%)", desktopOnly: true },
          ].map((step, i) => (
            <div
              key={`bottom-blur-${i}`}
              className={`absolute inset-x-0 bottom-0 ${step.height}${step.desktopOnly ? " hidden md:block" : ""}`}
              style={{
                backdropFilter: `blur(${step.blur})`,
                WebkitBackdropFilter: `blur(${step.blur})`,
                maskImage: step.mask,
                WebkitMaskImage: step.mask,
              }}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-background/45 to-transparent" />
        </div>

        <div aria-hidden="true" className="pointer-events-none fixed inset-y-0 right-0 z-30 hidden md:block">
          {[
            { width: "w-14", blur: "1px", mask: "linear-gradient(to left, black 0%, transparent 100%)" },
            { width: "w-10", blur: "2px", mask: "linear-gradient(to left, black 0%, transparent 100%)" },
            { width: "w-6", blur: "3.5px", mask: "linear-gradient(to left, black 0%, transparent 100%)" },
            { width: "w-3", blur: "5px", mask: "linear-gradient(to left, black 0%, transparent 100%)" },
          ].map((step, i) => (
            <div
              key={`right-blur-${i}`}
              className={`absolute inset-y-0 right-0 ${step.width}`}
              style={{
                backdropFilter: `blur(${step.blur})`,
                WebkitBackdropFilter: `blur(${step.blur})`,
                maskImage: step.mask,
                WebkitMaskImage: step.mask,
              }}
            />
          ))}
          <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background/35 to-transparent" />
        </div>
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <OpenSourceSection />
          <ExperienceSection />
          <CertificationsSection />
          <TerminalSection />
          <ContactSection />
        </main>
        <FooterSection />
        <ChatBot />
      </div>
    </div>
  );
};

export default Index;
