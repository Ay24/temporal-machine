import React, { useRef, useCallback } from 'react';
import { yearToAngle } from '../../hooks/useKnob';

const MIN_YEAR = 1960;
const MAX_YEAR = 2024;
const KNOB_R = 110;       // outer ring radius
const INNER_R = 78;       // inner disc radius
const INDICATOR_R = 62;   // indicator dot radius
const TICK_MAJOR_OUTER = 108;
const TICK_MAJOR_INNER = 94;
const TICK_MINOR_OUTER = 106;
const TICK_MINOR_INNER = 99;
const ARC_SAFE = 269.9;   // slightly less than 270 to avoid SVG arc ambiguity

// Convert polar to cartesian (SVG)
function polar(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

function arcPath(cx, cy, r, startDeg, endDeg) {
  const start = polar(cx, cy, r, startDeg);
  const end = polar(cx, cy, r, endDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

const START_ANGLE = -135; // 7 o'clock
const END_ANGLE = START_ANGLE + ARC_SAFE;

function KnobTicks({ era }) {
  const ticks = [];
  for (let y = MIN_YEAR; y <= MAX_YEAR; y++) {
    const isMajor = (y - MIN_YEAR) % 5 === 0;
    const angle = yearToAngle(y);
    const pt1 = polar(120, 120, isMajor ? TICK_MAJOR_OUTER : TICK_MINOR_OUTER, angle + 90);
    const pt2 = polar(120, 120, isMajor ? TICK_MAJOR_INNER : TICK_MINOR_INNER, angle + 90);
    ticks.push(
      <line
        key={y}
        x1={pt1.x} y1={pt1.y}
        x2={pt2.x} y2={pt2.y}
        stroke={era?.accent || 'rgba(255,255,255,0.4)'}
        strokeWidth={isMajor ? 2 : 1}
        opacity={isMajor ? 0.9 : 0.4}
      />
    );
    if (isMajor) {
      const labelPt = polar(120, 120, 82, angle + 90);
      ticks.push(
        <text
          key={`label-${y}`}
          x={labelPt.x}
          y={labelPt.y}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="7"
          fill={era?.text || '#fff'}
          opacity="0.7"
          fontFamily={era?.font || 'Inter, sans-serif'}
          transform={`rotate(${angle + 90}, ${labelPt.x}, ${labelPt.y})`}
        >
          {y}
        </text>
      );
    }
  }
  return <>{ticks}</>;
}

export default function Knob({ year, displayAngle, isDragging, onPointerDown, onPointerMove, onPointerUp, era }) {
  const knobRef = useRef(null);

  const handlePointerDown = useCallback((e) => {
    knobRef.current?.setPointerCapture(e.pointerId);
    onPointerDown(e, knobRef.current?.closest('[data-knob-root]') || knobRef.current);
  }, [onPointerDown]);

  const progress = (year - MIN_YEAR) / (MAX_YEAR - MIN_YEAR);
  const fillEnd = START_ANGLE + progress * ARC_SAFE;
  const CX = 120, CY = 120;

  // Indicator dot position
  const indicatorPt = polar(CX, CY, INDICATOR_R, displayAngle + 90);

  // Knob material gradients based on era
  const materialId = era?.knobMaterial || 'glass';

  return (
    <div
      data-knob-root="true"
      className="knob-container select-none"
      style={{ width: 240, height: 240 }}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <svg
        ref={knobRef}
        width="240"
        height="240"
        viewBox="0 0 240 240"
        onPointerDown={handlePointerDown}
        style={{ cursor: isDragging ? 'grabbing' : 'grab', touchAction: 'none' }}
      >
        <defs>
          {/* Outer ring gradient */}
          <radialGradient id="ringGrad" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.6)" />
          </radialGradient>
          {/* Disc gradient — changes per era material */}
          {materialId === 'bakelite' && (
            <radialGradient id="discGrad" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#5c3a1e" />
              <stop offset="60%" stopColor="#2a1a0a" />
              <stop offset="100%" stopColor="#1a0d04" />
            </radialGradient>
          )}
          {materialId === 'chrome' && (
            <linearGradient id="discGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#888" />
              <stop offset="30%" stopColor="#eee" />
              <stop offset="60%" stopColor="#555" />
              <stop offset="100%" stopColor="#aaa" />
            </linearGradient>
          )}
          {materialId === 'plastic' && (
            <radialGradient id="discGrad" cx="35%" cy="25%" r="65%">
              <stop offset="0%" stopColor="#004400" />
              <stop offset="100%" stopColor="#001100" />
            </radialGradient>
          )}
          {materialId === 'metal' && (
            <linearGradient id="discGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3a3a4e" />
              <stop offset="50%" stopColor="#1c1c2e" />
              <stop offset="100%" stopColor="#2a2a3e" />
            </linearGradient>
          )}
          {materialId === 'flat' && (
            <linearGradient id="discGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e8ecf0" />
            </linearGradient>
          )}
          {materialId === 'frosted' && (
            <radialGradient id="discGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(124,58,237,0.4)" />
              <stop offset="100%" stopColor="rgba(15,15,30,0.8)" />
            </radialGradient>
          )}
          {(materialId === 'glass' || !['bakelite','chrome','plastic','metal','flat','frosted'].includes(materialId)) && (
            <radialGradient id="discGrad" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
              <stop offset="100%" stopColor="rgba(6,11,20,0.9)" />
            </radialGradient>
          )}

          {/* Glow filter */}
          <filter id="knobGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Inner shadow */}
          <filter id="innerShadow">
            <feOffset dx="0" dy="3" />
            <feGaussianBlur stdDeviation="4" result="offset-blur" />
            <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse" />
            <feFlood floodColor="black" floodOpacity="0.5" result="color" />
            <feComposite operator="in" in="color" in2="inverse" result="shadow" />
            <feComposite operator="over" in="shadow" in2="SourceGraphic" />
          </filter>
        </defs>

        {/* ── Outer track arc (background) ── */}
        <path
          d={arcPath(CX, CY, KNOB_R, START_ANGLE + 90, END_ANGLE + 90)}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* ── Filled progress arc ── */}
        {progress > 0.001 && (
          <path
            d={arcPath(CX, CY, KNOB_R, START_ANGLE + 90, fillEnd + 90)}
            fill="none"
            stroke={era?.accent || '#06b6d4'}
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.85"
            filter="url(#knobGlow)"
          />
        )}

        {/* ── Tick marks ── */}
        <KnobTicks era={era} />

        {/* ── Outer ring ── */}
        <circle
          cx={CX} cy={CY} r={KNOB_R}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="8"
          opacity="0.6"
        />

        {/* ── Main disc (rotates) ── */}
        <g transform={`rotate(${displayAngle + 135}, ${CX}, ${CY})`}>
          {/* Disc body */}
          <circle
            cx={CX} cy={CY} r={INNER_R}
            fill="url(#discGrad)"
            filter="url(#innerShadow)"
          />
          {/* Disc highlight */}
          <ellipse
            cx={CX - 15} cy={CY - 20}
            rx={25} ry={15}
            fill="rgba(255,255,255,0.07)"
            transform={`rotate(-30, ${CX}, ${CY})`}
          />
          {/* Grip lines */}
          {[...Array(12)].map((_, i) => {
            const a = (i * 30 - 90) * Math.PI / 180;
            const x1 = CX + Math.cos(a) * 60;
            const y1 = CY + Math.sin(a) * 60;
            const x2 = CX + Math.cos(a) * 72;
            const y2 = CY + Math.sin(a) * 72;
            return (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                stroke={era?.accent || '#06b6d4'}
                strokeWidth="1.5"
                opacity="0.35"
              />
            );
          })}
          {/* Center cap */}
          <circle
            cx={CX} cy={CY} r={12}
            fill={era?.accent || '#06b6d4'}
            opacity="0.9"
          />
          <circle
            cx={CX} cy={CY} r={7}
            fill="rgba(0,0,0,0.5)"
          />
          {/* Pointer line */}
          <line
            x1={CX} y1={CY - 20}
            x2={CX} y2={CY - INNER_R + 8}
            stroke={era?.accent || '#06b6d4'}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        {/* ── Indicator dot on fixed track ── */}
        <circle
          cx={indicatorPt.x}
          cy={indicatorPt.y}
          r={5}
          fill={era?.accent || '#06b6d4'}
          filter="url(#knobGlow)"
        />
      </svg>
    </div>
  );
}
