import React from 'react';

export function SkillIcon({ id }) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <path
            d="M23.8 6c-7.5 0-7 3.3-7 3.3v3.4h7.1v1.1H14s-4.8-.5-4.8 7c0 7.4 4.2 7.2 4.2 7.2h2.5v-3.5s-.1-4.2 4.1-4.2h7c4 0 4-3.8 4-3.8V10.1S31.6 6 23.8 6Zm-3.9 2.4c.7 0 1.3.6 1.3 1.3s-.6 1.3-1.3 1.3a1.3 1.3 0 0 1 0-2.6Z"
            fill="#3776AB"
          />
          <path
            d="M24.2 42c7.5 0 7-3.3 7-3.3v-3.4h-7.1v-1.1H34s4.8.5 4.8-7c0-7.4-4.2-7.2-4.2-7.2h-2.5v3.5s.1 4.2-4.1 4.2h-7c-4 0-4 3.8-4 3.8v6.4S16.4 42 24.2 42Zm3.9-2.4a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'c':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <path
            d="M24 6 39.6 15v18L24 42 8.4 33V15L24 6Z"
            fill="#2563EB"
          />
          <path
            d="M24 14.5a9.5 9.5 0 1 0 8.2 14.3l-4.1-2.4A4.8 4.8 0 1 1 24 19.2c1.8 0 3.3.9 4.1 2.3l4.1-2.4A9.5 9.5 0 0 0 24 14.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <rect x="7" y="7" width="34" height="34" rx="5" fill="#F7DF1E" />
          <path
            d="M26.5 34.4c.8 1.3 1.8 2.2 3.5 2.2 1.5 0 2.4-.7 2.4-1.8 0-1.2-1-1.7-2.6-2.4l-.9-.4c-2.6-1.1-4.3-2.5-4.3-5.4 0-2.7 2-4.7 5.2-4.7 2.3 0 3.9.8 5 2.8l-2.8 1.8c-.6-1.1-1.3-1.5-2.3-1.5s-1.7.7-1.7 1.5c0 1.1.7 1.5 2.2 2.2l.9.4c3 1.3 4.7 2.6 4.7 5.6 0 3.2-2.5 5-5.9 5-3.3 0-5.4-1.6-6.5-3.7l3.1-1.6Zm-12 .3c.6 1 1.1 1.9 2.4 1.9 1.2 0 2-.5 2-2.3V22.2h3.7v12.2c0 3.7-2.2 5.4-5.4 5.4-2.9 0-4.6-1.5-5.4-3.3l2.7-1.8Z"
            fill="#10213A"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="3.6" fill="#06B6D4" />
          <ellipse cx="24" cy="24" rx="17" ry="6.5" stroke="#06B6D4" strokeWidth="2.4" fill="none" />
          <ellipse
            cx="24"
            cy="24"
            rx="17"
            ry="6.5"
            transform="rotate(60 24 24)"
            stroke="#06B6D4"
            strokeWidth="2.4"
            fill="none"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="17"
            ry="6.5"
            transform="rotate(120 24 24)"
            stroke="#06B6D4"
            strokeWidth="2.4"
            fill="none"
          />
        </svg>
      );
    case 'flask':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <path
            d="M19 9h10M21 9v8.5l-8.2 14.3A4 4 0 0 0 16.3 38h15.4a4 4 0 0 0 3.5-6.2L27 17.5V9"
            stroke="#10213A"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path d="M16.5 28.5h15l2.3 4.2a2 2 0 0 1-1.8 3H16a2 2 0 0 1-1.8-3l2.3-4.2Z" fill="#2563EB" opacity="0.25" />
          <circle cx="22" cy="31" r="1.5" fill="#2563EB" />
          <circle cx="27" cy="33" r="1.2" fill="#2563EB" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <ellipse cx="24" cy="14" rx="13" ry="5" fill="#00758F" />
          <path
            d="M11 14v8c0 2.8 5.8 5 13 5s13-2.2 13-5v-8"
            fill="#E0F2FE"
            stroke="#00758F"
            strokeWidth="2.4"
          />
          <path
            d="M11 22v10c0 2.8 5.8 5 13 5s13-2.2 13-5V22"
            fill="#F8FAFC"
            stroke="#00758F"
            strokeWidth="2.4"
          />
          <circle cx="31" cy="28" r="2" fill="#F29111" />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <path d="M9 7h30l-2.7 30.2L24 41l-12.3-3.8L9 7Z" fill="#E34F26" />
          <path d="M24 9.5v28.9l9.9-2.8L36.2 9.5H24Z" fill="#EF652A" />
          <path
            d="M15.6 15h16.8l-.4 3.8H19.4l.4 4h11.8l-.9 10.2L24 35l-6.7-2-.4-4.7h3.7l.2 2.2 3.2.9 3.2-.9.3-3.9H16.2L15.6 15Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <path d="M9 7h30l-2.7 30.2L24 41l-12.3-3.8L9 7Z" fill="#1572B6" />
          <path d="M24 9.5v28.9l9.9-2.8L36.2 9.5H24Z" fill="#33A9DC" />
          <path
            d="M15.6 15h16.8l-.5 3.8H24.2l7.4 3.1-.6 10.9L24 35l-6.8-2-.5-4.7h3.7l.3 2.2 3.3.9 3.2-.9.3-4.1H16.4l.3-3.6h7.4l-7.8-3.3-.7-4.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <rect
            x="24"
            y="6"
            width="25.5"
            height="25.5"
            rx="4"
            transform="rotate(45 24 6)"
            fill="#F05032"
          />
          <circle cx="24" cy="18" r="2.6" fill="#FFFFFF" />
          <circle cx="24" cy="30" r="2.6" fill="#FFFFFF" />
          <circle cx="30" cy="24" r="2.6" fill="#FFFFFF" />
          <path d="M24 18v12M24 18l6 6" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="#10213A" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 12.5c-6.4 0-11.5 5.1-11.5 11.5 0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9 0-6.4-5.1-11.5-11.5-11.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'data-analysis':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <rect x="8" y="34" width="32" height="3" rx="1.5" fill="#10213A" />
          <rect x="11" y="23" width="6" height="11" rx="2" fill="#60A5FA" />
          <rect x="21" y="16" width="6" height="18" rx="2" fill="#2563EB" />
          <rect x="31" y="10" width="6" height="24" rx="2" fill="#1D4ED8" />
          <path d="M12 19l10-6 11-5" stroke="#10213A" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'dsa':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <rect x="6" y="10" width="36" height="28" rx="6" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="2" />
          <path
            d="M18 19l-5 5 5 5M30 19l5 5-5 5M26 17l-4 14"
            stroke="#10213A"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <rect x="14" y="19" width="5" height="4.5" rx="0.8" fill="#2496ED" />
          <rect x="20" y="19" width="5" height="4.5" rx="0.8" fill="#2496ED" />
          <rect x="26" y="19" width="5" height="4.5" rx="0.8" fill="#2496ED" />
          <rect x="20" y="13.5" width="5" height="4.5" rx="0.8" fill="#2496ED" />
          <rect x="26" y="13.5" width="5" height="4.5" rx="0.8" fill="#2496ED" />
          <path
            d="M8.5 25.5h26.5c1.5 0 3.2-1 4.2-2.6 1 1.3 1.4 3 .8 4.6-.9 2.5-3.4 4.2-6.2 5.4-4 1.7-9.2 2.4-14.4 1.7C13.6 33.8 9.2 30.8 8.5 25.5Z"
            fill="#2496ED"
          />
          <circle cx="15" cy="29" r="1.1" fill="#FFFFFF" />
        </svg>
      );
    default:
      return null;
  }
}
