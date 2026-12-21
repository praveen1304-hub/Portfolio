import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { SkillIcon } from '../assets/icons/SkillIcons';
import techStackIllustration from '../assets/images/tech-stack-illustration.png';
import { BlurReveal, MOTION_EASE, VIEWPORT_CARD, VIEWPORT_REPEAT, WordReveal } from './MotionPrimitives';
import { skillCategories } from '../data/portfolioData';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const laptopParallaxY = useTransform(scrollYProgress, [0, 0.5, 1], [14, 0, -14]);

  const visibleGroups =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((group) => group.id === selectedCategory);

  return (
    <section id="skills" ref={sectionRef} className="section section-tinted skills-section">
      <div className="container">
        <div className="skills-top-row">
          <div>
            <BlurReveal>
              <div className="eyebrow-pill">Tech Stack</div>
            </BlurReveal>
            <h2 className="section-heading">
              <WordReveal text="Skills & Technologies" highlightWords={['Technologies']} delay={0.05} />
            </h2>
            <BlurReveal delay={0.14}>
              <p className="section-subtitle">
                Practical languages, frameworks, and tools I use to design and build full-stack and data-driven applications.
              </p>
            </BlurReveal>
          </div>

          <motion.div
            className="skills-illustration-box"
            style={shouldReduceMotion ? undefined : { y: laptopParallaxY }}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={VIEWPORT_REPEAT}
              transition={{ duration: 0.52, ease: MOTION_EASE }}
            >
              <img
                src={techStackIllustration}
                alt="Modern blue laptop displaying a white coding symbol beside a potted green indoor plant"
                className="skills-illustration-img"
                width="1248"
                height="832"
                decoding="async"
              />
            </motion.div>
          </motion.div>
        </div>

        <div className="skills-filter-bar" role="tablist" aria-label="Skill categories">
          <motion.button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            className={`filter-pill ${selectedCategory === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('all')}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
          >
            {selectedCategory === 'all' && (
              <motion.span
                layoutId="skillsFilterBg"
                className="filter-pill-bg"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="filter-pill-label">All Categories</span>
          </motion.button>
          {skillCategories.map((group) => {
            const isSelected = selectedCategory === group.id;
            return (
              <motion.button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`filter-pill ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedCategory(group.id)}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skillsFilterBg"
                    className="filter-pill-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="filter-pill-label">{group.category}</span>
              </motion.button>
            );
          })}
        </div>

        <div key={selectedCategory} className="skills-dock-list">
          {visibleGroups.map((group) => (
            <motion.div
              key={`${selectedCategory}-${group.id}`}
              className="skills-dock-row"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CARD}
              transition={{ duration: 0.36, ease: MOTION_EASE }}
            >
              <div className="skills-dock-label-col">
                <span className="skills-dock-category">{group.category}</span>
                <span className="skills-dock-count" aria-label={`${group.skills.length} items`}>
                  0{group.skills.length}
                </span>
              </div>

              <div className="skills-dock-tiles">
                {group.skills.map((skill, sIdx) => (
                  <motion.div
                    key={`${selectedCategory}-${group.id}-${skill.id}`}
                    className="skill-tile"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={VIEWPORT_CARD}
                    whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.02 }}
                    transition={{
                      duration: 0.32,
                      delay: shouldReduceMotion ? 0 : sIdx * 0.05,
                      ease: MOTION_EASE,
                    }}
                  >
                    <motion.span
                      className="skill-tile-icon"
                      whileHover={shouldReduceMotion ? undefined : { rotate: -6, scale: 1.1 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                    >
                      <SkillIcon id={skill.id} />
                    </motion.span>
                    <div className="skill-tile-copy">
                      <span className="skill-tile-name">{skill.name}</span>
                      <span className="skill-tile-note">{skill.level}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
