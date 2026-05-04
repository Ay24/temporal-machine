/**
 * ERA CONFIGURATION
 * Each era defines design tokens that are applied as CSS custom properties.
 * Years not exactly mapped inherit from the era they belong to.
 */

export const ERAS = [
  {
    id: 'analog',
    name: 'Analog',
    range: [1960, 1975],
    font: '"Courier Prime", monospace',
    bg: '#1a1008',
    surface: 'rgba(30, 18, 8, 0.88)',
    text: '#d4b483',
    accent: '#c8943a',
    accentRgb: '200, 148, 58',
    border: 'rgba(200, 148, 58, 0.3)',
    borderRadius: '2px',
    blur: '0px',
    overlayOpacity: '0.82',
    glow: '0 2px 8px rgba(200, 148, 58, 0.3), inset 0 1px 0 rgba(200,148,58,0.1)',
    transitionEffect: 'filmBurn',
    effects: { grain: true, sepia: true, scanlines: false, crt: false },
    knobMaterial: 'bakelite',
    yearFontSize: '7rem',
    yearFontWeight: '700',
    letterSpacing: '0.08em',
  },
  {
    id: 'psychedelic',
    name: 'Psychedelic',
    range: [1976, 1989],
    font: '"Bebas Neue", "Raleway", sans-serif',
    bg: '#0d0020',
    surface: 'rgba(15, 0, 40, 0.85)',
    text: '#ff88ff',
    accent: '#ff00ff',
    accentRgb: '255, 0, 255',
    border: 'rgba(255, 0, 255, 0.4)',
    borderRadius: '4px',
    blur: '2px',
    overlayOpacity: '0.78',
    glow: '0 0 20px rgba(255,0,255,0.6), 0 0 60px rgba(0,255,255,0.2)',
    transitionEffect: 'glitch',
    effects: { grain: false, sepia: false, scanlines: false, crt: false, neon: true },
    knobMaterial: 'chrome',
    yearFontSize: '8rem',
    yearFontWeight: '400',
    letterSpacing: '0.12em',
  },
  {
    id: 'crt',
    name: 'CRT',
    range: [1990, 1999],
    font: '"VT323", monospace',
    bg: '#001100',
    surface: 'rgba(0, 20, 0, 0.9)',
    text: '#00ff41',
    accent: '#00ff41',
    accentRgb: '0, 255, 65',
    border: 'rgba(0, 255, 65, 0.4)',
    borderRadius: '0px',
    blur: '0px',
    overlayOpacity: '0.88',
    glow: '0 0 10px rgba(0,255,65,0.8), inset 0 0 20px rgba(0,255,65,0.1)',
    transitionEffect: 'crtFlicker',
    effects: { grain: false, sepia: false, scanlines: true, crt: true },
    knobMaterial: 'plastic',
    yearFontSize: '9rem',
    yearFontWeight: '400',
    letterSpacing: '0.02em',
  },
  {
    id: 'skeuomorphic',
    name: 'Skeuomorphic',
    range: [2000, 2008],
    font: '"Trebuchet MS", "Georgia", serif',
    bg: '#1c1c2e',
    surface: 'rgba(40, 40, 60, 0.92)',
    text: '#e8e8f0',
    accent: '#4a9eff',
    accentRgb: '74, 158, 255',
    border: 'rgba(120, 120, 160, 0.6)',
    borderRadius: '8px',
    blur: '4px',
    overlayOpacity: '0.88',
    glow: '0 4px 16px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.15), 0 0 0 1px rgba(74,158,255,0.3)',
    transitionEffect: 'crossfade',
    effects: { grain: false, sepia: false, scanlines: false, crt: false, skeu: true },
    knobMaterial: 'metal',
    yearFontSize: '7rem',
    yearFontWeight: '700',
    letterSpacing: '0.04em',
  },
  {
    id: 'flat',
    name: 'Flat Design',
    range: [2009, 2015],
    font: '"Helvetica Neue", "Arial", sans-serif',
    bg: '#f0f4f8',
    surface: 'rgba(255, 255, 255, 0.92)',
    text: '#2c3e50',
    accent: '#e74c3c',
    accentRgb: '231, 76, 60',
    border: 'rgba(0,0,0,0.08)',
    borderRadius: '4px',
    blur: '0px',
    overlayOpacity: '0.93',
    glow: '0 2px 8px rgba(0,0,0,0.12)',
    transitionEffect: 'crossfade',
    effects: { grain: false, sepia: false, scanlines: false, crt: false },
    knobMaterial: 'flat',
    yearFontSize: '7rem',
    yearFontWeight: '700',
    letterSpacing: '-0.02em',
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    range: [2016, 2020],
    font: '"Space Grotesk", "Inter", sans-serif',
    bg: '#0f0f1a',
    surface: 'rgba(15, 15, 30, 0.88)',
    text: '#ffffff',
    accent: '#7c3aed',
    accentRgb: '124, 58, 237',
    border: 'rgba(124, 58, 237, 0.25)',
    borderRadius: '16px',
    blur: '10px',
    overlayOpacity: '0.75',
    glow: '0 8px 32px rgba(124, 58, 237, 0.25)',
    transitionEffect: 'crossfade',
    effects: { grain: false, sepia: false, scanlines: false, crt: false },
    knobMaterial: 'frosted',
    yearFontSize: '8rem',
    yearFontWeight: '800',
    letterSpacing: '-0.03em',
  },
  {
    id: 'glass',
    name: 'Glassmorphism',
    range: [2021, 2026],
    font: '"Inter", system-ui, sans-serif',
    bg: '#060611',
    surface: 'rgba(255, 255, 255, 0.06)',
    text: '#ffffff',
    accent: '#06b6d4',
    accentRgb: '6, 182, 212',
    border: 'rgba(255, 255, 255, 0.12)',
    borderRadius: '20px',
    blur: '24px',
    overlayOpacity: '0.5',
    glow: '0 8px 32px rgba(6, 182, 212, 0.2), inset 0 1px 0 rgba(255,255,255,0.1)',
    transitionEffect: 'crossfade',
    effects: { grain: false, sepia: false, scanlines: false, crt: false, glass: true },
    knobMaterial: 'glass',
    yearFontSize: '9rem',
    yearFontWeight: '900',
    letterSpacing: '-0.04em',
  },
];

