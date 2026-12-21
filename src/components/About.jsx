import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import aboutDeveloperImg from '../assets/images/about-developer.jpg';
import {
  BlurReveal,
  LineReveal,
  MOTION_EASE,
  scrollToSection,
  VIEWPORT_CARD,
  VIEWPORT_REPEAT,
  WordReveal,
} from './MotionPrimitives';
import { aboutData } from '../data/portfolioData';

export default function About() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const illustrationY = useTransform(scrollYProgress, [0, 0.5, 1], [22, 0, -22]);

  return (
    <section id="about" ref={sectionRef} className="section section-white about-section">
      <div className="container about-grid">
        <div className="about-copy-col">
          <BlurReveal>
            <div className="eyebrow-pill">{aboutData.eyebrow}</div>
          </BlurReveal>

          <h2 className="section-heading about-heading">
            <WordReveal
              text={`${aboutData.headingPrefix} ${aboutData.headingHighlight}`}
              highlightWords={[aboutData.headingHighlight]}
              delay={0.05}
            />
          </h2>

          <LineReveal delay={0.1}>
            <p className="about-lead">
              I&apos;m <strong className="about-accent">Praveen R</strong>, a{' '}
              <strong className="about-accent">B.Tech Artificial Intelligence &amp; Data Science</strong>{' '}
              student at Gnanamani College of Technology. I enjoy designing responsive full-stack web applications, analyzing data for practical insights, and building real-world software systems that solve everyday problems.
            </p>
          </LineReveal>

          <LineReveal delay={0.16}>
            <p className="about-text">
              My career objective is to contribute as a{' '}
              <strong className="about-strong">Full Stack Software Developer</strong>—combining clean React.js interfaces with reliable Python, Flask, and MySQL architectures while applying AI and Data Science techniques to create practical impact.
            </p>
          </LineReveal>

          {/* Editorial bottom-border ledger with repeatable sequential reveal */}
          <dl className="about-ledger">
            {aboutData.quickFacts.map((fact, idx) => (
              <motion.div
                key={fact.label}
                className="about-ledger-row"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CARD}
                transition={{ duration: 0.36, delay: 0.08 + idx * 0.05, ease: MOTION_EASE }}
              >
                <dt className="about-ledger-label">{fact.label}</dt>
                <dd className="about-ledger-value">{fact.value}</dd>
              </motion.div>
            ))}
          </dl>

          <ul className="about-highlights" aria-label="Core focus areas">
            {aboutData.highlights.map((item, idx) => (
              <motion.li
                key={item}
                className="about-highlight-pill"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_CARD}
                whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.03 }}
                transition={{ duration: 0.34, delay: 0.12 + idx * 0.06, ease: MOTION_EASE }}
              >
                <CheckCircle2 size={15} className="highlight-check-icon" aria-hidden="true" />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>

          <motion.button
            type="button"
            className="btn btn-primary about-cta-btn"
            onClick={() => scrollToSection('experience')}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REPEAT}
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            transition={{ duration: 0.36, delay: 0.18, ease: MOTION_EASE }}
          >
            <span>Explore My Journey</span>
            <ArrowRight size={17} className="btn-icon-arrow" aria-hidden="true" />
          </motion.button>
        </div>

        <motion.div
          className="about-visual-col"
          style={shouldReduceMotion ? undefined : { y: illustrationY }}
        >
          <motion.div
            className="about-visual-stage"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95, y: 18 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={VIEWPORT_REPEAT}
            transition={{ duration: 0.58, delay: 0.08, ease: MOTION_EASE }}
          >
            <img
              src={aboutDeveloperImg}
              alt="Developer sitting cross-legged with a laptop surrounded by React, Python, code, and data analytics icons"
              className="about-developer-img"
              width="1152"
              height="864"
              decoding="async"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
