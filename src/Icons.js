import React from 'react';

// Paints a single-colour SVG file in the current text colour. The line icons
// in ./logos have the brand peach baked in, which disappears on the light theme.
export function MaskIcon({ src, className }) {
  const image = `url("${src}")`;
  return <span aria-hidden="true" className={`mask-icon ${className}`} style={{ WebkitMaskImage: image, maskImage: image }} />;
}

export function ThemeToggle({ isDarkMode, onClick }) {
  return (
    <button type="button" className="theme-toggle" onClick={onClick} aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {isDarkMode ? (
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </>
        )}
      </svg>
    </button>
  );
}

export function DownloadButton({ onClick }) {
  return (
    <button type="button" className="chart-download" onClick={onClick} aria-label="Download chart as PNG">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
      </svg>
    </button>
  );
}
