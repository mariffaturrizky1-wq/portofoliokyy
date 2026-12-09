import { PageTransition } from '../components/layout/PageTransition';
import { AboutSkillsSection } from '../components/sections/AboutSkillsSection';
import { ContactSection } from '../components/sections/ContactSection';
import { ExecutiveValueSection } from '../components/sections/ExecutiveValueSection';
import { HeroSection } from '../components/sections/HeroSection';
import { SkillsRingSection } from '../components/sections/SkillsRingSection';
import { WorkGallerySection } from '../components/sections/WorkGallerySection';

export function HomePage() {
  return (
    <PageTransition>
      {/* Wallpaper #1: Beach Cliffs */}
      <HeroSection />
      {/* Light Surface: Screenshot 3 Circular Progress Skill Cards + Live Hosted Projects */}
      <SkillsRingSection />
      <WorkGallerySection />
      {/* Wallpaper #2: Golden Sunset Beach — CEO & Recruiter Value Proposition */}
      <ExecutiveValueSection />
      {/* Light Surface: About & Semester 1–5 Experience */}
      <AboutSkillsSection />
      {/* Wallpaper #3: Aerial Turquoise Beach — Contact & Footer */}
      <ContactSection />
    </PageTransition>
  );
}
