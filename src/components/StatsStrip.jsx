import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, Code2, FolderGit2 } from 'lucide-react';
import { MOTION_EASE } from './MotionPrimitives';
import {
  certificationsData,
  projectsData,
  skillCategories,
  timelineData,
} from '../data/portfolioData';

function AnimatedCounter({ value, shouldReduceMotion, isInView }) {
  const [displayValue, setDisplayValue] = useState(shouldReduceMotion ? value : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(value);
      return undefined;
    }

    if (!isInView) {
      setDisplayValue(0);
      return undefined;
    }

    const duration = 820;
    const startTime = performance.now();
    let frameId = null;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [isInView, shouldReduceMotion, value]);

  return <span className="stats-number-val">{String(displayValue).padStart(2, '0')}</span>;
}

export default function StatsStrip() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  const stats = useMemo(() => {
    const uniqueSkills = new Set();
    skillCategories.forEach((group) => {
      group.skills.forEach((skill) => uniqueSkills.add(skill.id));
    });
    const internshipCount = timelineData.filter((item) => item.type === 'experience').length;

    return [
      {
        id: 'projects',
        value: projectsData.length,
        label: 'Projects Completed',
        meta: 'Full Stack & AI/Data',
        icon: <FolderGit2 size={18} aria-hidden="true" />,
      },
      {
        id: 'technologies',
        value: uniqueSkills.size,
        label: 'Technologies Used',
        meta: 'Web, Backend & Tools',
        icon: <Code2 size={18} aria-hidden="true" />,
      },
      {
        id: 'certifications',
        value: certificationsData.length,
        label: 'Certifications',
        meta: 'Verified Coursework',
        icon: <Award size={18} aria-hidden="true" />,
      },
      {
        id: 'internships',
        value: internshipCount,
        label: 'Internship Experience',
        meta: 'InAmigos Foundation',
        icon: <Briefcase size={18} aria-hidden="true" />,
      },
    ];
  }, []);

  return (
    <section
      ref={ref}
      className="stats-strip-section"
      aria-label="Portfolio highlights"
    >
      <div className="container">
        <div className="stats-strip-shell">
          {stats.map((item, idx) => (
            <motion.div
              key={item.id}
              className="stats-cell"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              transition={{
                duration: 0.44,
                delay: isInView && !shouldReduceMotion ? idx * 0.07 : 0,
                ease: MOTION_EASE,
              }}
            >
              <div className="stats-cell-top">
                <motion.span
                  className="stats-icon-chip"
                  initial={shouldReduceMotion ? false : { scale: 0.65, opacity: 0 }}
                  animate={isInView || shouldReduceMotion ? { scale: 1, opacity: 1 } : { scale: 0.65, opacity: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 360,
                    damping: 22,
                    delay: isInView && !shouldReduceMotion ? 0.06 + idx * 0.07 : 0,
                  }}
                >
                  {item.icon}
                </motion.span>
                <span className="stats-meta-text">{item.meta}</span>
              </div>
              <div className="stats-number">
                <AnimatedCounter
                  value={item.value}
                  shouldReduceMotion={shouldReduceMotion}
                  isInView={isInView}
                />
              </div>
              <div className="stats-label">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
