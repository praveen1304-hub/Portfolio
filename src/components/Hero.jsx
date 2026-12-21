import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import portraitImg from '../assets/images/portrait.jpg';
import { scrollToSection } from './MotionPrimitives';
import { personalInfo } from '../data/portfolioData';
import { portfolioConfig } from '../config/portfolioConfig';

const EASE_OUT = [0.22, 1, 0.36, 1];
const FIRST_NAME_CHARS = Array.from(personalInfo.fullName);
const ROLE_PARTS = personalInfo.title.split(' & ');

/**
 * Generates a subtle diagonal halftone blue dot wedge matching the reference
 * image's upper-right decorative pattern behind/beside the portrait.
 */
function buildHalftoneDots() {
  const dots = [];
  const cols = 12;
  const rows = 10;
  const gapX = 14;
  const gapY = 14;

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      // Triangular wedge sloping down-right toward the outer right edge
      const nx = col / (cols - 1);
      const ny = row / (rows - 1);
      const distFromDiagonal = Math.abs(ny - (0.16 + nx * 0.7));
      const inUpperRightWedge = ny >= nx * 0.14 - 0.1 && ny <= 0.94 && nx >= 0.06 + (1 - ny) * 0.26;

      if (!inUpperRightWedge && distFromDiagonal > 0.3) continue;

      const edgeFadeX = Math.sin(Math.min(1, Math.max(0, nx)) * Math.PI * 0.86 + 0.14);
      const edgeFadeY = 1 - Math.abs(ny - 0.42) * 1.05;
      const opacity = Math.max(0.2, Math.min(0.76, edgeFadeX * edgeFadeY * 0.82));
      const radius = Math.max(1.7, Math.min(3.3, 1.7 + opacity * 2.05));

      dots.push({
        key: `${row}-${col}`,
        cx: 12 + col * gapX,
        cy: 12 + row * gapY,
        r: Number(radius.toFixed(2)),
        opacity: Number(opacity.toFixed(2)),
      });
    }
  }
  return dots;
}

const HALFTONE_DOTS = buildHalftoneDots();

/**
 * Removes the light cool-neutral studio background connected to the portrait's
 * top/left/right borders using an offscreen Canvas flood-fill with soft edge
 * decontamination so the existing portrait.jpg overlaps the light-blue organic
 * blob naturally without altering skin tones or replacing the source file.
 */
