import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

import { useKnob } from './hooks/useKnob';
import { useYouTubePlayer } from './hooks/useYouTubePlayer';
import { useEraTheme } from './hooks/useEraTheme';
import { soundEngine } from './utils/soundEngine';
import { GENRES } from './data/videoDatabase';
import { culturalDatabase } from './data/videoDatabase';
import { selectVideo, getAlternates, getAvailableCategories } from './engine/culturalEngine';

import VideoLayer from './components/VideoLayer/VideoLayer';
import Knob from './components/Knob/Knob';
import YearDisplay from './components/YearDisplay/YearDisplay';
import GenreSelector from './components/GenreSelector/GenreSelector';
import TransitionController from './components/Transitions/TransitionController';
import VideoSelector from './components/VideoSelector/VideoSelector';

const INITIAL_YEAR = 1975;
const INITIAL_GENRE = 'pop';

export default function App() {
  const [genre, setGenre] = useState(INITIAL_GENRE);
  const [category, setCategory] = useState('mainstream');
  const [isMuted, setIsMuted] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [alternates, setAlternates] = useState([]);
  const [availableCategories, setAvailableCategories] = useState(['mainstream']);
  const [showSelector, setShowSelector] = useState(false);

  const directionRef = useRef(0);
  const prevYearRef = useRef(INITIAL_YEAR);
  const failedIdsRef = useRef(new Set());

  // ── Knob ──────────────────────────────────────────────────
  const { year, displayAngle, isDragging, onPointerDown, onPointerMove, onPointerUp } = useKnob({
    initialYear: INITIAL_YEAR,
    onYearChange: (newYear) => {
      directionRef.current = newYear > prevYearRef.current ? 1 : -1;
      prevYearRef.current = newYear;
    },
    onTick: () => soundEngine.playTick(era),
  });

  // ── Era Theme ──────────────────────────────────────────────
  const era = useEraTheme(year);

  // ── YouTube Player ─────────────────────────────────────────
  const { loadVideo, unmute } = useYouTubePlayer({
    onVideoError: () => {
      if (!currentVideo) return;
      failedIdsRef.current.add(currentVideo.videoId);

      // Try next alternate, then adjacent years
      const alts = getAlternates(culturalDatabase, year, genre);
      const nextAlt = alts.find(a => !failedIdsRef.current.has(a.videoId));
      
      if (nextAlt) {
        setCurrentVideo({ ...nextAlt, year });
        loadVideo(nextAlt.videoId);
      } else {
        // Try adjacent year same genre
        for (let d = 1; d <= 5; d++) {
          for (const y of [year - d, year + d]) {
            const v = selectVideo(culturalDatabase, y, genre, 'mainstream');
            if (v?.videoId && !failedIdsRef.current.has(v.videoId)) {
              setCurrentVideo({ ...v, year }); // Keep the requested year on UI, but play the fallback
              loadVideo(v.videoId);
              return;
            }
          }
        }
      }
    }
  });

  // ── Cultural Engine: resolve video on year/genre/category change ──
  useEffect(() => {
    failedIdsRef.current = new Set(); // reset fallback chain
    const vid = selectVideo(culturalDatabase, year, genre, category);
    const alts = getAlternates(culturalDatabase, year, genre);
    const cats = getAvailableCategories(culturalDatabase, year, genre);

    setCurrentVideo(vid ? { ...vid, year } : null);
    setAlternates(alts);
    setAvailableCategories(cats);

    if (vid?.videoId) loadVideo(vid.videoId);
  }, [year, genre, category]); // eslint-disable-line

  // ── Manual alternate selection ─────────────────────────────
  const handleAlternateSelect = useCallback((alt) => {
    setCurrentVideo({ ...alt, year });
    if (alt.videoId) loadVideo(alt.videoId);
    soundEngine.playTick(era);
  }, [year, era]); // eslint-disable-line

  // ── Interaction ────────────────────────────────────────────
  const handleUnmute = useCallback(() => {
    soundEngine.resume(); unmute(); setIsMuted(false); setHasInteracted(true);
  }, [unmute]);

  const handleFirstInteract = useCallback(() => {
    if (!hasInteracted) { soundEngine.resume(); setHasInteracted(true); }
  }, [hasInteracted]);

  const handleGenreChange = useCallback((g) => {
    setGenre(g); setCategory('mainstream');
    soundEngine.resume(); soundEngine.playTick(era);
  }, [era]);

  const handleCategoryChange = useCallback((cat) => {
    setCategory(cat); soundEngine.playTick(era);
  }, [era]);

  // Era effect flags
  const showGrain = era?.effects?.grain;
  const showScanlines = era?.effects?.scanlines;
  const showCRT = era?.effects?.crt;
  const showSepia = era?.effects?.sepia;
  const showNeon = era?.effects?.neon;

  const eraInfoMap = {
    analog: 'ANALOG ERA', psychedelic: 'DISCO / PSYCH', crt: 'DIGITAL AGE',
    skeuomorphic: 'MILLENNIUM', flat: 'FLAT DESIGN', minimalist: 'MINIMAL ERA', glass: 'GLASS AGE',
  };

  return (
    <div
      className="relative w-full h-screen overflow-hidden"
      style={{ background: era?.bg || '#000', fontFamily: era?.font }}
      onPointerDown={handleFirstInteract}
    >
      {/* Ambient overlays */}
      <div className={`film-grain-overlay ${showGrain ? 'active' : ''}`} aria-hidden />
      <div className={`sepia-overlay ${showSepia ? 'active' : ''}`} aria-hidden />
      <div className={`crt-scanlines ${showScanlines ? 'active' : ''}`} aria-hidden />
      <div className={`crt-scan-sweep ${showCRT ? 'active' : ''}`} aria-hidden />
      <div className={`crt-vignette ${showCRT ? 'active' : ''}`} aria-hidden />

      <VideoLayer />

      {/* ── Unmute Button ── guaranteed top z-index, never blocked ── */}
      {isMuted && (
        <button
          id="unmute-btn"
          onClick={handleUnmute}
          style={{
            position: 'fixed',
            top: '1.2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 200,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 20px',
            borderRadius: 32,
            background: 'rgba(0,0,0,0.72)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#fff',
            fontFamily: 'var(--era-font, monospace)',
            fontSize: '0.75rem',
            letterSpacing: '0.08em',
            backdropFilter: 'blur(12px)',
            cursor: 'pointer',
            pointerEvents: 'all',
            transition: 'border-color 0.2s ease, background 0.2s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.72)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
        >
          <span style={{ fontSize: '1rem' }}>🔇</span>
          <span>Click to enable sound</span>
        </button>
      )}

      <TransitionController year={year} direction={directionRef.current} era={era}>
        <div className="relative z-10 flex flex-col items-center justify-between h-full w-full" style={{ padding: '1.5rem' }}>

          {/* TOP BAR */}
          <div className="w-full flex items-start justify-between gap-3">
            {/* Title */}
            <motion.div key={era?.id + '-title'} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="glass-panel px-4 py-2" style={{ flexShrink: 0 }}>
              <div style={{ fontFamily: era?.font, fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: era?.accent, opacity: 0.8 }}>
                {era?.id === 'crt' ? '> TEMPORAL.EXE' : 'TEMPORAL MUSIC MACHINE'}
              </div>
              <div style={{ fontFamily: era?.font, fontSize: '0.55rem', color: era?.text, opacity: 0.5, marginTop: 2, letterSpacing: '0.1em' }}>
                {eraInfoMap[era?.id] || ''}
              </div>
            </motion.div>

            {/* Genre selector */}
            <motion.div key={era?.id + '-genre'} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="glass-panel px-3 py-3" style={{ maxWidth: 160 }}>
              <GenreSelector genre={genre} onGenreChange={handleGenreChange} era={era} />
            </motion.div>
          </div>

          {/* CENTER: Year + Now Playing info */}
          <div className="flex flex-col items-center gap-3 w-full">
            <AnimatePresence mode="wait">
              <motion.div key={era?.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.4 }}>
                <YearDisplay year={year} era={era} />
              </motion.div>
            </AnimatePresence>

            <motion.div key={era?.id + '-label'} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 0.6, y: 0 }}
              style={{ fontFamily: era?.font, fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: era?.accent }}>
              {era?.name} · {genre.toUpperCase()}
            </motion.div>

            {/* Now Playing pill — click to expand selector */}
            {currentVideo && (
              <motion.button
                id="now-playing-pill"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                onClick={() => setShowSelector(v => !v)}
                className="glass-panel flex items-center gap-2"
                style={{ padding: '6px 14px', cursor: 'pointer', border: 'none', background: 'rgba(var(--era-accent-rgb),0.1)', borderRadius: 'var(--era-border-radius)' }}
              >
                <span style={{ fontSize: '0.6rem', color: 'var(--era-accent)', fontFamily: 'var(--era-font)', letterSpacing: '0.05em' }}>
                  ♪ {currentVideo.artist} — {currentVideo.title}
                  {currentVideo.score && <span style={{ opacity: 0.6 }}> · ★{(currentVideo.score * 100).toFixed(0)}</span>}
                </span>
                <span style={{ fontSize: '0.5rem', opacity: 0.5, color: 'var(--era-text)' }}>{showSelector ? '▲' : '▼'}</span>
              </motion.button>
            )}

            {/* Expandable VideoSelector panel */}
            <AnimatePresence>
              {showSelector && (
                <motion.div initial={{ opacity: 0, y: -8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.97 }} transition={{ duration: 0.2 }}>
                  <VideoSelector
                    era={era}
                    currentVideo={currentVideo}
                    alternates={alternates}
                    availableCategories={availableCategories}
                    category={category}
                    onCategoryChange={handleCategoryChange}
                    onAlternateSelect={handleAlternateSelect}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* BOTTOM: Knob */}
          <div className="flex flex-col items-center gap-4">
            <div style={{ fontFamily: era?.font, fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: era?.text, opacity: isDragging ? 0 : 0.35, transition: 'opacity 0.3s ease' }}>
              {era?.id === 'crt' ? '[ ROTATE TO SCAN ]' : 'rotate to travel through time'}
            </div>
            <div className="glass-panel p-4" style={{ borderRadius: '50%' }}>
              <Knob year={year} displayAngle={displayAngle} isDragging={isDragging} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} era={era} />
            </div>
            <div style={{ display: 'flex', gap: '12rem', fontFamily: era?.font, fontSize: '0.6rem', color: era?.text, opacity: 0.4, letterSpacing: '0.1em' }}>
              <span>1960</span><span>2026</span>
            </div>
          </div>
        </div>

        {showNeon && (
          <div aria-hidden style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 5, border: `2px solid ${era.accent}`, boxShadow: `inset 0 0 60px rgba(${era.accentRgb},0.15), 0 0 30px rgba(${era.accentRgb},0.3)` }} />
        )}
        {era?.id === 'skeuomorphic' && (
          <div aria-hidden style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 5, background: 'radial-gradient(ellipse at 50% 0%,rgba(80,80,120,0.15) 0%,transparent 60%)' }} />
        )}
      </TransitionController>

      {/* Floating Explore Button */}
      <Link
        to="/explore"
        id="explore-nav-btn"
        style={{
          position: 'fixed', bottom: '1.5rem', right: '1.5rem', zIndex: 50,
          background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.15)', borderRadius: 32,
          padding: '8px 18px', color: 'var(--era-text, #fff)',
          fontFamily: 'var(--era-font, sans-serif)', fontSize: '0.6rem',
          letterSpacing: '0.15em', textTransform: 'uppercase',
          textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8,
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--era-accent, #fff)'; e.currentTarget.style.color = 'var(--era-accent, #fff)'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = 'var(--era-text, #fff)'; }}
      >
        ✦ Explore Features
      </Link>
    </div>
  );
}
