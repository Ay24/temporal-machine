import React, { useState, useEffect, useRef } from 'react';

/**
 * Year display — large typographic number, era-adaptive style.
 * Includes a digit-roll animation on change.
 */
export default function YearDisplay({ year, era }) {
  const [displayed, setDisplayed] = useState(year);
  const [rolling, setRolling] = useState(false);
  const prevYear = useRef(year);

  useEffect(() => {
    if (year === prevYear.current) return;
    prevYear.current = year;

    setRolling(true);
    const t = setTimeout(() => {
      setDisplayed(year);
      setRolling(false);
    }, 130);
    return () => clearTimeout(t);
  }, [year]);

  const isLight = era?.id === 'flat';
  const isNeon = era?.id === 'psychedelic';
  const isCRT = era?.id === 'crt';

  return (
    <div
      className="year-display overflow-hidden leading-none"
      style={{
        fontSize: era?.yearFontSize || '8rem',
        fontWeight: era?.yearFontWeight || '900',
        fontFamily: era?.font || 'Inter, sans-serif',
        letterSpacing: era?.letterSpacing || '-0.03em',
        color: era?.text || '#ffffff',
        textShadow: isNeon
          ? `0 0 10px ${era.accent}, 0 0 30px ${era.accent}, 0 0 80px ${era.accent}`
          : isCRT
          ? `0 0 8px ${era.accent}, 0 0 20px rgba(0,255,65,0.5)`
          : `0 2px 20px rgba(var(--era-accent-rgb), 0.5)`,
        userSelect: 'none',
      }}
    >
      <span
        className={rolling ? 'digit-roll' : ''}
        style={{ display: 'inline-block' }}
      >
        {isCRT ? `[${displayed}]` : displayed}
      </span>
    </div>
  );
}