/** Get era config for a given year */
export function getEraForYear(year) {
  for (const era of ERAS) {
    if (year >= era.range[0] && year <= era.range[1]) return era;
  }
  return ERAS[ERAS.length - 1];
}

/** Interpolate between two eras for smooth transitions */
export function interpolateEra(year) {
  const era = getEraForYear(year);
  const nextEraIdx = ERAS.findIndex(e => e.id === era.id) + 1;
  if (nextEraIdx >= ERAS.length) return era;

  // How far through this era are we? (0 to 1)
  const rangeSize = era.range[1] - era.range[0];
  const yearIntoEra = year - era.range[0];
  const progress = rangeSize > 0 ? yearIntoEra / rangeSize : 0;

  // Only blend the last 15% of an era into the next
  if (progress < 0.85) return era;

  // Blend factor for the last 15%
  const blend = (progress - 0.85) / 0.15;
  const nextEra = ERAS[nextEraIdx];

  // Interpolate border-radius numerically
  const r1 = parseFloat(era.borderRadius) || 0;
  const r2 = parseFloat(nextEra.borderRadius) || 0;
  const blendedRadius = `${(r1 + (r2 - r1) * blend).toFixed(1)}px`;

  const r3 = parseFloat(era.blur) || 0;
  const r4 = parseFloat(nextEra.blur) || 0;
  const blendedBlur = `${(r3 + (r4 - r3) * blend).toFixed(1)}px`;

  return {
    ...era,
    borderRadius: blendedRadius,
    blur: blendedBlur,
    // Font switches at 50% blend threshold
    font: blend > 0.5 ? nextEra.font : era.font,
  };
}
