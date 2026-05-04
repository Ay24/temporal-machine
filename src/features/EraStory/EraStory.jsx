import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { culturalDatabase } from '../../data/videoDatabase';
import { getAlternates } from '../../engine/culturalEngine';
import ManagedYouTubePlayer from '../../components/ManagedYouTubePlayer/ManagedYouTubePlayer';

const GENRE_OPTIONS = ['pop','rock','hiphop','rb','electronic','indie'];
const GENRE_LABELS = { pop:'Pop', rock:'Rock', hiphop:'Hip-Hop', rb:'R&B', electronic:'Electronic', indie:'Indie' };

function getJourneyYears(birthYear) {
  const years = [];
  const milestones = [
    { offset: 5,  label: 'Early Childhood' },
    { offset: 10, label: 'Grade School' },
    { offset: 13, label: 'Teen Years' },
    { offset: 16, label: 'High School' },
    { offset: 18, label: 'Coming of Age' },
    { offset: 21, label: 'Early Adulthood' },
    { offset: 25, label: 'Mid-Twenties' },
  ];
  for (const m of milestones) {
    const y = birthYear + m.offset;
    if (y >= 1960 && y <= 2026) years.push({ year: y, label: m.label });
  }
  return years;
}

function getVideo(year, genre) {
  const entry = culturalDatabase[String(year)]?.[genre];
  if (entry?.primary?.videoId) return entry.primary;
  for (let d = 1; d <= 4; d++) {
    for (const y of [year - d, year + d]) {
      const adj = culturalDatabase[String(y)]?.[genre];
      if (adj?.primary?.videoId) return adj.primary;
    }
  }
  return null;
}

