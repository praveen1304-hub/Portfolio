import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function AboutIllustration() {
  const shouldReduceMotion = useReducedMotion();

  const floatLoop = (yRange, duration, delay = 0, extra = {}) =>
    shouldReduceMotion
      ? {}
      : {
          animate: {
            y: yRange,
            ...extra,
          },
          transition: {
            duration,
            repeat: Infinity,
            repeatType: 'loop',
            ease: 'easeInOut',
            delay,
          },
        };

  return (
    <svg
      viewBox="0 0 520 430"
      className="illustration-svg about-hero-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Friendly modern developer sitting cross-legged with a laptop surrounded by floating React, Python, Code, and Data Analytics icons"
    >
      <defs>
        {/* Layered pastel-blue organic backdrop matching Hero Section identity */}
        <linearGradient id="about-blob-outer" x1="60" y1="60" x2="460" y2="390" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F0F6FF" />
          <stop offset="55%" stopColor="#E1EEFF" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#D4E6FF" stopOpacity="0.72" />
        </linearGradient>

        <linearGradient id="about-blob-inner" x1="95" y1="80" x2="430" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFEEFF" />
          <stop offset="52%" stopColor="#CCE2FF" />
          <stop offset="100%" stopColor="#B8D7FF" stopOpacity="0.92" />
        </linearGradient>

        <radialGradient id="about-soft-halo" cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="about-shadow-grad" x1="110" y1="368" x2="430" y2="368" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.06" />
          <stop offset="48%" stopColor="#60A5FA" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.06" />
        </linearGradient>

        {/* Character gradients */}
        <linearGradient id="about-shirt-grad" x1="205" y1="158" x2="315" y2="295" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>

        <linearGradient id="about-shirt-sleeve" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>

        <linearGradient id="about-pants-back" x1="170" y1="270" x2="345" y2="355" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A5F" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>

        <linearGradient id="about-pants-front" x1="160" y1="265" x2="345" y2="355" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#253E6B" />
          <stop offset="65%" stopColor="#172554" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>

        <linearGradient id="about-skin-grad" x1="225" y1="88" x2="295" y2="162" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8C8AE" />
          <stop offset="100%" stopColor="#EAA484" />
        </linearGradient>

        <linearGradient id="about-skin-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E69D7E" />
          <stop offset="100%" stopColor="#D7896A" />
        </linearGradient>

        {/* Laptop */}
        <linearGradient id="about-laptop-lid" x1="190" y1="216" x2="330" y2="295" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#DCE4EF" />
        </linearGradient>

        <linearGradient id="about-laptop-base" x1="175" y1="292" x2="345" y2="306" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="50%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>

        <linearGradient id="about-screen-glow" x1="260" y1="220" x2="260" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
        </linearGradient>

        {/* Planter */}
        <linearGradient id="about-pot-grad" x1="0" y1="40" x2="48" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="65%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>

        {/* Soft elevated badge shadows */}
        <filter id="about-badge-shadow" x="-30%" y="-30%" width="160%" height="175%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#1E3A8A" floodOpacity="0.11" />
        </filter>

        <filter id="about-char-shadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#1E3A8A" floodOpacity="0.09" />
        </filter>
      </defs>

      {/* Soft pastel-blue organic background layers */}
      <motion.g
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        {...floatLoop([0, -5, 0], 8.2, 0, { scale: [1, 1.02, 1] })}
      >
        {/* Wide soft outer echo */}
        <path
          d="M78 248
             C44 176, 86 92, 174 62
             C254 34, 342 54, 404 114
             C466 174, 488 266, 444 330
             C398 396, 266 404, 178 380
             C104 360, 108 310, 78 248 Z"
          fill="url(#about-blob-outer)"
        />
        {/* Primary organic curved shape */}
        <path
          d="M104 252
             C76 190, 110 112, 188 84
             C260 58, 338 78, 392 132
             C444 186, 456 268, 418 322
             C378 378, 266 384, 192 362
             C128 344, 128 304, 104 252 Z"
          fill="url(#about-blob-inner)"
        />
        <circle cx="260" cy="212" r="138" fill="url(#about-soft-halo)" />
      </motion.g>

      {/* Subtle dotted pattern near upper-right (mirrors Hero identity) */}
      <g opacity="0.58" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2, 3, 4].map((col) => {
            if (row + col > 6) return null;
            return (
              <circle
                key={`adot-${row}-${col}`}
                cx={410 + col * 14}
                cy={48 + row * 14}
                r={2.1}
                fill="#60A5FA"
                opacity={0.78 - (row + col) * 0.08}
              />
            );
          })
        )}
      </g>

      {/* Subtle orbital ring behind character */}
      <motion.circle
        cx="260"
        cy="222"
        r="164"
        stroke="#93C5FD"
        strokeWidth="1.25"
        strokeDasharray="5 10"
        opacity="0.52"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
      />

      {/* Ambient decorative shapes & floating dots */}
      <motion.circle
        cx="72"
        cy="176"
        r="5"
        fill="#60A5FA"
        {...floatLoop([-5, 5, -5], 4.2, 0.2, { opacity: [0.45, 0.9, 0.45] })}
      />
      <motion.circle
        cx="464"
        cy="148"
        r="6"
        fill="#93C5FD"
        {...floatLoop([4, -6, 4], 4.8, 0.7, { opacity: [0.4, 0.88, 0.4] })}
      />
      <motion.circle
        cx="126"
        cy="346"
        r="4"
        fill="#60A5FA"
        {...floatLoop([-4, 4, -4], 4.6, 0.4, { opacity: [0.35, 0.8, 0.35] })}
      />
      <motion.circle
        cx="462"
        cy="318"
        r="3.8"
        fill="#93C5FD"
        {...floatLoop([3, -5, 3], 5.1, 0.9, { opacity: [0.4, 0.82, 0.4] })}
      />

      {/* Small soft plus/sparkle accents */}
      <motion.path
        d="M174 62l2.6 6.2 6.2 2.6-6.2 2.6-2.6 6.2-2.6-6.2-6.2-2.6 6.2-2.6 2.6-6.2Z"
        fill="#60A5FA"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        {...floatLoop([-4, 4, -4], 4.0, 0.3, { opacity: [0.55, 0.95, 0.55], scale: [0.92, 1.12, 0.92] })}
      />
      <motion.path
        d="M446 210l2.2 5 5 2.2-5 2.2-2.2 5-2.2-5-5-2.2 5-2.2 2.2-5Z"
        fill="#3B82F6"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        {...floatLoop([4, -5, 4], 4.4, 0.8, { opacity: [0.5, 0.92, 0.5], scale: [0.9, 1.1, 0.9] })}
      />

      {/* Ground contact shadow */}
      <ellipse cx="262" cy="368" rx="154" ry="15" fill="url(#about-shadow-grad)" />
      <ellipse cx="426" cy="368" rx="34" ry="6.5" fill="#93C5FD" opacity="0.28" />

      {/* Stylish minimalist potted plant (bottom-right) */}
      <g transform="translate(398, 266)">
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }}
          {...floatLoop([0, -1.5, 0], 6.0, 0.4)}
        >
          {/* Back leaves */}
          <motion.path
            d="M24 56 C12 36, 4 18, 12 6 C22 18, 26 36, 26 56 Z"
            fill="#16A34A"
            style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }}
            animate={shouldReduceMotion ? undefined : { rotate: [-2.8, 2.4, -2.8] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M30 56 C36 32, 48 16, 56 12 C52 28, 42 44, 32 56 Z"
            fill="#15803D"
            style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }}
            animate={shouldReduceMotion ? undefined : { rotate: [2.6, -2.8, 2.6] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          />
          {/* Front bright leaves */}
          <motion.path
            d="M27 56 C25 32, 28 12, 34 2 C40 16, 38 36, 31 56 Z"
            fill="#22C55E"
            style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }}
            animate={shouldReduceMotion ? undefined : { rotate: [-2, 2.2, -2] }}
            transition={{ duration: 3.9, repeat: Infinity, ease: 'easeInOut', delay: 0.15 }}
          />
          <motion.path
            d="M24 56 C12 46, 0 38, 2 28 C12 32, 20 42, 26 56 Z"
            fill="#4ADE80"
            style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }}
            animate={shouldReduceMotion ? undefined : { rotate: [-3.2, 2.2, -3.2] }}
            transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          />
          {/* Ceramic planter */}
          <path d="M9 56 H47 L41 96 C40.5 99 37.8 101 34.8 101 H21.2 C18.2 101 15.5 99 15 96 L9 56 Z" fill="url(#about-pot-grad)" stroke="#CBD5E1" strokeWidth="1.2" />
          <rect x="6" y="51" width="44" height="7" rx="3.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
          <path d="M12 64 H44" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        </motion.g>
      </g>

      {/* Main developer character sitting cross-legged with laptop */}
      <g transform="translate(136, 62)">
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}
          {...floatLoop([0, -4, 0], 5.2, 0)}
          filter="url(#about-char-shadow)"
        >
          {/* Ambient upward screen light */}
          <motion.path
            d="M78 164 L52 96 H198 L172 164 Z"
            fill="url(#about-screen-glow)"
            animate={shouldReduceMotion ? undefined : { opacity: [0.38, 0.72, 0.38] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Crossed legs — back leg (viewer's right) */}
          <path
            d="M128 214
               C170 218, 212 232, 214 260
               C216 286, 178 298, 128 298
               H78 C64 298, 56 286, 64 274
               C78 252, 108 232, 128 214 Z"
            fill="url(#about-pants-back)"
          />
          {/* Crossed legs — front leg (viewer's left) */}
          <path
            d="M122 214
               C78 218, 34 234, 34 262
               C34 288, 72 300, 128 300
               C156 300, 178 292, 184 278
               C190 264, 168 242, 122 214 Z"
            fill="url(#about-pants-front)"
          />
          {/* Natural trouser crease & fold lines */}
          <path
            d="M58 264 C78 272, 108 274, 134 268 M136 280 C162 280, 186 274, 200 262"
            stroke="#3B82F6"
            strokeOpacity="0.24"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Sneakers tucked under crossed ankles */}
          <g>
            {/* Left sneaker */}
            <path d="M18 282 C16 274, 28 268, 42 272 L58 280 C62 286, 58 294, 50 296 L24 294 C18 292, 18 287, 18 282 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <path d="M22 288 C32 292, 46 292, 56 288" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" />
            {/* Right sneaker */}
            <path d="M224 282 C226 274, 214 268, 200 272 L184 280 C180 286, 184 294, 192 296 L218 294 C224 292, 224 287, 224 282 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <path d="M220 288 C210 292, 196 292, 186 288" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" />
          </g>

          {/* Left & Right upper arms + relaxed forearms resting behind laptop */}
          <path
            d="M78 118 C52 134, 42 168, 52 194 C58 208, 72 212, 86 208"
            stroke="#EAA484"
            strokeWidth="17"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M170 118 C196 134, 206 168, 196 194 C190 208, 176 212, 162 208"
            stroke="#EAA484"
            strokeWidth="17"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Professional Blue T-Shirt torso */}
          <path
            d="M76 112
               C84 96, 102 90, 124 90
               C146 90, 164 96, 172 112
               L182 222
               C162 232, 86 232, 66 222
               L76 112 Z"
            fill="url(#about-shirt-grad)"
          />
          {/* Short blue sleeves */}
          <path
            d="M79 108 C64 114, 52 128, 46 146 L68 156 C74 142, 79 130, 86 122 Z"
            fill="url(#about-shirt-sleeve)"
          />
          <path
            d="M169 108 C184 114, 196 128, 202 146 L180 156 C174 142, 169 130, 162 122 Z"
            fill="url(#about-shirt-sleeve)"
          />
          {/* Subtle crew neckline */}
          <path
            d="M101 93 C109 108, 139 108, 147 93"
            fill="#E69D7E"
          />
          <path
            d="M99 94 C108 112, 140 112, 149 94"
            stroke="#1D4ED8"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Soft shirt highlight & side fold */}
          <path
            d="M86 128 C82 152, 80 176, 78 202"
            stroke="#93C5FD"
            strokeOpacity="0.34"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M162 132 C166 156, 168 178, 170 202"
            stroke="#1E3A8A"
            strokeOpacity="0.28"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Head & Neck with subtle tilt */}
          <motion.g
            style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }}
            {...floatLoop([0, 0, 0], 5.6, 0.25, { rotate: [-1.1, 1.1, -1.1] })}
          >
            {/* Neck */}
            <rect x="112" y="70" width="24" height="30" rx="11" fill="url(#about-skin-shade)" />
            <path d="M112 78 C118 83, 130 83, 136 78" stroke="#CF7F62" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />

            {/* Ears */}
            <circle cx="92" cy="52" r="6.5" fill="#EAA484" />
            <circle cx="92.5" cy="52.5" r="3" fill="#DB8F70" opacity="0.45" />
            <circle cx="156" cy="52" r="6.5" fill="#EAA484" />
            <circle cx="155.5" cy="52.5" r="3" fill="#DB8F70" opacity="0.45" />

            {/* Face */}
            <path
              d="M93 48 C93 26, 106 16, 124 16 C142 16, 155 26, 155 48 C155 70, 141 84, 124 84 C107 84, 93 70, 93 48 Z"
              fill="url(#about-skin-grad)"
            />

            {/* Soft warm cheeks */}
            <ellipse cx="105" cy="58" rx="5.2" ry="2.8" fill="#FB7185" opacity="0.18" />
            <ellipse cx="143" cy="58" rx="5.2" ry="2.8" fill="#FB7185" opacity="0.18" />

            {/* Neat modern dark hairstyle */}
            <path
              d="M92 48
                 C90 25, 103 10, 125 9
                 C146 8, 160 22, 157 46
                 C154 34, 144 28, 132 28
                 C118 28, 106 32, 92 48 Z"
              fill="#0F172A"
            />
            <path
              d="M106 18 C117 12, 132 12, 143 19"
              stroke="#334155"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Eyebrows */}
            <path d="M104 42 C108 39.5, 114 39.5, 117 41.5" stroke="#0F172A" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M131 41.5 C134 39.5, 140 39.5, 144 42" stroke="#0F172A" strokeWidth="2.1" strokeLinecap="round" />

            {/* Friendly blinking eyes */}
            <motion.g
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              animate={shouldReduceMotion ? undefined : { scaleY: [1, 1, 1, 0.08, 1, 1] }}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                times: [0, 0.45, 0.48, 0.5, 0.52, 1],
                ease: 'easeInOut',
              }}
            >
              <circle cx="111" cy="50" r="3" fill="#0F172A" />
              <circle cx="137" cy="50" r="3" fill="#0F172A" />
              <circle cx="112" cy="49" r="0.9" fill="#FFFFFF" />
              <circle cx="138" cy="49" r="0.9" fill="#FFFFFF" />
            </motion.g>

            {/* Subtle nose */}
            <path d="M124 51 C126 56, 125 60, 122 61" stroke="#D18466" strokeWidth="1.8" strokeLinecap="round" fill="none" />

            {/* Confident warm smile */}
            <path d="M115 68 C120 73, 128 73, 133 68" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </motion.g>

          {/* Sleek open laptop resting naturally on the lap */}
          <g>
            {/* Outer aluminum lid */}
            <rect
              x="60"
              y="162"
              width="128"
              height="76"
              rx="11"
              fill="url(#about-laptop-lid)"
              stroke="#CBD5E1"
              strokeWidth="1.8"
            />
            <rect x="68" y="170" width="112" height="60" rx="6" fill="#FFFFFF" opacity="0.9" />
            {/* Minimal blue brand emblem on laptop back */}
            <motion.circle
              cx="124"
              cy="200"
              r="11"
              fill="#2563EB"
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              animate={
                shouldReduceMotion
                  ? { opacity: 0.14 }
                  : { opacity: [0.12, 0.28, 0.12], scale: [0.95, 1.08, 0.95] }
              }
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="124" cy="200" r="4.5" fill="#2563EB" opacity="0.72" />
            {/* Subtle horizontal glint */}
            <path d="M74 176 H112" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />

            {/* Laptop base chassis */}
            <rect x="46" y="236" width="156" height="9" rx="4.5" fill="url(#about-laptop-base)" />
            <rect x="104" y="236" width="40" height="3.2" rx="1.6" fill="#F1F5F9" />
          </g>
        </motion.g>
      </g>

      {/* 1. Floating React.js circular badge (top-left) */}
      <g transform="translate(56, 66)">
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: 'center', cursor: 'pointer' }}
          {...floatLoop([-6, 6, -6], 4.6, 0, { rotate: [-2, 2, -2] })}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.1, y: -6 }}
        >
          <circle cx="34" cy="34" r="32" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="1.8" filter="url(#about-badge-shadow)" />
          <circle cx="34" cy="34" r="26" fill="#F0F9FF" opacity="0.8" />
          <motion.g
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx="34" cy="34" r="3.8" fill="#06B6D4" />
            <ellipse cx="34" cy="34" rx="17.5" ry="6.6" stroke="#06B6D4" strokeWidth="2" />
            <ellipse cx="34" cy="34" rx="17.5" ry="6.6" transform="rotate(60 34 34)" stroke="#06B6D4" strokeWidth="2" />
            <ellipse cx="34" cy="34" rx="17.5" ry="6.6" transform="rotate(120 34 34)" stroke="#06B6D4" strokeWidth="2" />
          </motion.g>
        </motion.g>
      </g>

      {/* 2. Floating Python circular badge (top-right) */}
      <g transform="translate(368, 70)">
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: 'center', cursor: 'pointer' }}
          {...floatLoop([6, -6, 6], 5.1, 0.5, { rotate: [2, -2, 2] })}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.1, y: -6 }}
        >
          <circle cx="34" cy="34" r="32" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="1.8" filter="url(#about-badge-shadow)" />
          <circle cx="34" cy="34" r="26" fill="#F8FAFF" />
          <path
            d="M33.8 15c-7.2 0-6.7 3.2-6.7 3.2v3.3h6.8v1H24.3s-4.6-.5-4.6 6.7c0 7.1 4 6.9 4 6.9h2.4v-3.3s-.1-4 3.9-4h6.7c3.8 0 3.8-3.7 3.8-3.7v-6.1S41.3 15 33.8 15Zm-3.7 2.3a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"
            fill="#2563EB"
          />
          <path
            d="M34.2 51.6c7.2 0 6.7-3.2 6.7-3.2v-3.3h-6.8v-1h9.6s4.6.5 4.6-6.7c0-7.1-4-6.9-4-6.9h-2.4v3.3s.1 4-3.9 4h-6.7c-3.8 0-3.8 3.7-3.8 3.7v6.1s-.8 4 6.7 4Zm3.7-2.3a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"
            fill="#FBBF24"
          />
        </motion.g>
      </g>

      {/* 3. Floating Data Analytics circular badge (mid-left) */}
      <g transform="translate(46, 224)">
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: 'center', cursor: 'pointer' }}
          {...floatLoop([-5, 6, -5], 4.8, 0.7, { rotate: [-1.8, 1.8, -1.8] })}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.1, y: -6 }}
        >
          <circle cx="32" cy="32" r="30" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="1.8" filter="url(#about-badge-shadow)" />
          <circle cx="32" cy="32" r="24" fill="#EFF6FF" opacity="0.85" />
          <motion.rect
            x="18"
            y="34"
            width="6"
            height="12"
            rx="2"
            fill="#60A5FA"
            style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }}
            animate={shouldReduceMotion ? undefined : { scaleY: [0.88, 1.08, 0.88] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.rect
            x="29"
            y="26"
            width="6"
            height="20"
            rx="2"
            fill="#2563EB"
            style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }}
            animate={shouldReduceMotion ? undefined : { scaleY: [1, 0.88, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.35 }}
          />
          <motion.rect
            x="40"
            y="19"
            width="6"
            height="27"
            rx="2"
            fill="#1D4ED8"
            style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }}
            animate={shouldReduceMotion ? undefined : { scaleY: [0.9, 1.06, 0.9] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
          />
          <path d="M18 27 L29 20 L42 14" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
          <circle cx="42" cy="14" r="2.6" fill="#22C55E" stroke="#FFFFFF" strokeWidth="1" />
        </motion.g>
      </g>

      {/* 4. Floating HTML/CSS & Code circular badge (mid-right) */}
      <g transform="translate(392, 184)">
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: 'center', cursor: 'pointer' }}
          {...floatLoop([5, -6, 5], 5.3, 0.35, { rotate: [1.8, -1.8, 1.8] })}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.1, y: -6 }}
        >
          <circle cx="31" cy="31" r="29" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="1.8" filter="url(#about-badge-shadow)" />
          <circle cx="31" cy="31" r="23.5" fill="#EFF6FF" opacity="0.88" />
          <motion.path
            d="M23 23 L15 31 L23 39 M39 23 L47 31 L39 39 M33.5 21 L28.5 41"
            stroke="#2563EB"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={shouldReduceMotion ? undefined : { opacity: [0.82, 1, 0.82] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.g>
      </g>
    </svg>
  );
}

