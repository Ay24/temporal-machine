import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORY_LABELS = {
  mainstream: { label: 'Mainstream', icon: '🏆' },
  underrated:  { label: 'Underrated', icon: '💎' },
  regional:    { label: 'Regional',   icon: '🌍' },
};

export default function VideoSelector({ era, currentVideo, alternates, availableCategories, category, onCategoryChange, onAlternateSelect }) {
  if (!currentVideo) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel flex flex-col gap-2"
      style={{ padding: '12px 16px', minWidth: 220, maxWidth: 300 }}
    >
      {/* Now Playing */}
      <div>
        <div style={{ fontSize: '0.5rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--era-accent)', opacity: 0.7, fontFamily: 'var(--era-font)', marginBottom: 4 }}>
          NOW PLAYING
        </div>
        <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--era-text)', fontFamily: 'var(--era-font)', lineHeight: 1.3 }}>
          {currentVideo.title}
        </div>
        <div style={{ fontSize: '0.65rem', color: 'var(--era-text)', opacity: 0.6, fontFamily: 'var(--era-font)' }}>
          {currentVideo.artist}
        </div>
        {currentVideo.score && (
          <div style={{ fontSize: '0.55rem', color: 'var(--era-accent)', opacity: 0.8, marginTop: 2, fontFamily: 'var(--era-font)' }}>
            ★ Nostalgia Score: {(currentVideo.score * 100).toFixed(0)}
            {currentVideo.culturalNote && ` · ${currentVideo.culturalNote}`}
          </div>
        )}
      </div>

      {/* Category tabs */}
      {availableCategories.length > 1 && (
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {availableCategories.map(cat => (
            <button
              key={cat}
              id={`cat-${cat}`}
              onClick={() => onCategoryChange(cat)}
              style={{
                fontFamily: 'var(--era-font)',
                fontSize: '0.55rem',
                padding: '3px 8px',
                borderRadius: 'var(--era-border-radius)',
                border: '1px solid var(--era-border)',
                background: category === cat ? 'rgba(var(--era-accent-rgb),0.2)' : 'transparent',
                color: category === cat ? 'var(--era-accent)' : 'var(--era-text)',
                cursor: 'pointer',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                opacity: category === cat ? 1 : 0.6,
                transition: 'all 0.2s ease',
              }}
            >
              {CATEGORY_LABELS[cat]?.icon} {CATEGORY_LABELS[cat]?.label}
            </button>
          ))}
        </div>
      )}

      {/* Alternates */}
      {alternates?.length > 0 && (
        <div>
          <div style={{ fontSize: '0.5rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--era-text)', opacity: 0.4, fontFamily: 'var(--era-font)', marginBottom: 4 }}>
            Also from {currentVideo.year}
          </div>
          {alternates.map((alt, i) => (
            <button
              key={i}
              id={`alt-${i}`}
              onClick={() => onAlternateSelect(alt)}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                fontFamily: 'var(--era-font)',
                fontSize: '0.65rem',
                padding: '4px 6px',
                marginBottom: 2,
                borderRadius: 4,
                border: '1px solid transparent',
                background: 'rgba(var(--era-accent-rgb),0.05)',
                color: 'var(--era-text)',
                opacity: 0.7,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.opacity = 1; e.currentTarget.style.borderColor = 'var(--era-accent)'; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = 0.7; e.currentTarget.style.borderColor = 'transparent'; }}
            >
              ↳ {alt.artist} — {alt.title}
            </button>
          ))}
        </div>
      )}
    </motion.div>
  );
}
