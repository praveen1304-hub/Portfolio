import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Sparkles } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

const FEATURED_IDS = ['smart-parking', 'geo-attend', 'baby-guard-system'];
const EASE_OUT = [0.22, 1, 0.36, 1];

export default function FeaturedProjects({ onSelectProject }) {
  const shouldReduceMotion = useReducedMotion();
  const featured = FEATURED_IDS.map((id) => projectsData.find((p) => p.id === id)).filter(Boolean);

  return (
    <section id="projects" className="section section-white featured-section">
      <div className="container">
        <div className="featured-header-row">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            <div className="eyebrow-pill">
              <Sparkles size={13} aria-hidden="true" />
              <span>Featured Case Studies</span>
            </div>
            <h2 className="section-heading">
              Selected <span>Work</span>
            </h2>
            <p className="section-subtitle">
              A closer look at real-world full-stack platforms and AI-assisted systems designed to solve everyday campus and community challenges.
            </p>
          </motion.div>

          <motion.a
            href="#all-projects"
            className="featured-jump-link"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
          >
            <span>Browse all {projectsData.length} projects</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </motion.a>
        </div>

        <div className="featured-list">
          {featured.map((project, index) => {
            const isReversed = index % 2 === 1;
            const displayUrl = project.githubUrl.replace(/^https?:\/\//, '');
            return (
              <motion.article
                key={project.id}
                className={`featured-item ${isReversed ? 'featured-item--reverse' : ''}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.56, ease: EASE_OUT }}
              >
                {/* Visual showcase side */}
                <div className="featured-media-col">
                  <div className="featured-browser-frame">
                    <div className="featured-browser-bar" aria-hidden="true">
                      <span className="browser-dots">
                        <span className="browser-dot browser-dot--red" />
                        <span className="browser-dot browser-dot--amber" />
                        <span className="browser-dot browser-dot--green" />
                      </span>
                      <span className="browser-url">{displayUrl}</span>
                    </div>
                    <button
                      type="button"
                      className="featured-image-btn"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Inspect ${project.title} details`}
                    >
                      <img
                        src={project.thumbnail}
                        alt={`${project.title} application preview`}
                        className="featured-img"
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  </div>
                </div>

                {/* Editorial content side */}
                <div className="featured-info-col">
                  <div className="featured-meta-line">
                    <span className="featured-num" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <span className="featured-meta-sep" aria-hidden="true" />
                    <span className="featured-category">{project.category}</span>
                  </div>

                  <h3 className="featured-title">{project.title}</h3>
                  <p className="featured-desc">{project.fullDescription}</p>

                  <ul className="featured-features">
                    {project.features.slice(0, 3).map((feat) => (
                      <li key={feat} className="featured-feature-item">
                        <CheckCircle2 size={15} className="featured-check" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {project.myContribution && (
                    <div className="featured-contribution">
                      <span className="featured-contribution-label">Contribution:</span>{' '}
                      <span>{project.myContribution}</span>
                    </div>
                  )}

                  <div className="featured-tech-row" aria-label="Technology stack">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="featured-tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="featured-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm featured-btn-details"
                      onClick={() => onSelectProject(project)}
                    >
                      <span>View Project Details</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                      aria-label={`Open ${project.title} source code on GitHub`}
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>GitHub</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline btn-sm"
                      >
                        <ExternalLink size={15} aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
