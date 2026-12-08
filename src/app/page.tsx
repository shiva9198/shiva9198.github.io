'use client';

import { useEffect, useState } from 'react';
import { HeroSection } from '@/components/sections/hero-section';
import { AboutSection } from '@/components/sections/about-section';
import { SkillsSection } from '@/components/sections/skills-section';
import { CurrentWorkSection } from '@/components/sections/current-work-section';
import { EducationSection } from '@/components/sections/education-section';
import { CertificatesSection } from '@/components/sections/certificates-section';
import { ExperienceSection } from '@/components/sections/experience-section';
import { ProjectsSection } from '@/components/sections/projects-section';
import { ContributionsSection } from '@/components/sections/contributions-section';
import { ContactSection } from '@/components/sections/contact-section';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen text-foreground">
      <Navigation />
      
      <main className="relative">
        {/* Hero Section */}
        <section id="hero">
          <HeroSection />
        </section>

        {/* Projects Section */}
        <ProjectsSection />

        {/* About Section */}
        <AboutSection />

        {/* Skills Section */}
        <SkillsSection />

        {/* Current Work Section */}
        <CurrentWorkSection />

        {/* Education Section */}
        <EducationSection />

        {/* Certificates Section */}
        <CertificatesSection />

        {/* Experience Section */}
        <ExperienceSection />

        {/* Public Contributions Section */}
        <ContributionsSection />

        {/* Contact Section */}
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
