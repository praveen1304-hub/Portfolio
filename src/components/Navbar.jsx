import React, { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { BrandLogo } from '../assets/icons/BrandLogo';
import { MOTION_EASE, scrollToSection } from './MotionPrimitives';
import { navLinks, personalInfo } from '../data/portfolioData';

export default function Navbar({ isReady = true }) {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (id) => {
    setActiveSection(id);
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX: shouldReduceMotion ? scrollYProgress : scaleX }}
        aria-hidden="true"
      />
      <motion.header
        className={`navbar-wrapper ${isScrolled ? 'scrolled' : ''}`}
        initial={shouldReduceMotion ? false : { y: -76, opacity: 0 }}
        animate={isReady || shouldReduceMotion ? { y: 0, opacity: 1 } : { y: -76, opacity: 0 }}
        transition={{ duration: 0.52, ease: MOTION_EASE }}
      >
        <div className="container navbar-inner">
          <motion.button
            type="button"
            className="brand-link"
            onClick={() => handleLinkClick('home')}
            aria-label="Praveen R Home"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
            animate={isReady || shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
            transition={{ duration: 0.42, delay: 0.08, ease: MOTION_EASE }}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          >
            <motion.span
              className="brand-logo-badge"
              whileHover={shouldReduceMotion ? undefined : { rotate: -8, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 360, damping: 18 }}
            >
              <BrandLogo size={24} />
            </motion.span>
            <span className="brand-text">
              {personalInfo.brandName}
              <span className="brand-initial">{personalInfo.lastInitial}</span>
            </span>
          </motion.button>

          <nav aria-label="Primary navigation" className="desktop-nav">
            <ul className="nav-links">
              {navLinks.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
                    animate={isReady || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.34, delay: 0.1 + idx * 0.04, ease: MOTION_EASE }}
                  >
                    <button
                      type="button"
                      className={`nav-link ${isActive ? 'active' : ''}`}
                      onClick={() => handleLinkClick(item.id)}
                      aria-current={isActive ? 'true' : undefined}
                    >
                      <span className="nav-link-text">{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="activeNavIndicator"
                          className="nav-link-indicator"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        />
                      )}
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <motion.div
            className="nav-actions"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
            animate={isReady || shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 }}
            transition={{ duration: 0.42, delay: 0.22, ease: MOTION_EASE }}
          >
            <a
              href={personalInfo.resumePath}
              download="Praveen_R_Resume.pdf"
              className="btn nav-resume-btn"
            >
              <Download size={15} className="btn-icon-download" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <motion.button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((prev) => !prev)}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? 'close' : 'open'}
                  initial={shouldReduceMotion ? false : { rotate: -90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { rotate: 90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18, ease: MOTION_EASE }}
                  style={{ display: 'inline-flex' }}
                >
                  {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </motion.div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                className="mobile-drawer-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMobileOpen(false)}
                aria-hidden="true"
              />
              <motion.nav
                id="mobile-navigation"
                aria-label="Mobile navigation"
                className="mobile-drawer"
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.24, ease: MOTION_EASE }}
              >
                {navLinks.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
                    onClick={() => handleLinkClick(item.id)}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.035, ease: MOTION_EASE }}
                  >
                    <span>{item.label}</span>
                    {activeSection === item.id && <span className="mobile-nav-dot" aria-hidden="true" />}
                  </motion.button>
                ))}
                <motion.a
                  href={personalInfo.resumePath}
                  download="Praveen_R_Resume.pdf"
                  className="btn hero-btn-projects mobile-resume-btn"
                  onClick={() => setMobileOpen(false)}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: navLinks.length * 0.035, ease: MOTION_EASE }}
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download Resume</span>
                </motion.a>
              </motion.nav>
            </>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
