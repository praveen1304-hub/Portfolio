import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Lightbulb,
  UserCheck,
  X,
} from 'lucide-react';
import { BlurReveal, MOTION_EASE, VIEWPORT_CARD, WordReveal } from './MotionPrimitives';
import { projectsData } from '../data/portfolioData';

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'react', label: 'React.js' },
  { id: 'python-flask', label: 'Python & Flask' },
  { id: 'ai-data', label: 'AI & Data Science' },
];

function matchesFilter(project, filterId) {
  if (filterId === 'all') return true;
  if (filterId === 'fullstack') {
    return (
      project.category.toLowerCase().includes('full stack') ||
      (project.technologies.includes('Flask') &&
        (project.technologies.includes('MySQL') || project.technologies.includes('React.js')))
    );
  }
  if (filterId === 'react') {
    return project.technologies.includes('React.js');
  }
  if (filterId === 'python-flask') {
    return project.technologies.includes('Python') || project.technologies.includes('Flask');
  }
  if (filterId === 'ai-data') {
    return (
      project.technologies.includes('Data Analysis') ||
      project.category.toLowerCase().includes('data')
    );
  }
  return true;
}

export default function Projects({ activeProject, onSelectProject, onCloseProject }) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = useMemo(
    () => projectsData.filter((project) => matchesFilter(project, selectedFilter)),
    [selectedFilter]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCloseProject();
    };
    if (activeProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeProject, onCloseProject]);

  return (
    <section id="projects" className="section section-tinted all-projects-section">
      <div className="container">
        <div className="projects-header-bar">
          <div>
            <BlurReveal>
              <div className="eyebrow-pill">
                <Layers size={13} aria-hidden="true" />
                <span>Project Archive</span>
              </div>
            </BlurReveal>
            <h2 className="section-heading">
              <WordReveal text="All Projects" highlightWords={['Projects']} delay={0.05} />
            </h2>
            <BlurReveal delay={0.14}>
              <p className="section-subtitle">
                Filter by stack or domain to explore every project in my portfolio.
              </p>
            </BlurReveal>
          </div>

          <div className="projects-filter-bar" role="tablist" aria-label="Filter projects">
            {FILTERS.map((filter) => {
              const isActive = selectedFilter === filter.id;
              return (
                <motion.button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-pill ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedFilter(filter.id)}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectsFilterBg"
                      className="filter-pill-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="filter-pill-label">{filter.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Clean grid keyed by filter prevents popLayout overlap/position glitches */}
        <div key={selectedFilter} className="projects-grid">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={`${selectedFilter}-${project.id}`}
              className="project-card"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 22, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_CARD}
              transition={{
                duration: 0.42,
                delay: shouldReduceMotion ? 0 : index * 0.06,
                ease: MOTION_EASE,
              }}
            >
              <div className="project-thumb-wrap">
                <span className="project-index-badge" aria-hidden="true">
                  0{projectsData.findIndex((p) => p.id === project.id) + 1}
                </span>
                <img
                  src={project.thumbnail}
                  alt={`${project.title} preview`}
                  className="project-thumb"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="project-body">
                {project.category && (
                  <span className="project-category-label">{project.category}</span>
                )}
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.shortDescription}</p>

                <div className="project-tech-list" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <motion.button
                    type="button"
                    className="btn btn-primary btn-sm project-view-btn"
                    onClick={() => onSelectProject(project)}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  >
                    <span>View Project</span>
                    <ArrowRight size={15} className="btn-icon-arrow" aria-hidden="true" />
                  </motion.button>

                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                    aria-label={`View ${project.title} source code on GitHub`}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  >
                    <Github size={15} aria-hidden="true" />
                    <span>GitHub</span>
                  </motion.a>

                  {project.liveUrl && (
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                      aria-label={`Open ${project.title} live demo`}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Shared Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseProject}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              className="modal-panel modal-panel--case-study"
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.24, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close project case study"
                onClick={onCloseProject}
              >
                <X size={18} />
              </button>

              {activeProject.category && (
                <div className="eyebrow-pill" style={{ marginBottom: 10 }}>
                  {activeProject.category}
                </div>
              )}

              <h3
                id="project-modal-title"
                className="section-heading"
                style={{ fontSize: '1.55rem', paddingRight: 40 }}
              >
                {activeProject.title}
              </h3>

              <img
                src={activeProject.thumbnail}
                alt={`${activeProject.title} interface preview`}
                className="modal-thumb"
              />

              <div className="case-study-section">
                <h4 className="case-study-heading">Project Overview</h4>
                <p className="about-text" style={{ marginBottom: 0 }}>
                  {activeProject.fullDescription}
                </p>
              </div>

              <div className="case-study-two-col">
                <div className="case-study-box">
                  <div className="case-study-box-title">
                    <AlertCircle size={16} className="highlight-check-icon" aria-hidden="true" />
                    <span>Problem Statement</span>
                  </div>
                  <p className="case-study-box-text">{activeProject.problemStatement}</p>
                </div>

                <div className="case-study-box">
                  <div className="case-study-box-title">
                    <Lightbulb size={16} className="highlight-check-icon" aria-hidden="true" />
                    <span>Solution</span>
                  </div>
                  <p className="case-study-box-text">{activeProject.solution}</p>
                </div>
              </div>

              <div className="case-study-section">
                <h4 className="case-study-heading">Key Features</h4>
                <ul className="modal-feature-list">
                  {activeProject.features.map((feat) => (
                    <li key={feat} className="modal-feature-item">
                      <CheckCircle2
                        size={17}
                        className="highlight-check-icon"
                        style={{ marginTop: 3 }}
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="case-study-contribution">
                <div className="case-study-box-title" style={{ marginBottom: 6 }}>
                  <UserCheck size={16} className="highlight-check-icon" aria-hidden="true" />
                  <span>My Contribution</span>
                </div>
                <p className="case-study-box-text">{activeProject.myContribution}</p>
              </div>

              <div className="case-study-section">
                <h4 className="case-study-heading">Technology Stack</h4>
                <div className="project-tech-list" style={{ marginBottom: 0 }}>
                  {activeProject.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="modal-footer-actions">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <Github size={16} aria-hidden="true" />
                  <span>Open Repository</span>
                </a>
                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <span className="modal-demo-note">
                    Source code &amp; documentation available on GitHub
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