export function SkillsLaptopIllustration() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 280 185"
      className="illustration-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Animated laptop displaying code symbol beside a potted plant"
    >
      <defs>
        <linearGradient id="skills-blob-grad" x1="40" y1="20" x2="230" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFF6FF" />
          <stop offset="100%" stopColor="#DBEAFE" />
        </linearGradient>
        <filter id="skills-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#1E3A8A" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Organic soft blue background */}
      <motion.path
        d="M52 135c-24-30-16-86 30-108 42-20 112-8 144 30 30 36 28 84-10 100-44 18-138 10-164-22Z"
        fill="url(#skills-blob-grad)"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={shouldReduceMotion ? undefined : { scale: [1, 1.03, 1], y: [0, -3, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <ellipse cx="135" cy="158" rx="108" ry="12" fill="#DCE8FF" />

      {/* Decorative spark lines */}
      <motion.path
        d="M164 16l6-8M178 24l10-4M148 16l-2-10"
        stroke="#60A5FA"
        strokeWidth="2.5"
        strokeLinecap="round"
        animate={shouldReduceMotion ? undefined : { opacity: [0.45, 1, 0.45], y: [0, -3, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating Laptop */}
      <motion.g
        animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        filter="url(#skills-shadow)"
      >
        <g transform="translate(46, 36) rotate(-5)">
          <rect x="18" y="4" width="128" height="86" rx="8" fill="#10213A" />
          <rect x="25" y="11" width="114" height="72" rx="4" fill="#2563EB" />
          <motion.path
            d="M66 39l-12 9 12 9M98 39l12 9-12 9M87 35l-9 26"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={shouldReduceMotion ? undefined : { opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </g>
        <path d="M36 130l134-12 22 18-132 14-24-20Z" fill="#334155" />
        <path d="M36 130l24 20h132l-18-12" fill="#1E293B" opacity="0.5" />
      </motion.g>

      {/* Potted plant */}
      <g transform="translate(206, 76)">
        <motion.path
          d="M18 46c-10-14-14-28-6-38 7 8 10 20 10 38"
          fill="#22C55E"
          style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }}
          animate={shouldReduceMotion ? undefined : { rotate: [-3, 3, -3] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M24 46c4-18 12-30 22-34-4 14-9 24-18 34"
          fill="#16A34A"
          style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }}
          animate={shouldReduceMotion ? undefined : { rotate: [3, -3, 3] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        />
        <motion.path
          d="M22 46c0-20 3-34 8-42 4 10 4 24-2 42"
          fill="#4ADE80"
          style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }}
          animate={shouldReduceMotion ? undefined : { rotate: [-2, 2.5, -2] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.15 }}
        />
        <path d="M10 46h26l-4 28H14l-4-28Z" fill="#475569" />
        <rect x="8" y="42" width="30" height="6" rx="3" fill="#334155" />
      </g>
    </svg>
  );
}

export function TrophyIllustration() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 240 220"
      className="illustration-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Animated golden achievement trophy illustration"
    >
      <defs>
        <radialGradient id="trophy-glow-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FEF9C3" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft pulsing glow */}
      <motion.circle
        cx="120"
        cy="112"
        r="92"
        fill="url(#trophy-glow-grad)"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={shouldReduceMotion ? undefined : { scale: [0.95, 1.06, 0.95], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.ellipse
        cx="120"
        cy="196"
        rx="70"
        ry="10"
        fill="#E2E8F0"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={shouldReduceMotion ? undefined : { scaleX: [1, 0.92, 1] }}
        transition={{ duration: 4.0, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating Trophy & Laurels */}
      <motion.g
        animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 4.0, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M72 152c-22-18-32-52-20-84 8 10 10 20 6 30 10-4 16 2 14 14-10 2-14 10-8 18 8 0 12 8 8 22Z"
          fill="#FACC15"
        />
        <path
          d="M168 152c22-18 32-52 20-84-8 10-10 20-6 30-10-4-16 2-14 14 10 2 14 10 8 18-8 0-12 8-8 22Z"
          fill="#FACC15"
        />
        <path
          d="M84 56H64c-6 0-10 5-10 12 0 16 12 30 30 32"
          stroke="#EAB308"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M156 56h20c6 0 10 5 10 12 0 16-12 30-30 32"
          stroke="#EAB308"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path d="M80 42h80v42c0 24-18 44-40 44s-40-20-40-44V42Z" fill="#FACC15" />
        <path d="M88 42h24v42c0 18 4 32 10 42-22-4-34-22-34-42V42Z" fill="#FDE047" />
        <rect x="74" y="36" width="92" height="10" rx="5" fill="#EAB308" />
        <rect x="112" y="126" width="16" height="32" fill="#CA8A04" />
        <path d="M92 158h56l6 14H86l6-14Z" fill="#EAB308" />
        <rect x="82" y="172" width="76" height="22" rx="4" fill="#1E293B" />
        <rect x="96" y="179" width="48" height="8" rx="3" fill="#FACC15" />
      </motion.g>

      {/* Twinkling Sparkles */}
      <motion.path
        d="M52 44l4 8 8 4-8 4-4 8-4-8-8-4 8-4 4-8Z"
        fill="#FACC15"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={shouldReduceMotion ? undefined : { scale: [0.85, 1.2, 0.85], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M188 38l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z"
        fill="#F59E0B"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={shouldReduceMotion ? undefined : { scale: [1.15, 0.85, 1.15], opacity: [1, 0.55, 1] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />
    </svg>
  );
}
