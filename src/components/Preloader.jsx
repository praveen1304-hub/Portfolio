import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BrandLogo } from '../assets/icons/BrandLogo';
import { personalInfo } from '../data/portfolioData';

export default function Preloader({ onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(!shouldReduceMotion);
  const [progress, setProgress] = useState(shouldReduceMotion ? 100 : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      onComplete?.();
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const duration = 920;
    const startTime = performance.now();
    let frameId = null;
    let exitTimer = null;

    const tick = (now) => {
      const ratio = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = prevOverflow;
          onComplete?.();
        }, 180);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      if (exitTimer !== null) window.clearTimeout(exitTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader-overlay"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="preloader-glow" aria-hidden="true" />
          <div className="preloader-inner">
            <motion.div
              className="preloader-logo-box"
              initial={{ opacity: 0, scale: 0.72, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            >
              <BrandLogo size={42} />
            </motion.div>

            <motion.div
              className="preloader-brand"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>{personalInfo.fullName}</span>{' '}
              <span className="brand-initial">{personalInfo.lastInitial}</span>
            </motion.div>

            <div className="preloader-bar-track" aria-hidden="true">
              <div
                className="preloader-bar-fill"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>

            <div className="preloader-percent" aria-hidden="true">
              {String(progress).padStart(2, '0')}%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
