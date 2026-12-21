import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { MOTION_EASE, scrollToSection, VIEWPORT_REPEAT } from './MotionPrimitives';
import { navLinks, personalInfo } from '../data/portfolioData';

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const connectItems = [
    {
      key: 'email',
      label: 'Email',
      href: '#send-message-form',
      title: personalInfo.email,
      external: false,
      scrollToId: 'send-message-form',
      icon: Mail,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      ariaLabel: 'Visit LinkedIn profile (opens in a new tab)',
      href: personalInfo.linkedinUrl,
      title: 'Visit LinkedIn Profile',
      external: true,
      icon: Linkedin,
    },
    {
      key: 'github',
      label: 'GitHub',
      ariaLabel: 'Visit GitHub profile (opens in a new tab)',
      href: personalInfo.githubUrl,
      title: 'Visit GitHub Profile',
      external: true,
      icon: Github,
    },
  ];

  return (
    <footer className="footer-navy">
      <motion.div
        className="footer-navy-accent-line"
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT_REPEAT}
        transition={{ duration: 0.85, ease: MOTION_EASE }}
      />
      <div className="container">
        <div className="footer-navy-main">
          <motion.div
            className="footer-navy-copy"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REPEAT}
            transition={{ duration: 0.48, ease: MOTION_EASE }}
          >
            <h2 className="footer-navy-heading">Let&apos;s Connect</h2>
            <p className="footer-navy-tagline">&ldquo;Building ideas into reality.&rdquo;</p>
            <p className="footer-navy-role">Full Stack Developer | AI Enthusiast</p>
          </motion.div>

          <div className="footer-navy-connect">
            <div className="footer-navy-socials" aria-label="Social links">
              {connectItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.key}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    onClick={
                      item.scrollToId
                        ? (e) => {
                            e.preventDefault();
                            scrollToSection(item.scrollToId);
                          }
                        : undefined
                    }
                    className="footer-navy-social-link"
                    aria-label={item.ariaLabel || item.label}
                    title={item.title}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.92 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={VIEWPORT_REPEAT}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                    transition={{ duration: 0.36, delay: 0.08 + idx * 0.07, ease: MOTION_EASE }}
                  >
                    <span className="footer-navy-icon-circle" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span>{item.label}</span>
                  </motion.a>
                );
              })}
            </div>

            <nav aria-label="Footer navigation" className="footer-navy-nav">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.id}
                  type="button"
                  className="footer-navy-nav-link"
                  onClick={() => scrollToSection(link.id)}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_REPEAT}
                  transition={{ duration: 0.3, delay: 0.14 + idx * 0.04, ease: MOTION_EASE }}
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>
          </div>
        </div>

        <motion.div
          className="footer-navy-divider"
          aria-hidden="true"
          initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0.3 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={VIEWPORT_REPEAT}
          transition={{ duration: 0.68, delay: 0.08, ease: MOTION_EASE }}
        />

        <motion.div
          className="footer-navy-bottom"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REPEAT}
          transition={{ duration: 0.42, delay: 0.12, ease: MOTION_EASE }}
        >
          <p className="footer-navy-copyright">&copy; 2027 All Rights Reserved.</p>

          <motion.button
            type="button"
            className="footer-navy-top-btn"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.03 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
          >
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
}
