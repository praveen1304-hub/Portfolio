import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BlurReveal, MOTION_EASE, scrollToSection, VIEWPORT_REPEAT, WordReveal } from './MotionPrimitives';
import { getWhatsAppUrl } from '../config/portfolioConfig';

export default function CollaborationCTA() {
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section className="section collab-section" aria-labelledby="collab-heading">
      <div className="container">
        <motion.div
          className="collab-banner"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 26, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT_REPEAT}
          transition={{ duration: 0.54, ease: MOTION_EASE }}
        >
          {/* Decorative soft shapes with slow breathing motion */}
          <div className="collab-grid-overlay" aria-hidden="true" />
          <motion.div
            className="collab-glow collab-glow--1"
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { x: [0, 20, 0], y: [0, 14, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="collab-glow collab-glow--2"
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { x: [0, -18, 0], y: [0, -16, 0], scale: [1, 1.06, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="collab-content">
            <BlurReveal>
              <span className="collab-eyebrow">Open to Collaborations &amp; Internships</span>
            </BlurReveal>
            <h2 id="collab-heading" className="collab-heading">
              <WordReveal
                text="Have an Idea? Let's Build Something Amazing Together."
                accentClassName="collab-word"
                delay={0.06}
                stagger={0.04}
              />
            </h2>
            <BlurReveal delay={0.16}>
              <p className="collab-text">
                I&apos;m always interested in learning, collaborating and building meaningful digital experiences.
              </p>
            </BlurReveal>

            <motion.div
              className="collab-actions"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REPEAT}
              transition={{ duration: 0.44, delay: 0.22, ease: MOTION_EASE }}
            >
              <button
                type="button"
                className="btn collab-btn-primary"
                onClick={() => scrollToSection('contact')}
              >
                <span>Get In Touch</span>
                <ArrowRight size={17} className="btn-icon-arrow" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn collab-btn-secondary"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
