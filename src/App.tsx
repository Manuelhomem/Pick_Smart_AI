import { useCallback, useEffect, useState } from 'react';
import { AboutTeamSection } from './components/AboutTeamSection';
import { EarlyAccessModal } from './components/EarlyAccessModal';
import { FaqContactSection } from './components/FaqContactSection';
import { FeaturesPricingSection } from './components/FeaturesPricingSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSearchSection } from './components/HeroSearchSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { NewsRoadmapSection } from './components/NewsRoadmapSection';
import { SocialProofSection } from './components/SocialProofSection';
import { NavSectionId } from './types/picksmart';

const SECTION_IDS: NavSectionId[] = [
  'inicio',
  'como-funciona',
  'planos',
  'equipa',
  'faq',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('inicio');
  const [focusedScenarioId, setFocusedScenarioId] = useState<string | null>(
    null
  );
  const [preselectedPlan, setPreselectedPlan] = useState<string | null>(null);
  const [isEarlyAccessModalOpen, setIsEarlyAccessModalOpen] = useState(false);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as NavSectionId);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: NavSectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenEarlyAccessModal = useCallback(() => {
    setIsEarlyAccessModalOpen(true);
  }, []);

  const handleGoToContactSection = useCallback(() => {
    setActiveSection('faq');
    const waitlistEl = document.getElementById('lista-acesso');
    if (waitlistEl) {
      waitlistEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const nameInput = document.getElementById(
        'waitlist-name'
      ) as HTMLInputElement | null;
      if (nameInput) {
        setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
      }
    }
  }, []);

  const handleCompareClick = useCallback((scenarioId: string) => {
    setFocusedScenarioId(scenarioId);
    setActiveSection('planos');
    const compareEl = document.getElementById('comparador-lado-a-lado');
    if (compareEl) {
      compareEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  const handleSelectPlan = useCallback((planName: string) => {
    setPreselectedPlan(planName);
    setIsEarlyAccessModalOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B192C]">
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onEarlyAccessClick={handleOpenEarlyAccessModal}
      />

      <main className="flex-1">
        <HeroSearchSection
          onEarlyAccessClick={handleOpenEarlyAccessModal}
          onCompareClick={handleCompareClick}
        />

        <SocialProofSection
          onEarlyAccessClick={handleOpenEarlyAccessModal}
        />

        <HowItWorksSection />

        <FeaturesPricingSection
          focusedScenarioId={focusedScenarioId}
          onSelectPlan={handleSelectPlan}
        />

        <AboutTeamSection />

        <NewsRoadmapSection />

        <FaqContactSection preselectedPlan={preselectedPlan} />
      </main>

      <Footer onNavigate={handleNavigate} />

      <EarlyAccessModal
        isOpen={isEarlyAccessModalOpen}
        initialPlan={preselectedPlan}
        onClose={() => setIsEarlyAccessModalOpen(false)}
        onGoToContactSection={handleGoToContactSection}
      />
    </div>
  );
}
