import { ContactSection } from '~/components/sections/Contact/Contact';

import { AboutSection } from './sections/About/About';
import { ExperienceStrip } from './sections/ExperienceStrip/ExperienceStrip';
import { HeroSection } from './sections/Hero/Hero';
import { ProjectsSection } from './sections/Projects/Projects';
import { WeekendProjectsSection } from './sections/WeekendProjects/WeekendProjects';

export function HomeScreen() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <WeekendProjectsSection />
      <ExperienceStrip />
      <ContactSection />
    </>
  );
}
