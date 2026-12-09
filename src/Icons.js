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

// The wordmark from the main Alchemix app, drawn in the current text colour,
// followed by the name of this site ("STATS" or "EARN").
export function AlchemixLogo({ suffix }) {
  return (
    <span className="alchemix-logo" role="img" aria-label={`Alchemix ${suffix}`}>
      <span className="alchemix-logo-mark">
      <svg viewBox="0 0 358 61" fill="currentColor" aria-hidden="true">
        <path d="M249.76 12.1801H225.81V18.2001H249.76V12.1801Z" />
        <path d="M247.84 27.3199H225.81V33.3399H245.01L247.84 27.3199Z" />
        <path d="M250.43 42.45H225.81V48.47H250.43V42.45Z" />
        <path d="M89.88 12.25H88.85L73.04 48.53H79.26L82.84 39.78H95.2L98.63 48.53H105.68L90.02 12.59L89.87 12.25H89.88ZM85.07 34.34L89.15 25.5L93.06 34.34H85.07Z" />
        <path d="M120.42 12.12H114.3V48.54H137.92V42.48H120.42V12.12Z" />
        <path d="M170.33 40.35C169.5 41.03 168.41 41.64 167.09 42.17C165.78 42.69 164.24 42.96 162.5 42.96C160.08 42.96 157.94 42.41 156.16 41.33C154.37 40.25 152.98 38.75 152 36.87C151.02 34.98 150.53 32.8 150.53 30.4C150.53 28 151.07 25.88 152.14 24C153.21 22.11 154.66 20.58 156.44 19.47C158.21 18.36 160.17 17.8 162.26 17.8C163.87 17.8 165.34 18.08 166.65 18.63C167.99 19.2 169.13 19.8 170.04 20.43L170.61 20.83L173.13 14.96L172.71 14.7C171.47 13.93 169.94 13.24 168.15 12.64C166.34 12.04 164.31 11.73 162.11 11.73C159.51 11.73 157.08 12.21 154.88 13.14C152.69 14.08 150.76 15.41 149.15 17.1C147.54 18.79 146.28 20.81 145.4 23.09C144.52 25.37 144.07 27.91 144.07 30.64C144.07 33.11 144.49 35.47 145.33 37.65C146.17 39.84 147.4 41.81 148.99 43.5C150.58 45.19 152.52 46.54 154.77 47.51C157.01 48.48 159.58 48.99 162.4 49.02C162.54 49.02 162.67 49.02 162.81 49.02C164.33 49.02 165.76 48.85 167.07 48.51C168.49 48.14 169.74 47.7 170.79 47.18C171.83 46.67 172.65 46.22 173.22 45.85L173.64 45.58L170.91 39.89L170.35 40.35H170.33Z" />
        <path d="M207.46 27.25H190.75V12.12H184.63V48.54H190.75V33.26H207.46V48.54H213.63V12.12H207.46V27.25Z" />
        <path d="M280.46 35.7L263.52 12.12H262.62V48.54H268.59V29.23L280.05 44.86H280.72L292.46 28.49V48.54H298.58V12.12H297.63L280.46 35.7Z" />
        <path d="M316.52 12.1801H310.4V48.5301H316.52V12.1801Z" />
        <path d="M346.13 30.1301L357.51 12.1801H350.11L342.69 24.8201L334.54 12.1801H326.86L338.17 29.8201L326.39 48.5401H333.93L341.68 35.3001L350.17 48.5401H358L346.13 30.1301Z" />
        <path d="M30.39 60.03C46.7597 60.03 60.03 46.7597 60.03 30.39C60.03 14.0203 46.7597 0.75 30.39 0.75C14.0203 0.75 0.75 14.0203 0.75 30.39C0.75 46.7597 14.0203 60.03 30.39 60.03Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30.39 38.97V60.04" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30.39 0.75V6.99" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30.3899 38.97L10.1899 22.98L30.3899 6.98999L50.5899 22.98L41.5699 30.12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M47.49 40.37L50.59 37.92V22.98" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.1899 22.98V37.92L30.3899 53.9L39.5099 46.69" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13.74 40.72L10.29 46.69H21.28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30.39 46.69H50.5L30.39 11.87L19.88 30.07" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      </span>
      <span className="alchemix-logo-suffix" aria-hidden="true">{suffix}</span>
    </span>
  );
}
