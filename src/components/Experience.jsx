import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap } from 'lucide-react';
import { BlurReveal, MOTION_EASE, VIEWPORT_CARD, WordReveal } from './MotionPrimitives';
import { journeyQuote, timelineData } from '../data/portfolioData';

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 62%'],
  });
  const spineScaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  return (
    <section id="experience" className="section section-white experience-section">
      <div className="container">
        <div className="experience-header">
          <BlurReveal>
            <div className="eyebrow-pill">My Journey</div>
          </BlurReveal>
          <h2 className="section-heading">
            <WordReveal text="Education & Experience" highlightWords={['Experience']} delay={0.05} />
          </h2>
          <BlurReveal delay={0.14}>
            <p className="section-subtitle">
              Academic foundation in Artificial Intelligence &amp; Data Science paired with hands-on web development experience.
            </p>
          </BlurReveal>
        </div>

        {/* Alternating center-spine vertical timeline with scroll-drawn axis */}
        <div className="alt-timeline" ref={timelineRef}>
          <div className="alt-timeline-spine alt-timeline-spine--track" aria-hidden="true" />
          <motion.div
            className="alt-timeline-spine alt-timeline-spine--progress"
            style={shouldReduceMotion ? { scaleY: 1 } : { scaleY: spineScaleY, transformOrigin: 'top center' }}
            aria-hidden="true"
          />

          {timelineData.map((item, index) => {
            const isRight = index % 2 === 1;
            const isEducation = item.type === 'education';

            return (
              <motion.article
                key={item.id}
                className={`alt-timeline-row ${isRight ? 'alt-timeline-row--right' : 'alt-timeline-row--left'}`}
                initial={shouldReduceMotion ? false : { opacity: 0, x: isRight ? 26 : -26 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_CARD}
                transition={{ duration: 0.52, delay: index * 0.08, ease: MOTION_EASE }}
              >
                <motion.div
                  className="alt-timeline-node"
                  aria-hidden="true"
                  initial={shouldReduceMotion ? false : { scale: 0, rotate: -35 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={VIEWPORT_CARD}
                  transition={{ type: 'spring', stiffness: 320, damping: 20, delay: index * 0.08 + 0.06 }}
                >
                  {isEducation ? <GraduationCap size={16} /> : <Briefcase size={16} />}
                </motion.div>

                <div className="alt-timeline-card">
                  <div className="alt-timeline-top">
                    <span className="alt-timeline-type">
                      {isEducation ? 'Education' : 'Internship'}
                    </span>
                    <span className="timeline-period">
                      <Calendar size={12} aria-hidden="true" />
                      <span>{item.period}</span>
                    </span>
                  </div>

                  <h3 className="alt-timeline-title">{item.title}</h3>
                  <p className="alt-timeline-org">
                    {item.role ? `${item.role} • ${item.organization}` : item.organization}
                  </p>
                  <p className="alt-timeline-desc">{item.description}</p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="timeline-highlights">
                      {item.highlights.map((bullet, bIdx) => (
                        <motion.li
                          key={bullet}
                          className="timeline-highlight-item"
                          initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={VIEWPORT_CARD}
                          transition={{
                            duration: 0.34,
                            delay: shouldReduceMotion ? 0 : 0.14 + bIdx * 0.06,
                            ease: MOTION_EASE,
                          }}
                        >
                          {bullet}
                        </motion.li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Horizontal editorial career statement */}
        <BlurReveal delay={0.1}>
          <blockquote className="vision-banner">
            <span className="vision-quote-mark" aria-hidden="true">
              “
            </span>
            <p className="vision-quote-text">{journeyQuote}</p>
          </blockquote>
        </BlurReveal>
      </div>
    </section>
  );
}
