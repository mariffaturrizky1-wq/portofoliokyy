import { PageTransition } from '../components/layout/PageTransition';
import { AboutSkillsSection } from '../components/sections/AboutSkillsSection';
import { BlueprintScrollShowcase } from '../components/sections/BlueprintScrollShowcase';
import { ContactSection } from '../components/sections/ContactSection';
import { FullStackWorkflowSection } from '../components/sections/FullStackWorkflowSection';
import { HeroSection } from '../components/sections/HeroSection';
import { WorkGallerySection } from '../components/sections/WorkGallerySection';

export function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <BlueprintScrollShowcase />
      <WorkGallerySection />
      <FullStackWorkflowSection />
      <AboutSkillsSection />
      <ContactSection />
    </PageTransition>
  );
}
