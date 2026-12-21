import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Check, Code2, Database, Layout } from 'lucide-react';
import { BlurReveal, MOTION_EASE, VIEWPORT_CARD, WordReveal } from './MotionPrimitives';

const CAPABILITIES = [
  {
    id: 'fullstack',
    index: '01',
    title: 'Full-Stack Web Development',
    icon: Code2,
    points: [
      'Responsive web applications',
      'Modern frontend development',
      'Backend integration',
    ],
  },
  {
    id: 'ai-solutions',
    index: '02',
    title: 'AI-Powered Solutions',
    icon: BrainCircuit,
    points: [
      'AI-based applications',
      'Intelligent automation',
      'AI API integration',
    ],
  },
  {
    id: 'database-systems',
    index: '03',
    title: 'Database-Driven Systems',
    icon: Database,
    points: [
      'MySQL database design',
      'Data management',
      'CRUD operations',
    ],
  },
  {
    id: 'ui-ux',
    index: '04',
    title: 'Modern UI/UX Development',
    icon: Layout,
    points: [
      'Clean user interfaces',
      'Responsive layouts',
      'User-friendly experiences',
    ],
  },
];

export default function WhatIBuild() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="what-i-build" className="section section-white wib-section" aria-labelledby="wib-heading">
      <div className="container">
        <div className="wib-header">
          <BlurReveal>
            <div className="eyebrow-pill">Capabilities</div>
          </BlurReveal>
          <h2 id="wib-heading" className="section-heading">
            <WordReveal text="What I Build" highlightWords={['Build']} delay={0.05} />
          </h2>
          <BlurReveal delay={0.14}>
            <p className="section-subtitle">
              Turning ideas into impactful digital solutions.
            </p>
          </BlurReveal>
        </div>

        <div className="wib-grid">
          {CAPABILITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.id}
                className="wib-card"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 26, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_CARD}
                transition={{
                  duration: 0.46,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  ease: MOTION_EASE,
                }}
              >
                <div className="wib-card-top">
                  <span className="wib-icon-wrap" aria-hidden="true">
                    <Icon size={22} className="wib-icon" />
                  </span>
                  <span className="wib-index" aria-hidden="true">
                    {item.index}
                  </span>
                </div>

                <h3 className="wib-card-title">{item.title}</h3>

                <ul className="wib-points">
                  {item.points.map((point, pIdx) => (
                    <motion.li
                      key={point}
                      className="wib-point-item"
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={VIEWPORT_CARD}
                      transition={{
                        duration: 0.32,
                        delay: shouldReduceMotion ? 0 : 0.12 + idx * 0.05 + pIdx * 0.05,
                        ease: MOTION_EASE,
                      }}
                    >
                      <span className="wib-check-dot" aria-hidden="true">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
