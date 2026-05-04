import { useEffect, useRef } from 'react';
import { interpolateEra, getEraForYear } from '../eras/eraConfig';

/**
 * Applies era CSS custom properties to :root whenever year changes.
 * Returns the current era config.
 */
export function useEraTheme(year) {
  const prevEraRef = useRef(null);

  useEffect(() => {
    const era = interpolateEra(year);
    const root = document.documentElement;

    root.style.setProperty('--era-bg', era.bg);
    root.style.setProperty('--era-surface', era.surface);
    root.style.setProperty('--era-text', era.text);
    root.style.setProperty('--era-accent', era.accent);
    root.style.setProperty('--era-accent-rgb', era.accentRgb);
    root.style.setProperty('--era-border', era.border);
    root.style.setProperty('--era-font', era.font);
    root.style.setProperty('--era-border-radius', era.borderRadius);
    root.style.setProperty('--era-blur', era.blur);
    root.style.setProperty('--era-overlay-opacity', era.overlayOpacity);
    root.style.setProperty('--era-glow', era.glow);

    // Update body background
    document.body.style.background = era.bg;

    prevEraRef.current = era;
  }, [year]);

  return getEraForYear(year);
}
