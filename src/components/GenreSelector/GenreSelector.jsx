import React from 'react';
import { GENRES } from '../../data/videoDatabase';

/**
 * Genre selector — style adapts per era.
 * analog: simple bracketed list
 * psychedelic: neon pills
 * crt: > prefixed terminal style
 * skeuomorphic: 3D buttons
 * flat: flat tabs
 * minimalist/glass: pill tabs
 */
export default function GenreSelector({ genre, onGenreChange, era }) {
  const eraId = era?.id || 'glass';

  const renderGenre = (g) => {
    const isActive = genre === g.id;

    if (eraId === 'analog') {
      return (
        <button
          key={g.id}
          id={`genre-${g.id}`}
          onClick={() => onGenreChange(g.id)}
          style={{
            display: 'block',
            fontFamily: era.font,
            color: isActive ? era.accent : era.text,
            fontSize: '0.75rem',
            padding: '2px 8px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            letterSpacing: '0.1em',
            opacity: isActive ? 1 : 0.55,
            textTransform: 'uppercase',
          }}
        >
          {isActive ? `[ ${g.label} ]` : `  ${g.label}`}
        </button>
      );
    }

    if (eraId === 'crt') {
      return (
        <button
          key={g.id}
          id={`genre-${g.id}`}
          onClick={() => onGenreChange(g.id)}
          style={{
            display: 'block',
            fontFamily: era.font,
            color: isActive ? era.accent : era.text,
            fontSize: '1.1rem',
            padding: '0px 4px',
            background: isActive ? 'rgba(0,255,65,0.1)' : 'none',
            border: 'none',
            cursor: 'pointer',
            opacity: isActive ? 1 : 0.55,
            letterSpacing: '0.05em',
          }}
        >
          {isActive ? `> ${g.label}_` : `  ${g.label}`}
        </button>
      );
    }

    if (eraId === 'skeuomorphic') {
      return (
        <button
          key={g.id}
          id={`genre-${g.id}`}
          onClick={() => onGenreChange(g.id)}
          className={isActive ? 'skeu-button' : ''}
          style={{
            display: 'block',
            width: '100%',
            fontFamily: era.font,
            color: isActive ? '#111' : era.text,
            fontSize: '0.7rem',
            padding: '4px 10px',
            marginBottom: '3px',
            background: isActive
              ? 'linear-gradient(180deg,#f0f0f0 0%,#c0c0c0 100%)'
              : 'linear-gradient(180deg,rgba(40,40,60,0.9) 0%,rgba(20,20,40,0.9) 100%)',
            border: isActive ? '2px solid #888' : '1px solid rgba(120,120,160,0.4)',
            borderRadius: '6px',
            cursor: 'pointer',
            boxShadow: isActive
              ? 'inset 0 1px 0 rgba(255,255,255,0.7),0 4px 8px rgba(0,0,0,0.6)'
              : '0 2px 4px rgba(0,0,0,0.4)',
            textAlign: 'left',
          }}
        >
          {g.icon} {g.label}
        </button>
      );
    }

    // Default: pill style (flat/minimalist/glass/psychedelic)
    return (
      <button
        key={g.id}
        id={`genre-${g.id}`}
        onClick={() => onGenreChange(g.id)}
        className={`genre-pill ${isActive ? 'active' : ''}`}
        style={{
          fontFamily: era.font,
          fontSize: eraId === 'psychedelic' ? '0.75rem' : '0.72rem',
          padding: '5px 12px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '5px',
          letterSpacing: eraId === 'psychedelic' ? '0.12em' : '0.04em',
          textTransform: eraId === 'psychedelic' ? 'uppercase' : 'none',
        }}
      >
        <span>{g.icon}</span>
        <span>{g.label}</span>
      </button>
    );
  };

  const isVertical = ['analog', 'crt', 'skeuomorphic'].includes(eraId);

  return (
    <div
      id="genre-selector"
      style={{
        display: isVertical ? 'flex' : 'flex',
        flexDirection: isVertical ? 'column' : 'row',
        flexWrap: isVertical ? 'nowrap' : 'wrap',
        gap: isVertical ? '2px' : '6px',
        alignItems: isVertical ? 'flex-start' : 'center',
        justifyContent: isVertical ? 'flex-start' : 'center',
      }}
    >
      {GENRES.map(renderGenre)}
    </div>
  );
}
