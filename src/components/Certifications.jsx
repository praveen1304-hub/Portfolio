import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink, Eye, X } from 'lucide-react';
import { SkillIcon } from '../assets/icons/SkillIcons';
import { TrophyIllustration } from '../assets/images/Illustrations';
import { BlurReveal, MOTION_EASE, VIEWPORT_CARD, VIEWPORT_REPEAT, WordReveal } from './MotionPrimitives';
import { certificationsData, personalInfo } from '../data/portfolioData';

function CertificatePreview({ cert, large = false }) {
  return (
    <div className={`cert-preview-sheet ${large ? 'cert-preview-sheet--large' : ''}`}>
      <div className="cert-preview-inner-border">
        <div className="cert-preview-top">
          <span className="cert-preview-ribbon">Certificate of Completion</span>
          <span className="cert-preview-year">{cert.year}</span>
        </div>
        <div className="cert-preview-body">
          <div className="cert-icon-box">
            <SkillIcon id={cert.iconId} />
          </div>
          <div className="cert-preview-course">{cert.course}</div>
          <div className="cert-preview-recipient">
            Awarded to{' '}
            <strong>
              {personalInfo.fullName} {personalInfo.lastInitial}
            </strong>
          </div>
        </div>
        <div className="cert-preview-footer">
          <span className="cert-preview-issuer">{cert.organization}</span>
          <span className="cert-preview-seal" aria-hidden="true">
            <CheckCircle2 size={14} />
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const trophyParallaxY = useTransform(scrollYProgress, [0, 0.5, 1], [16, 0, -16]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    if (selectedCert) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedCert]);

  return (
    <section id="certifications" ref={sectionRef} className="section section-tinted certs-section">
      <div className="container">
        <div className="certs-header-row">
          <div>
            <BlurReveal>
              <div className="eyebrow-pill">
                <Award size={13} aria-hidden="true" />
                <span>Credentials</span>
              </div>
            </BlurReveal>
            <h2 className="section-heading">
              <WordReveal text="Verified Certifications" highlightWords={['Certifications']} delay={0.05} />
            </h2>
            <BlurReveal delay={0.14}>
              <p className="section-subtitle">
                Completed coursework and hands-on credentials in Python, Full Stack Development, and Data Science.
              </p>
            </BlurReveal>
          </div>

          <motion.div
            className="trophy-spotlight"
            style={shouldReduceMotion ? undefined : { y: trophyParallaxY }}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={VIEWPORT_REPEAT}
              transition={{ duration: 0.5, delay: 0.06, ease: MOTION_EASE }}
            >
              <TrophyIllustration />
            </motion.div>
          </motion.div>
        </div>

        <div className="cert-cards-grid">
          {certificationsData.map((cert, index) => (
            <motion.article
              key={cert.id}
              className="cert-card"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_CARD}
              transition={{
                duration: 0.44,
                delay: shouldReduceMotion ? 0 : index * 0.07,
                ease: MOTION_EASE,
              }}
            >
              <button
                type="button"
                className="cert-thumb-trigger"
                onClick={() => setSelectedCert(cert)}
                aria-label={`Preview ${cert.course} certificate`}
              >
                <CertificatePreview cert={cert} />
                <span className="cert-hover-overlay" aria-hidden="true">
                  <Eye size={16} />
                  <span>Preview</span>
                </span>
              </button>

              <div className="cert-card-meta">
                <div className="cert-meta-top">
                  <span className="cert-org">{cert.organization}</span>
                  <span className="cert-year-pill">{cert.year}</span>
                </div>
                <h3 className="cert-title">{cert.course}</h3>
                <motion.button
                  type="button"
                  className="cert-link"
                  onClick={() => setSelectedCert(cert)}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                >
                  <Award size={14} aria-hidden="true" />
                  <span>View Certificate</span>
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              className="modal-panel"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close certificate details"
                onClick={() => setSelectedCert(null)}
              >
                <X size={18} />
              </button>

              <div style={{ marginBottom: 18, paddingTop: 8 }}>
                <CertificatePreview cert={selectedCert} large />
              </div>

              <h3 id="cert-modal-title" className="section-heading" style={{ fontSize: '1.45rem' }}>
                {selectedCert.course}
              </h3>
              <p className="cert-modal-sub">
                Issued by {selectedCert.organization} • Completed {selectedCert.year}
              </p>

              <p className="about-text" style={{ marginBottom: 20 }}>
                {selectedCert.summary}
              </p>

              {selectedCert.verificationUrl && (
                <a
                  href={selectedCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <span>
                    {selectedCert.isPlaceholderLink ? 'Open Provider Portal' : 'Verify Credential'}
                  </span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