export default function EraStory({ accent }) {
  const [step, setStep] = useState('input'); // input | playing
  const [birthYear, setBirthYear] = useState('');
  const [genre, setGenre] = useState('pop');
  const [journey, setJourney] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef(null);

  const handleStart = () => {
    const y = parseInt(birthYear);
    if (isNaN(y) || y < 1940 || y > 2010) return;
    const stops = getJourneyYears(y).map(m => ({ ...m, video: getVideo(m.year, genre) })).filter(m => m.video);
    if (stops.length === 0) return;
    setJourney(stops);
    setCurrentIdx(0);
    setPlaying(true);
    setStep('playing');
  };

  const handleVideoError = () => {
    const currentStop = journey[currentIdx];
    if (!currentStop) return;
    
    // Find an alternate for the current year and genre
    const alts = getAlternates(culturalDatabase, currentStop.year, genre);
    const nextAlt = alts.find(a => a.videoId !== currentStop.video.videoId);
    
    if (nextAlt) {
      setJourney(prev => {
        const next = [...prev];
        next[currentIdx] = { ...currentStop, video: nextAlt };
        return next;
      });
    } else {
      // If absolutely no alternates, skip to next milestone to keep it flowing
      if (currentIdx < journey.length - 1) {
        setCurrentIdx(i => i + 1);
      } else {
        setPlaying(false);
      }
    }
  };

  useEffect(() => {
    if (!playing || journey.length === 0) return;
    timerRef.current = setTimeout(() => {
      if (currentIdx < journey.length - 1) setCurrentIdx(i => i + 1);
      else setPlaying(false);
    }, 8000);
    return () => clearTimeout(timerRef.current);
  }, [playing, currentIdx, journey.length]);

  const current = journey[currentIdx];

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: 700, margin: '0 auto' }}>
      <AnimatePresence mode="wait">
        {step === 'input' ? (
          <motion.div key="input" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>🎞️ My Era Story</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 32, lineHeight: 1.7 }}>
              Enter your birth year and we'll auto-play the most iconic song from each milestone of your life.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
              <label style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>Your Birth Year</label>
              <input
                id="birth-year-input"
                type="number"
                min={1940} max={2010}
                value={birthYear}
                onChange={e => setBirthYear(e.target.value)}
                placeholder="e.g. 1990"
                style={{
                  background: 'rgba(255,255,255,0.06)', border: `1px solid ${accent}55`,
                  borderRadius: 12, padding: '14px 18px', color: '#fff',
                  fontSize: '1.5rem', fontWeight: 700, width: '100%',
                  outline: 'none', fontFamily: 'inherit',
                }}
              />
            </div>
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: 10 }}>Genre</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {GENRE_OPTIONS.map(g => (
                  <button key={g} id={`era-genre-${g}`} onClick={() => setGenre(g)} style={{
                    padding: '6px 16px', borderRadius: 20,
                    border: `1px solid ${genre === g ? accent : 'rgba(255,255,255,0.12)'}`,
                    background: genre === g ? accent + '22' : 'transparent',
                    color: genre === g ? accent : 'rgba(255,255,255,0.6)',
                    fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s',
                  }}>{GENRE_LABELS[g]}</button>
                ))}
              </div>
            </div>
            <button
              id="start-era-story"
              onClick={handleStart}
              disabled={!birthYear}
              style={{
                width: '100%', padding: '16px', borderRadius: 14,
                background: birthYear ? `linear-gradient(135deg,${accent},${accent}88)` : 'rgba(255,255,255,0.06)',
                border: 'none', color: '#fff', fontSize: '1rem', fontWeight: 700,
                cursor: birthYear ? 'pointer' : 'not-allowed', transition: 'all 0.3s',
                letterSpacing: '0.05em',
              }}
            >
              ▶ Start My Journey
            </button>
          </motion.div>
        ) : (
          <motion.div key="playing" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {/* Progress bar */}
            <div style={{ display: 'flex', gap: 4, marginBottom: 24 }}>
              {journey.map((_, i) => (
                <div key={i} style={{ flex: 1, height: 3, borderRadius: 2,
                  background: i <= currentIdx ? accent : 'rgba(255,255,255,0.12)',
                  transition: 'background 0.4s ease', cursor: 'pointer' }}
                  onClick={() => { setCurrentIdx(i); setPlaying(true); }}
                />
              ))}
            </div>

            {current && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIdx}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Milestone label */}
                  <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: accent, marginBottom: 6 }}>
                    {current.label} · Age {current.year - parseInt(birthYear)}
                  </div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: 4 }}>{current.year}</div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 2 }}>{current.video?.title}</div>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: 20 }}>{current.video?.artist}</div>

                  {/* YouTube embed */}
                  <div style={{ position: 'relative', paddingTop: '56.25%', borderRadius: 16, overflow: 'hidden', background: '#000', marginBottom: 24 }}>
                    <div style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                      <ManagedYouTubePlayer
                        videoId={current.video?.videoId}
                        controls={1}
                        onError={handleVideoError}
                      />
                    </div>
                  </div>

                  {/* Nostalgia score */}
                  {current.video?.score && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                      <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Nostalgia Score</div>
                      <div style={{ flex: 1, height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2, overflow: 'hidden' }}>
                        <div style={{ width: `${current.video.score * 100}%`, height: '100%', background: accent, borderRadius: 2 }} />
                      </div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: accent }}>{(current.video.score * 100).toFixed(0)}</div>
                    </div>
                  )}
                  {current.video?.culturalNote && (
                    <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}>
                      ✦ {current.video.culturalNote}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            )}

            {/* Controls */}
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <button onClick={() => { if (currentIdx > 0) setCurrentIdx(i => i - 1); }} disabled={currentIdx === 0}
                style={{ flex: 1, padding: '10px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.12)', background: 'transparent', color: '#fff', cursor: currentIdx === 0 ? 'not-allowed' : 'pointer', opacity: currentIdx === 0 ? 0.3 : 1 }}>
                ← Prev
              </button>
              <button onClick={() => setPlaying(p => !p)}
                style={{ flex: 1, padding: '10px', borderRadius: 10, border: `1px solid ${accent}`, background: accent + '22', color: accent, cursor: 'pointer', fontWeight: 600 }}>
                {playing ? '⏸ Pause' : '▶ Play'}
              </button>
              <button onClick={() => { if (currentIdx < journey.length - 1) setCurrentIdx(i => i + 1); }} disabled={currentIdx === journey.length - 1}
                style={{ flex: 1, padding: '10px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.12)', background: 'transparent', color: '#fff', cursor: currentIdx === journey.length - 1 ? 'not-allowed' : 'pointer', opacity: currentIdx === journey.length - 1 ? 0.3 : 1 }}>
                Next →
              </button>
            </div>

            <button onClick={() => { setStep('input'); setPlaying(false); }} style={{
              marginTop: 12, width: '100%', padding: '10px', borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.08)', background: 'transparent',
              color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: '0.75rem',
            }}>← Change Birth Year</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
