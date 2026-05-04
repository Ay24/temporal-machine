import React, { useEffect, useRef, useState, useCallback } from 'react';

/**
 * TransitionController — manages cinematic transition overlays.
 * Fires the correct effect based on era + direction.
 */

function useTransitionEffect() {
  const [active, setActive] = useState(null); // null | 'filmBurn' | 'glitch' | 'crtFlicker' | 'vhsRewind' | 'crossfade'
  const timerRef = useRef(null);

  const fire = useCallback((effectName, durationMs = 600) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setActive(effectName);
    timerRef.current = setTimeout(() => setActive(null), durationMs);
  }, []);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return { active, fire };
}

export default function TransitionController({ year, direction, era, children }) {
  const { active, fire } = useTransitionEffect();
  const prevYearRef = useRef(year);
  const prevEraRef = useRef(era?.id);

  useEffect(() => {
    const prevYear = prevYearRef.current;
    const prevEraId = prevEraRef.current;
    prevYearRef.current = year;
    prevEraRef.current = era?.id;

    const eraChanged = era?.id !== prevEraId;
    const goingBack = direction < 0;

    if (eraChanged) {
      // Decade/era crossing — strongest effect
      const eraId = era?.id;
      if (eraId === 'analog' || prevEraId === 'analog') {
        fire('filmBurn', 700);
      } else if (eraId === 'crt' || prevEraId === 'crt') {
        fire('crtFlicker', 500);
      } else if (eraId === 'psychedelic' || prevEraId === 'psychedelic') {
        fire('glitch', 500);
      } else {
        fire('glitch', 400);
      }
      return;
    }

    // Same era — direction-based
    if (goingBack) {
      if (era?.id === 'crt' || era?.id === 'analog' || era?.id === 'psychedelic') {
        fire('vhsRewind', 500);
      } else {
        fire('crossfade', 300);
      }
    }
    // Going forward — no full transition, just video crossfade
  }, [year, era?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {children}

      {/* Film Burn */}
      <div
        className={`film-burn-overlay ${active === 'filmBurn' ? 'active' : ''}`}
        aria-hidden="true"
      />

      {/* CRT Flicker */}
      {active === 'crtFlicker' && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed', inset: 0, zIndex: 100, pointerEvents: 'none',
            animation: 'flicker 0.12s steps(2) 4',
            background: 'rgba(0,255,65,0.06)',
          }}
        />
      )}

      {/* Glitch */}
      {active === 'glitch' && (
        <>
          <div
            aria-hidden="true"
            style={{
              position: 'fixed', inset: 0, zIndex: 101, pointerEvents: 'none',
              animation: 'glitch 0.35s steps(3) 1 forwards',
              background: 'transparent',
              mixBlendMode: 'difference',
              backdropFilter: 'hue-rotate(180deg)',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'fixed', inset: 0, zIndex: 100, pointerEvents: 'none',
              background: 'rgba(255,0,255,0.15)',
              animation: 'flicker 0.08s steps(2) 3',
            }}
          />
        </>
      )}

      {/* VHS Rewind */}
      {active === 'vhsRewind' && (
        <div
          aria-hidden="true"
          className="vhs-rewind-effect"
          style={{
            position: 'fixed', inset: 0, zIndex: 100, pointerEvents: 'none',
            background: 'repeating-linear-gradient(0deg,rgba(0,0,0,0.3) 0px,rgba(0,0,0,0.3) 2px,transparent 2px,transparent 4px)',
          }}
        />
      )}

      {/* Crossfade — subtle white flash */}
      {active === 'crossfade' && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed', inset: 0, zIndex: 99, pointerEvents: 'none',
            background: 'rgba(255,255,255,0.03)',
            animation: 'flicker 0.15s ease-out 1 forwards',
          }}
        />
      )}
    </>
  );
}
