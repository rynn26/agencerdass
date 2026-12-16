import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AppGallerySection } from './components/AppGallerySection';
import { AppGuidePage } from './components/AppGuidePage';
import { CompatibilityMarqueeSection } from './components/CompatibilityMarqueeSection';
import { DownloadModal } from './components/DownloadModal';
import { FaqSection } from './components/FaqSection';
import { FeaturesBentoSection } from './components/FeaturesBentoSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { InteractiveDemoSection } from './components/InteractiveDemoSection';
import { EASE_OUT_EXPO } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { ReleaseNotesSection } from './components/ReleaseNotesSection';
import { SavingsCalculatorSection } from './components/SavingsCalculatorSection';
import { StickyMobileDownloadBar } from './components/StickyMobileDownloadBar';
import { useAppReleases } from './services/releasesService';

export type ActiveView = 'home' | 'guide';

export default function App() {
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const { releases, latest, isLive } = useAppReleases();
  const [activeView, setActiveView] = useState<ActiveView>(() =>
    window.location.hash === '#panduan' ? 'guide' : 'home'
  );

  useEffect(() => {
    const handleHashChange = () => {
      setActiveView(window.location.hash === '#panduan' ? 'guide' : 'home');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToGuide = () => {
    setActiveView('guide');
    if (window.location.hash !== '#panduan') {
      window.history.pushState(null, '', '#panduan');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = (sectionId?: string) => {
    setActiveView('home');
    if (sectionId) {
      window.history.pushState(null, '', `#${sectionId}`);
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      });
    } else {
      window.history.pushState(null, '', window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openDownloadModal = () => setIsDownloadModalOpen(true);
  const closeDownloadModal = () => setIsDownloadModalOpen(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111827]">
        <Navbar
          activeView={activeView}
          onNavigateHome={navigateToHome}
          onNavigateGuide={navigateToGuide}
          onOpenDownload={openDownloadModal}
        />

        <AnimatePresence mode="wait">
          {activeView === 'guide' ? (
            <motion.div
              key="guide"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            >
              <AppGuidePage
                onBack={() => navigateToHome()}
                onOpenDownload={openDownloadModal}
              />
            </motion.div>
          ) : (
            <motion.main
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            >
              <HeroSection
                onOpenDownload={openDownloadModal}
                latestVersionLabel={`v${latest.versionName}`}
              />
              <CompatibilityMarqueeSection />
              <InteractiveDemoSection onOpenDownload={openDownloadModal} />
              <AppGallerySection />
              <FeaturesBentoSection onOpenGuide={navigateToGuide} />
              <ProblemSolutionSection />
              <HowItWorksSection />
              <SavingsCalculatorSection onOpenDownload={openDownloadModal} />
              <PricingSection onOpenDownload={openDownloadModal} />
              <ReleaseNotesSection
                releases={releases}
                latest={latest}
                isLive={isLive}
                onOpenDownload={openDownloadModal}
              />
              <FaqSection />
              <FinalCtaSection onOpenDownload={openDownloadModal} />
            </motion.main>
          )}
        </AnimatePresence>

        <Footer
          onNavigateHome={navigateToHome}
          onNavigateGuide={navigateToGuide}
          onOpenDownload={openDownloadModal}
          latestVersionLabel={`v${latest.versionName}`}
        />
        <FloatingWhatsApp />
        <StickyMobileDownloadBar
          latestRelease={latest}
          isModalOpen={isDownloadModalOpen}
          onOpenDownload={openDownloadModal}
        />

        <DownloadModal
          isOpen={isDownloadModalOpen}
          onClose={closeDownloadModal}
          latestRelease={latest}
        />
      </div>
    </MotionConfig>
  );
}
