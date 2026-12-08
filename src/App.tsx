import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { BlueprintCurtainIntro } from './components/layout/BlueprintCurtainIntro';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ScrollProgressBar } from './components/layout/ScrollProgressBar';
import { SocialDock } from './components/layout/SocialDock';
import { CommandPalette } from './components/ui/CommandPalette';
import { ResumeModal } from './components/ui/ResumeModal';
import {
  PortfolioUIProvider,
  usePortfolioUI,
} from './context/PortfolioUIContext';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToHashManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (hash) {
      const targetId = hash.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
        });
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:slug" element={<CaseStudyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  );
}

function GlobalOverlays() {
  const {
    isCommandOpen,
    isResumeOpen,
    closeCommandPalette,
    openResumeModal,
    closeResumeModal,
  } = usePortfolioUI();

  return (
    <>
      <ScrollProgressBar />
      <BlueprintCurtainIntro />
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={closeCommandPalette}
        onOpenResume={openResumeModal}
      />
      <ResumeModal isOpen={isResumeOpen} onClose={closeResumeModal} />
    </>
  );
}

export function AppRoutes() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioUIProvider>
        <ScrollToHashManager />
        <GlobalOverlays />
        <div className="flex min-h-screen flex-col bg-bg text-ink">
          <Navbar />
          <SocialDock />
          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 focus:outline-none"
          >
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </PortfolioUIProvider>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
