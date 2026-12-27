import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProgramsSection } from './components/ProgramsSection';
import { LearningBandSection } from './components/LearningBandSection';
import { AdmissionsBannerSection } from './components/AdmissionsBannerSection';
import { CampusLifeSection } from './components/CampusLifeSection';
import { AdmissionsContactSection } from './components/AdmissionsContactSection';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { NAV_ITEMS } from './data/schoolData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [preselectedClass, setPreselectedClass] = useState<string>('');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (NAV_ITEMS.some((item) => item.id === sectionId)) {
        setActiveSection(sectionId);
      }
    }
  }, []);

  const handleSelectClass = useCallback(
    (classLabel: string) => {
      setPreselectedClass(classLabel);
      scrollToSection('admissions-form');
    },
    [scrollToSection]
  );

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 520);
      const scrollMarker = window.scrollY + 150;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#17263D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0B254B] focus:text-white"
      >
        Skip to main content
      </a>

      <Header activeSection={activeSection} onNavigate={scrollToSection} />

      <main id="main-content" className="flex-1">
        <HeroSection
          onApply={() => scrollToSection('admissions-form')}
          onExplore={() => scrollToSection('programs')}
        />
        <ProgramsSection
          onSelectClass={handleSelectClass}
          onViewAll={() => scrollToSection('admissions-form')}
        />
        <LearningBandSection
          onDiscover={() => scrollToSection('life')}
          onApply={() => scrollToSection('admissions-form')}
        />
        <AdmissionsBannerSection onEnquire={() => scrollToSection('admissions-form')} />
        <CampusLifeSection />
        <AdmissionsContactSection preselectedClass={preselectedClass} />
      </main>

      <Footer onNavigate={scrollToSection} />

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`fixed bottom-[86px] right-6 z-30 h-10 w-10 rounded-full bg-[#0B254B] text-[#F4C430] shadow-lg flex items-center justify-center hover:bg-[#123F85] hover:-translate-y-0.5 transition-all duration-200 ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>

      <WhatsAppWidget />
    </div>
  );
}
