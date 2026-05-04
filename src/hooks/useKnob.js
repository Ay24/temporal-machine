import { useState, useRef, useCallback, useEffect } from 'react';

const MIN_YEAR = 1960;
const MAX_YEAR = 2026;
const TOTAL_YEARS = MAX_YEAR - MIN_YEAR; // 64
const ARC_DEG = 270; // total knob sweep in degrees
const START_ANGLE = -225; // starting angle in CSS degrees (7 o'clock position)

// Physics constants
const INERTIA_FRICTION = 0.88; // velocity multiplier per frame
const SNAP_VELOCITY_THRESHOLD = 0.3; // deg/frame below which we snap
const MIN_VELOCITY_TO_INERTIA = 1.5; // must be above this to trigger inertia

/** Convert year to knob angle */
export function yearToAngle(year) {
  const progress = (year - MIN_YEAR) / TOTAL_YEARS;
  return START_ANGLE + progress * ARC_DEG;
}

/** Convert knob angle to year */
export function angleToYear(angleDeg) {
  const progress = (angleDeg - START_ANGLE) / ARC_DEG;
  const raw = MIN_YEAR + progress * TOTAL_YEARS;
  return Math.max(MIN_YEAR, Math.min(MAX_YEAR, Math.round(raw)));
}

export function useKnob({ initialYear = 1975, onYearChange, onTick } = {}) {
  const [year, setYear] = useState(initialYear);
  const [displayAngle, setDisplayAngle] = useState(yearToAngle(initialYear));
  const [isDragging, setIsDragging] = useState(false);

  // Refs for pointer tracking (no re-render)
  const angleRef = useRef(yearToAngle(initialYear));
  const lastPointerPos = useRef(null);
  const velocityRef = useRef(0);
  const lastYearRef = useRef(initialYear);
  const rafRef = useRef(null);
  const knobCenterRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);

  const clampAngle = (a) => Math.max(START_ANGLE, Math.min(START_ANGLE + ARC_DEG, a));

  const commitYear = useCallback((newYear) => {
    if (newYear !== lastYearRef.current) {
      lastYearRef.current = newYear;
      setYear(newYear);
      onYearChange?.(newYear);
      onTick?.();
    }
  }, [onYearChange, onTick]);

  // Inertia loop
  const startInertia = useCallback(() => {
    const tick = () => {
      velocityRef.current *= INERTIA_FRICTION;
      if (Math.abs(velocityRef.current) < SNAP_VELOCITY_THRESHOLD) {
        // Snap to nearest year
        const snapped = yearToAngle(angleToYear(angleRef.current));
        angleRef.current = snapped;
        setDisplayAngle(snapped);
        commitYear(angleToYear(snapped));
        velocityRef.current = 0;
        return;
      }
      const newAngle = clampAngle(angleRef.current + velocityRef.current);
      angleRef.current = newAngle;
      setDisplayAngle(newAngle);
      commitYear(angleToYear(newAngle));
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [commitYear]);

  // Pointer angle from center
  const getPointerAngle = useCallback((e, center) => {
    const x = (e.clientX ?? e.touches?.[0]?.clientX) - center.x;
    const y = (e.clientY ?? e.touches?.[0]?.clientY) - center.y;
    return Math.atan2(y, x) * (180 / Math.PI);
  }, []);

  const onPointerDown = useCallback((e, knobEl) => {
    e.preventDefault();
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const rect = knobEl.getBoundingClientRect();
    knobCenterRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
    lastPointerPos.current = getPointerAngle(e, knobCenterRef.current);
    velocityRef.current = 0;
    isDraggingRef.current = true;
    setIsDragging(true);
  }, [getPointerAngle]);

  const onPointerMove = useCallback((e) => {
    if (!isDraggingRef.current || !lastPointerPos.current) return;
    e.preventDefault();

    const currentPointerAngle = getPointerAngle(e, knobCenterRef.current);
    let delta = currentPointerAngle - lastPointerPos.current;

    // Wrap delta to avoid jumps at ±180
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;

    lastPointerPos.current = currentPointerAngle;
    velocityRef.current = delta * 0.35; // smooth, heavy dampening

    const newAngle = clampAngle(angleRef.current + velocityRef.current);
    angleRef.current = newAngle;
    setDisplayAngle(newAngle);
    commitYear(angleToYear(newAngle));
  }, [getPointerAngle, commitYear]);

  const onPointerUp = useCallback(() => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    lastPointerPos.current = null;

    if (Math.abs(velocityRef.current) > MIN_VELOCITY_TO_INERTIA) {
      startInertia();
    } else {
      // Immediate snap
      const snapped = yearToAngle(angleToYear(angleRef.current));
      angleRef.current = snapped;
      setDisplayAngle(snapped);
      commitYear(angleToYear(snapped));
    }
  }, [startInertia, commitYear]);

  // Cleanup RAF on unmount
  useEffect(() => {
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  const handleSetYear = useCallback((y) => {
    const clampedY = Math.max(MIN_YEAR, Math.min(MAX_YEAR, y));
    angleRef.current = yearToAngle(clampedY);
    setDisplayAngle(yearToAngle(clampedY));
    commitYear(clampedY);
  }, [commitYear]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't interfere if user is typing in the search bar
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') return;
      
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        handleSetYear(lastYearRef.current + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        handleSetYear(lastYearRef.current - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSetYear]);

  return {
    year,
    displayAngle,
    isDragging,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    setYear: handleSetYear,
  };
}
