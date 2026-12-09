import { useCallback, useEffect, useRef, useState } from 'react';
import FloatingZalo from './components/common/FloatingZalo';
import SkipLink from './components/common/SkipLink';
import Toast from './components/common/Toast';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import CommitmentSection from './components/sections/CommitmentSection';
import ContactSection from './components/sections/ContactSection';
import HeroSection from './components/sections/HeroSection';
import MetricsSection from './components/sections/MetricsSection';
import PricingSection from './components/sections/PricingSection';
import ProcessSection from './components/sections/ProcessSection';
import ServicesSection from './components/sections/ServicesSection';
import { BILLING_CYCLES } from './data/pricingData';
import { useConsultationForm } from './hooks/useConsultationForm';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  useScrollReveal();

  const [billingCycle, setBillingCycle] = useState(BILLING_CYCLES.QUARTERLY);
  const [activeSection, setActiveSection] = useState('');
  const [toast, setToast] = useState({
    isVisible: false,
    title: '',
    message: '',
  });
  const toastTimerRef = useRef(null);

  const hideToast = useCallback(() => {
    setToast((prev) => ({ ...prev, isVisible: false }));
  }, []);

  const showToast = useCallback(
    ({ title, message }) => {
      setToast({ isVisible: true, title, message });

      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }

      toastTimerRef.current = setTimeout(() => {
        hideToast();
      }, 5000);
    },
    [hideToast]
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    if (!sections.length) return undefined;

    const updateActiveSection = () => {
      const scrollPos = window.scrollY + 140;
      let currentId = '';

      sections.forEach((section) => {
        if (scrollPos >= section.offsetTop) {
          currentId = section.getAttribute('id') || '';
        }
      });

      setActiveSection(currentId);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  const { values, errors, refs, handleChange, prefillService, handleSubmit } =
    useConsultationForm({ onSuccess: showToast });

  return (
    <>
      <SkipLink />
      <Header activeSection={activeSection} />

      <main id="main" tabIndex={-1}>
        <HeroSection onSelectService={prefillService} />
        <MetricsSection />
        <ServicesSection onSelectService={prefillService} />
        <PricingSection
          billingCycle={billingCycle}
          onBillingCycleChange={setBillingCycle}
          onSelectService={prefillService}
        />
        <ProcessSection />
        <CommitmentSection />
        <ContactSection
          values={values}
          errors={errors}
          refs={refs}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />
      </main>

      <Footer />
      <FloatingZalo />
      <Toast
        isVisible={toast.isVisible}
        title={toast.title}
        message={toast.message}
        onClose={hideToast}
      />
    </>
  );
}
