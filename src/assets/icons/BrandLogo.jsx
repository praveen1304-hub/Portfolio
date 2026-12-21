import React from 'react';

export function BrandLogo({ size = 28, variant = 'primary' }) {
  const fillColor = variant === 'light' ? '#3B82F6' : '#2563EB';
  const accentColor = variant === 'light' ? '#93C5FD' : '#60A5FA';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Curved bowl of P */}
      <path
        d="M12 4H21.2C26.06 4 29.5 7.52 29.5 12.75C29.5 17.98 26.06 21.5 21.2 21.5H12V15.4H20.4C22.25 15.4 23.3 14.42 23.3 12.75C23.3 11.08 22.25 10.1 20.4 10.1H12V4Z"
        fill={accentColor}
      />
      {/* Vertical stem of P */}
      <path
        d="M7 5.5C7 4.67157 7.67157 4 8.5 4H13.5C14.3284 4 15 4.67157 15 5.5V30.5C15 31.3284 14.3284 32 13.5 32H8.5C7.67157 32 7 31.3284 7 30.5V5.5Z"
        fill={fillColor}
      />
    </svg>
  );
}
