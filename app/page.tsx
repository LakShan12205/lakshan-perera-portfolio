import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { FeaturedCaseStudySection } from "@/components/sections/featured-case-study-section";
import { Footer } from "@/components/sections/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { Navbar } from "@/components/sections/navbar";
import { ProofOfWorkSection } from "@/components/sections/proof-of-work-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SecureDevelopmentProcessSection } from "@/components/sections/secure-development-process-section";
import { SecurityMindsetSection } from "@/components/sections/security-mindset-section";
import { ServicesSection } from "@/components/sections/services-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { TrustCardsSection } from "@/components/sections/trust-cards-section";
import { WhyWorkSection } from "@/components/sections/why-work-section";
import { BackToTopButton } from "@/components/ui/back-to-top-button";
import { portfolioContent } from "@/data/portfolio-content";

export default function HomePage() {
  return (
    <main className="relative overflow-x-hidden">
      <div className="absolute inset-0 -z-10 bg-grid bg-[size:70px_70px] opacity-[0.05]" />
      <div className="absolute left-1/2 top-0 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-cyber-500/15 blur-[120px]" />
      <div className="absolute left-[8%] top-[14rem] -z-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-[120px]" />
      <div className="absolute right-[6%] top-[32rem] -z-10 h-64 w-64 rounded-full bg-violet-400/10 blur-[140px]" />
      <div className="absolute left-[18%] top-[72rem] -z-10 h-60 w-60 rounded-full bg-emerald-300/8 blur-[110px]" />
      <div className="absolute right-[16%] top-[132rem] -z-10 h-72 w-72 rounded-full bg-cyan-400/8 blur-[135px]" />
      <div className="absolute left-[10%] top-[198rem] -z-10 h-64 w-64 rounded-full bg-emerald-300/8 blur-[120px]" />

      <Navbar navItems={portfolioContent.navigation} />
      <HeroSection hero={portfolioContent.hero} />
      <TrustCardsSection cards={portfolioContent.trustCards} />
      <ProofOfWorkSection />
      <AboutSection about={portfolioContent.about} />
      <FeaturedCaseStudySection />
      <ExperienceSection experience={portfolioContent.experience} />
      <ServicesSection services={portfolioContent.services} />
      <SecureDevelopmentProcessSection />
      <SecurityMindsetSection items={portfolioContent.securityMindset} />
      <ProjectsSection projects={portfolioContent.projects} />
      <SkillsSection groups={portfolioContent.skills} />
      <WhyWorkSection trust={portfolioContent.whyWork} />
      <ContactSection contact={portfolioContent.contact} />
      <Footer footer={portfolioContent.footer} />
      <BackToTopButton />
    </main>
  );
}
