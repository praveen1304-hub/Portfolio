import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const MOTION_EASE = [0.22, 1, 0.36, 1];
export const VIEWPORT_REPEAT = { once: false, amount: 'some' };
export const VIEWPORT_CARD = { once: false, amount: 0.12 };

/**
 * Smoothly scrolls to a portfolio section without adding hash fragments
 * to the browser URL. Respects prefers-reduced-motion.
 */
export function scrollToSection(id) {
  if (typeof window === 'undefined') return;
  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const behavior = prefersReduced ? 'auto' : 'smooth';

  if (!id || id === 'home') {
    window.scrollTo({ top: 0, behavior });
  } else {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior, block: 'start' });
    }
  }

  if (window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

/**
 * Blur-to-focus reveal that replays every time the element enters the viewport
 * from either scroll direction.
 */
export function BlurReveal({ children, className = '', delay = 0, y = 14, duration = 0.48 }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={VIEWPORT_REPEAT}
      transition={{ duration, delay, ease: MOTION_EASE }}
    >
      {children}
    </motion.div>
  );
}

const wordGroupVariants = {
  hidden: {},
  visible: ({ delay, stagger }) => ({
    transition: {
      delayChildren: delay,
      staggerChildren: stagger,
    },
  }),
};

const wordItemVariants = {
  hidden: { opacity: 0, y: '108%' },
  visible: {
    opacity: 1,
    y: '0%',
    transition: { duration: 0.44, ease: MOTION_EASE },
  },
};

/**
 * Crisp word-by-word masked slide-up reveal.
 * The viewport observer is placed on the outer parent span so off-mask
 * words never get stuck invisible when replaying scroll animations.
 */
export function WordReveal({
  text,
  className = '',
  highlightWords = [],
  accentClassName = 'heading-accent',
  delay = 0,
  stagger = 0.045,
}) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');
  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  if (shouldReduceMotion) {
    return (
      <span className={className}>
        {words.map((word, idx) => {
          const isHighlight = highlightSet.has(word.toLowerCase());
          return (
            <React.Fragment key={`${word}-${idx}`}>
              <span className={isHighlight ? accentClassName : undefined}>{word}</span>
              {idx < words.length - 1 ? ' ' : ''}
            </React.Fragment>
          );
        })}
      </span>
    );
  }

  return (
    <motion.span
      className={`word-reveal ${className}`}
      aria-label={text}
      variants={wordGroupVariants}
      custom={{ delay, stagger }}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_REPEAT}
    >
      {words.map((word, idx) => {
        const isHighlight = highlightSet.has(word.toLowerCase());
        return (
          <span key={`${word}-${idx}`} className="word-reveal-mask" aria-hidden="true">
            <motion.span
              className={`word-reveal-inner ${isHighlight ? accentClassName : ''}`}
              variants={wordItemVariants}
            >
              {word}
            </motion.span>
            {idx < words.length - 1 && '\u00A0'}
          </span>
        );
      })}
    </motion.span>
  );
}

/**
 * Smooth fade-up wrapper for paragraphs and descriptions that replays
 * on every scroll entry in either direction.
 */
export function LineReveal({ children, className = '', delay = 0, y = 16 }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_REPEAT}
      transition={{ duration: 0.48, delay, ease: MOTION_EASE }}
    >
      {children}
    </motion.div>
  );
}
