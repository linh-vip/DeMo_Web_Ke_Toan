import { useScrollReveal } from '../../hooks/useScrollReveal';
import AboutCtaSection from './sections/AboutCtaSection';
import AboutHeroSection from './sections/AboutHeroSection';
import CoreValuesSection from './sections/CoreValuesSection';
import LeadershipTeamSection from './sections/LeadershipTeamSection';
import StoryAndLegalSection from './sections/StoryAndLegalSection';

export default function AboutPage() {
  useScrollReveal();

  return (
    <>
      <AboutHeroSection />
      <StoryAndLegalSection />
      <CoreValuesSection />
      <LeadershipTeamSection />
      <AboutCtaSection />
    </>
  );
}
