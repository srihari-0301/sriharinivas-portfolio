import { motion } from 'framer-motion';
import { HeroSection } from '../components/HeroSection';
import { TechEnvironment3D } from '../components/TechEnvironment3D';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { JourneySection } from '../components/JourneySection';
import { SiliconVisionSection } from '../components/SiliconVisionSection';
import { ContactSection } from '../components/ContactSection';

export function HomePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <HeroSection />
      <TechEnvironment3D />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <JourneySection />
      <SiliconVisionSection />
      <ContactSection />
    </motion.main>
  );
}
