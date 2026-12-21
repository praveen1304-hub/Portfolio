import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsStrip from './components/StatsStrip';
import About from './components/About';
import Skills from './components/Skills';
import WhatIBuild from './components/WhatIBuild';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import MyJourney from './components/MyJourney';
import CollaborationCTA from './components/CollaborationCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [appReady, setAppReady] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const handlePreloaderComplete = useCallback(() => {
    setAppReady(true);
  }, []);

  useEffect(() => {
    // Keep URL clean without hash fragments and always open at the top
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });

    const onScroll = () => {
      setShowTopBtn(window.scrollY > 460);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar isReady={appReady} />
      <main>
        <Hero isReady={appReady} />
        <StatsStrip />
        <About />
        <Skills />
        <WhatIBuild />
        <Projects
          activeProject={activeProject}
          onSelectProject={setActiveProject}
          onCloseProject={() => setActiveProject(null)}
        />
        <Experience />
        <Certifications />
        <MyJourney />
        <CollaborationCTA />
        <Contact />
      </main>
      <Footer />

      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            className="back-to-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            initial={{ opacity: 0, scale: 0.78, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.78, y: 14 }}
            whileHover={{ y: -3, scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          >
            <ArrowUp size={20} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
