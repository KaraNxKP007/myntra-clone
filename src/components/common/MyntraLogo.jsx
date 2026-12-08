import React, { useState } from 'react';

const OFFICIAL_MYNTRA_LOGO_URL =
  'https://upload.wikimedia.org/wikipedia/commons/b/bc/Myntra_Logo.png';

/**
 * Renders the official Myntra logo with a clean brand-palette SVG fallback
 * if external image loading is blocked or offline.
 */
export default function MyntraLogo({ height = 36, className = '' }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <svg
        width={Math.round(height * 1.38)}
        height={height}
        viewBox="0 0 110 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Myntra"
      >
        <path
          d="M12 68L26 14C28 7 36 7 40 13L55 37L44 55L29 31L22 68H12Z"
          fill="#FF3F6C"
        />
        <path
          d="M36 13L55 44L74 13C78 7 86 7 88 14L102 68H90L80 30L61 60C58 65 52 65 49 60L30 30L36 13Z"
          fill="#F25511"
        />
        <path d="M55 37L74 13L64 46L55 37Z" fill="#FB9B24" />
      </svg>
    );
  }

  return (
    <img
      src={OFFICIAL_MYNTRA_LOGO_URL}
      alt="Myntra"
      height={height}
      style={{ height: `${height}px`, width: 'auto', objectFit: 'contain' }}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
