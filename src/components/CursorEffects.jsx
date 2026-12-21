import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const INTERACTIVE_SELECTOR =
  'a, button, [role="tab"], input, textarea, .wib-card, .skill-tile, .project-card, .cert-card, .journey-card, .alt-timeline-card';

export default function CursorEffects() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const glowX = useSpring(rawX, { stiffness: 90, damping: 24, mass: 0.6 });
  const glowY = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.6 });
  const ringX = useSpring(rawX, { stiffness: 280, damping: 26, mass: 0.35 });
  const ringY = useSpring(rawY, { stiffness: 280, damping: 26, mass: 0.35 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      setEnabled(false);
      return undefined;
    }

    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const sync = () => setEnabled(mq.matches);
    sync();

    if (mq.addEventListener) {
      mq.addEventListener('change', sync);
      return () => mq.removeEventListener('change', sync);
    }
    return undefined;
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!enabled) return undefined;

    const handleMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setIsVisible((prev) => (prev ? prev : true));
      const target = e.target;
      const interactive = Boolean(target && target.closest && target.closest(INTERACTIVE_SELECTOR));
      setIsHovering((prev) => (prev === interactive ? prev : interactive));
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <div className={`cursor-fx-layer ${isVisible ? 'is-visible' : ''}`} aria-hidden="true">
      <motion.div className="cursor-ambient-glow" style={{ x: glowX, y: glowY }} />
      <motion.div
        className={`cursor-ring ${isHovering ? 'is-hovering' : ''} ${isPressed ? 'is-pressed' : ''}`}
        style={{ x: ringX, y: ringY }}
      />
    </div>
  );
}