function useStudioCutout(imageSrc) {
  const [cutoutSrc, setCutoutSrc] = useState(null);

  useEffect(() => {
    let active = true;
    let objectUrl = null;

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (!active) return;

      try {
        const maxSide = 1200;
        const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
        const width = Math.max(1, Math.round(img.naturalWidth * scale));
        const height = Math.max(1, Math.round(img.naturalHeight * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, width, height);
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;
        const total = width * height;
        const visited = new Uint8Array(total);
        const isBg = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const qualifiesAsBackdrop = (idx) => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const chroma = maxC - minC;
          const warmth = r - b;
          // Studio wall is bright, cool-neutral / very low chroma; skin is warm (r > b + 10)
          return lum >= 198 && chroma <= 30 && warmth <= 10;
        };

        const enqueueIfBg = (x, y) => {
          const idx = y * width + x;
          if (visited[idx]) return;
          visited[idx] = 1;
          if (qualifiesAsBackdrop(idx)) {
            isBg[idx] = 1;
            queue[tail++] = idx;
          }
        };

        // Seed from top, left, and right edges (skip bottom where shirt spans)
        for (let x = 0; x < width; x += 1) {
          enqueueIfBg(x, 0);
        }
        for (let y = 1; y < height; y += 1) {
          enqueueIfBg(0, y);
          enqueueIfBg(width - 1, y);
        }

        // BFS flood-fill connected studio background
        while (head < tail) {
          const idx = queue[head++];
          const x = idx % width;
          const y = (idx - x) / width;

          if (x > 0) enqueueIfBg(x - 1, y);
          if (x < width - 1) enqueueIfBg(x + 1, y);
          if (y > 0) enqueueIfBg(x, y - 1);
          if (y < height - 1) enqueueIfBg(x, y + 1);
        }

        // Pass 1: Clear flood-filled backdrop pixels
        for (let i = 0; i < total; i += 1) {
          if (isBg[i]) {
            data[i * 4 + 3] = 0;
          }
        }

        // Pass 2: Soft anti-aliased edge feathering & light-fringe decontamination
        for (let y = 1; y < height - 1; y += 1) {
          for (let x = 1; x < width - 1; x += 1) {
            const idx = y * width + x;
            if (isBg[idx]) continue;

            let bgNeighbors = 0;
            if (isBg[idx - 1]) bgNeighbors += 1;
            if (isBg[idx + 1]) bgNeighbors += 1;
            if (isBg[idx - width]) bgNeighbors += 1;
            if (isBg[idx + width]) bgNeighbors += 1;
            if (isBg[idx - width - 1]) bgNeighbors += 0.5;
            if (isBg[idx - width + 1]) bgNeighbors += 0.5;
            if (isBg[idx + width - 1]) bgNeighbors += 0.5;
            if (isBg[idx + width + 1]) bgNeighbors += 0.5;

            if (bgNeighbors === 0) continue;

            const p = idx * 4;
            const r = data[p];
            const g = data[p + 1];
            const b = data[p + 2];
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            const warmth = r - b;
            const chroma = Math.max(r, g, b) - Math.min(r, g, b);

            if (lum > 142 && warmth <= 16 && chroma <= 34) {
              const t = Math.min(1, Math.max(0, (lum - 142) / 76));
              const alphaFactor = Math.max(0.08, 1 - t * 0.9);
              data[p + 3] = Math.round(data[p + 3] * alphaFactor);
              // Subtly dampen bright cool fringe so dark hair/shirt blend cleanly
              const darken = 1 - t * 0.35;
              data[p] = Math.round(r * darken);
              data[p + 1] = Math.round(g * darken);
              data[p + 2] = Math.round(b * darken);
            } else if (bgNeighbors >= 1.5) {
              data[p + 3] = Math.round(data[p + 3] * 0.88);
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        canvas.toBlob((blob) => {
          if (!blob || !active) return;
          objectUrl = URL.createObjectURL(blob);
          setCutoutSrc(objectUrl);
        }, 'image/png');
      } catch {
        // Fallback safely to original portrait image if canvas processing is unavailable
      }
    };

    img.src = imageSrc;

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [imageSrc]);

  return cutoutSrc;
}

export default function Hero({ isReady = true }) {
  const shouldReduceMotion = useReducedMotion();
  const canAnimate = isReady || shouldReduceMotion;
  const cutoutPortrait = useStudioCutout(portraitImg);

  const socialItems = useMemo(
    () => [
      {
        key: 'github',
        href: portfolioConfig.githubUrl,
        label: 'Visit GitHub profile (opens in a new tab)',
        title: 'GitHub',
        tooltip: 'GitHub',
        external: true,
        icon: <Github size={18} aria-hidden="true" />,
      },
      {
        key: 'linkedin',
        href: portfolioConfig.linkedinUrl,
        label: 'Visit LinkedIn profile (opens in a new tab)',
        title: 'LinkedIn',
        tooltip: 'LinkedIn',
        external: true,
        icon: <Linkedin size={18} aria-hidden="true" />,
      },
      {
        key: 'email',
        href: '#send-message-form',
        label: 'Send Email',
        title: portfolioConfig.contactEmail,
        tooltip: 'Email',
        external: false,
        scrollToId: 'send-message-form',
        icon: <Mail size={18} aria-hidden="true" />,
      },
    ],
    []
  );

  return (
    <section id="home" className="hero-section">
      {/* Subtle clean upper-right ambient tint (kept very light & minimal like reference) */}
      <div className="hero-bg-accent" aria-hidden="true" />

      <div className="container hero-grid">
        {/* LEFT COLUMN — INTRODUCTION */}
        <div className="hero-content">
          {/* Greeting */}
          <motion.div
            className="hero-greeting-wrap"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -16, y: 6 }}
            animate={canAnimate ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: -16, y: 6 }}
            transition={{ duration: 0.44, delay: 0.06, ease: EASE_OUT }}
          >
            <div className="hero-greeting-pill">
              <span className="hero-wave-emoji" role="img" aria-label="waving hand">
                👋
              </span>
              <span>{personalInfo.greeting}</span>
            </div>
          </motion.div>

          {/* Name — character-by-character reveal */}
          <h1 className="hero-name" aria-label={`${personalInfo.fullName} ${personalInfo.lastInitial}`}>
            {shouldReduceMotion ? (
              <span className="hero-name-static">
                <span>{personalInfo.fullName}</span>{' '}
                <span className="hero-name-accent">{personalInfo.lastInitial}</span>
              </span>
            ) : (
              <span aria-hidden="true" className="hero-name-letters">
                <span className="hero-word-group">
                  {FIRST_NAME_CHARS.map((char, index) => (
                    <motion.span
                      key={`${char}-${index}`}
                      className="hero-char"
                      initial={{ opacity: 0, y: 22 }}
                      animate={canAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
                      transition={{
                        duration: 0.36,
                        delay: 0.14 + index * 0.028,
                        ease: EASE_OUT,
                      }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
                <span className="hero-char-space">&nbsp;</span>
                <motion.span
                  className="hero-char hero-char-accent"
                  initial={{ opacity: 0, y: 22, scale: 0.92 }}
                  animate={canAnimate ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 22, scale: 0.92 }}
                  transition={{
                    duration: 0.42,
                    delay: 0.14 + FIRST_NAME_CHARS.length * 0.028 + 0.05,
                    ease: EASE_OUT,
                  }}
                >
                  {personalInfo.lastInitial}
                </motion.span>
              </span>
            )}
          </h1>

          {/* Professional Role */}
          <motion.div
            className="hero-title-wrap"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={canAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.46, delay: 0.48, ease: EASE_OUT }}
          >
            <p className="hero-title">
              {ROLE_PARTS.length === 2 ? (
                <>
                  <span>{ROLE_PARTS[0]}</span>
                  <span className="hero-title-amp">&amp;</span>
                  <span>{ROLE_PARTS[1]}</span>
                </>
              ) : (
                personalInfo.title
              )}
            </p>
            <motion.span
              className="hero-title-underline"
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0.4 }}
              animate={canAnimate ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0.4 }}
              transition={{ duration: 0.56, delay: 0.64, ease: EASE_OUT }}
            />
          </motion.div>

          {/* Short Introduction */}
          <motion.p
            className="hero-bio"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={canAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.46, delay: 0.6, ease: EASE_OUT }}
          >
            {personalInfo.heroBio}
          </motion.p>

          {/* CTA Buttons */}
          <div className="hero-cta-row">
            <motion.div
              className="hero-cta-item"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={canAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.42, delay: 0.72, ease: EASE_OUT }}
            >
              <button
                type="button"
                className="btn hero-btn-projects"
                onClick={() => scrollToSection('projects')}
              >
                <span>View My Projects</span>
                <ArrowRight size={17} className="btn-icon-arrow" aria-hidden="true" />
              </button>
            </motion.div>
            <motion.div
              className="hero-cta-item"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={canAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.42, delay: 0.8, ease: EASE_OUT }}
            >
              <a
                href={personalInfo.resumePath}
                download="Praveen_R_Resume.pdf"
                className="btn hero-btn-resume"
              >
                <Download size={17} className="btn-icon-download" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>
          </div>

          {/* Social Links & Availability */}
          <div className="hero-meta-row">
            <div className="hero-socials">
              {socialItems.map((item, idx) => (
                <motion.a
                  key={item.key}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  onClick={
                    item.scrollToId
                      ? (e) => {
                          e.preventDefault();
                          scrollToSection(item.scrollToId);
                        }
                      : undefined
                  }
                  className="hero-social-btn"
                  aria-label={item.label}
                  title={item.title}
                  data-tooltip={item.tooltip}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.92 }}
                  animate={canAnimate ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.92 }}
                  transition={{
                    duration: 0.34,
                    delay: 0.88 + idx * 0.07,
                    ease: EASE_OUT,
                  }}
                  whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.06 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>

            <motion.span
              className="hero-meta-divider"
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { opacity: 0, scaleY: 0.4 }}
              animate={canAnimate ? { opacity: 1, scaleY: 1 } : { opacity: 0, scaleY: 0.4 }}
              transition={{ duration: 0.35, delay: 1.05, ease: EASE_OUT }}
            />

            <motion.div
              className="hero-availability-pill"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={canAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.4, delay: 1.08, ease: EASE_OUT }}
            >
              <span className="status-dot" aria-hidden="true" />
              <span>{personalInfo.availability}</span>
            </motion.div>
          </div>
        </div>

        {/* RIGHT COLUMN — REFERENCE-STYLE PORTRAIT COMPOSITION */}
        <div className="hero-portrait-wrap">
          <div className="hero-portrait-stage">
            {/* Subtle decorative upper-right blue halftone dot pattern */}
            <motion.svg
              className="hero-halftone-dots"
              viewBox="0 0 185 160"
              fill="none"
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { opacity: 0, x: 10, y: -6 }}
              animate={canAnimate ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: 10, y: -6 }}
              transition={{ duration: 0.7, delay: 0.22, ease: EASE_OUT }}
            >
              {HALFTONE_DOTS.map((dot) => (
                <circle
                  key={dot.key}
                  cx={dot.cx}
                  cy={dot.cy}
                  r={dot.r}
                  fill="#4b92f7"
                  fillOpacity={dot.opacity}
                />
              ))}
            </motion.svg>

            {/* Large soft pastel-blue organic blob behind the portrait */}
            <motion.div
              className="hero-organic-blob"
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, y: 18 }}
              animate={canAnimate ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 18 }}
              transition={{ duration: 0.72, delay: 0.08, ease: EASE_OUT }}
            >
              <svg
                className="hero-organic-blob-svg"
                viewBox="0 0 720 490"
                fill="none"
                preserveAspectRatio="xMidYMax meet"
              >
                <defs>
                  <linearGradient id="heroBlobOuterGrad" x1="80" y1="70" x2="660" y2="490" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#edf4ff" stopOpacity="0.95" />
                    <stop offset="52%" stopColor="#dcebff" stopOpacity="0.72" />
                    <stop offset="100%" stopColor="#cfe3ff" stopOpacity="0.6" />
                  </linearGradient>
                  <linearGradient id="heroBlobGrad" x1="120" y1="90" x2="620" y2="490" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#dfeeff" />
                    <stop offset="48%" stopColor="#c9e1ff" />
                    <stop offset="100%" stopColor="#b7d6ff" />
                  </linearGradient>
                  <radialGradient id="heroBlobHighlight" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(280 215) rotate(32) scale(340 245)">
                    <stop offset="0%" stopColor="#f2f7ff" stopOpacity="0.7" />
                    <stop offset="55%" stopColor="#d8eaff" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#b7d6ff" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Soft outer translucent tonal halo extending slightly wider */}
                <path
                  d="M66 490
                     C28 456, 8 400, 14 342
                     C20 278, 72 240, 152 218
                     C228 196, 286 164, 344 106
                     C398 52, 474 44, 536 86
                     C600 130, 634 214, 668 300
                     C700 382, 724 446, 656 490
                     Z"
                  fill="url(#heroBlobOuterGrad)"
                />

                {/* Primary smooth modern organic pastel-blue shape */}
                <path
                  d="M96 490
                     C52 462, 32 406, 36 352
                     C40 296, 88 260, 166 238
                     C240 216, 294 186, 348 130
                     C396 80, 464 68, 520 106
                     C578 144, 608 222, 640 302
                     C670 378, 692 444, 626 490
                     Z"
                  fill="url(#heroBlobGrad)"
                />

                {/* Subtle top-left luminous tonal sheen */}
                <path
                  d="M96 490
                     C52 462, 32 406, 36 352
                     C40 296, 88 260, 166 238
                     C240 216, 294 186, 348 130
                     C396 80, 464 68, 520 106
                     C578 144, 608 222, 640 302
                     C670 378, 692 444, 626 490
                     Z"
                  fill="url(#heroBlobHighlight)"
                />
              </svg>
            </motion.div>

            {/* Existing profile portrait overlapping the organic blob naturally */}
            <motion.div
              className="hero-portrait-figure"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 34, scale: 0.96 }}
              animate={canAnimate ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 34, scale: 0.96 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.2 }
                  : { type: 'spring', stiffness: 108, damping: 20, mass: 0.95, delay: 0.14 }
              }
            >
              <img
                src={cutoutPortrait || portraitImg}
                alt="Portrait of Praveen R, Full Stack Developer and AI Enthusiast"
                className={`portrait-img${cutoutPortrait ? ' portrait-img--cutout' : ' portrait-img--blend'}`}
                width="900"
                height="1125"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
