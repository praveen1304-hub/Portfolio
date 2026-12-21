import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { BookOpen, Briefcase, FolderGit2, GraduationCap, Target } from 'lucide-react';
import { BlurReveal, MOTION_EASE, VIEWPORT_CARD, WordReveal } from './MotionPrimitives';

const MILESTONES = [
  {
    id: 'education',
    step: '01',
    title: 'Education',
    icon: GraduationCap,
    points: [
      'Pursuing B.Tech in Artificial Intelligence and Data Science.',
      'Building strong technical foundations.',
    ],
  },
  {
    id: 'learning',
    step: '02',
    title: 'Technical Learning',
    icon: BookOpen,
    points: [
      'Learning Python, React.js, Flask and MySQL.',
      'Improving programming and problem-solving skills.',
    ],
  },
  {
    id: 'internship',
    step: '03',
    title: 'Internship Experience',
    icon: Briefcase,
    points: [
      'AI Web Development Internship.',
      'Working on AI-powered web application development.',
    ],
  },
  {
    id: 'projects',
    step: '04',
    title: 'Project Development',
    icon: FolderGit2,
    points: [
      'Developing practical full-stack projects.',
      'Exploring real-world application development.',
    ],
  },
  {
    id: 'career-goal',
    step: '05',
    title: 'Career Goal',
    icon: Target,
    points: [
      'Aspiring Full Stack Developer.',
      'Focused on building scalable and user-friendly applications.',
    ],
  },
];

export default function MyJourney() {
  const shouldReduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  return (
    <section id="my-journey" className="section section-tinted journey-section" aria-labelledby="journey-heading">
      <div className="container">
        <div className="journey-header">
          <BlurReveal>
            <div className="eyebrow-pill">Growth Path</div>
          </BlurReveal>
          <h2 id="journey-heading" className="section-heading">
            <WordReveal text="My Journey" highlightWords={['Journey']} delay={0.05} />
          </h2>
          <BlurReveal delay={0.14}>
            <p className="section-subtitle">
              Every step is a part of my growth.
            </p>
          </BlurReveal>
        </div>

        <div className="journey-timeline" ref={timelineRef}>
          <div className="journey-line journey-line--track" aria-hidden="true" />
          <motion.div
            className="journey-line journey-line--progress"
            style={shouldReduceMotion ? { scaleY: 1 } : { scaleY: lineScaleY, transformOrigin: 'top center' }}
            aria-hidden="true"
          />

          {MILESTONES.map((milestone, idx) => {
            const Icon = milestone.icon;
            const isRight = idx % 2 === 1;

            return (
              <motion.article
                key={milestone.id}
                className={`journey-item ${isRight ? 'journey-item--right' : 'journey-item--left'}`}
                initial={shouldReduceMotion ? false : { opacity: 0, x: isRight ? 26 : -26 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_CARD}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : 0.04,
                  ease: MOTION_EASE,
                }}
              >
                <motion.span
                  className="journey-node"
                  aria-hidden="true"
                  initial={shouldReduceMotion ? false : { scale: 0, rotate: -40 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={VIEWPORT_CARD}
                  transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.08 }}
                >
                  <Icon size={17} />
                </motion.span>

                <div className="journey-card">
                  <div className="journey-card-head">
                    <span className="journey-step-label">Milestone {milestone.step}</span>
                  </div>
                  <h3 className="journey-card-title">{milestone.title}</h3>
                  <ul className="journey-points">
                    {milestone.points.map((point, pIdx) => (
                      <motion.li
                        key={point}
                        className="journey-point-item"
                        initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={VIEWPORT_CARD}
                        transition={{
                          duration: 0.34,
                          delay: shouldReduceMotion ? 0 : 0.14 + pIdx * 0.06,
                          ease: MOTION_EASE,
                        }}
                      >
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
