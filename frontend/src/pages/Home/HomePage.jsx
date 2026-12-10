import { useScrollReveal } from '../../hooks/useScrollReveal';
import CommitmentSection from './sections/CommitmentSection';
import ContactSection from './sections/ContactSection';
import HeroSection from './sections/HeroSection';
import MetricsSection from './sections/MetricsSection';
import PricingSection from './sections/PricingSection';
import ProcessSection from './sections/ProcessSection';
import ServicesSection from './sections/ServicesSection';

export default function HomePage() {
  useScrollReveal();

  return (
    <>
      <HeroSection />
      <MetricsSection />
      <ServicesSection />
      <PricingSection />
      <ProcessSection />
      <CommitmentSection />
      <ContactSection />
    </>
  );
}
