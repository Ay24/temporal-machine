import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as htmlToImage from 'html-to-image';
import { culturalDatabase } from '../../data/videoDatabase';
import { getAlternates, selectVideo } from '../../engine/culturalEngine';
import ManagedYouTubePlayer from '../../components/ManagedYouTubePlayer/ManagedYouTubePlayer';

function PixelArtGenerator({ year, answers, accent }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = 120; // 12x12 grid of 10px pixels
    canvas.width = size;
    canvas.height = size;
    ctx.clearRect(0, 0, size, size);

    // Map answers to a color palette
    const paletteMap = {
      pop: ['#ff007f', '#ffea00', '#00f0ff', '#ffffff'],
      rock: ['#e50000', '#000000', '#555555', '#ffaa00'],
      hiphop: ['#000000', '#ffcc00', '#ffffff', '#cc0000'],
      electronic: ['#00ff00', '#0000ff', '#ff00ff', '#ffffff']
    };
    const colors = paletteMap[answers.genre || 'pop'];
    
    // Density/Chaos based on energy
    const chaosMap = { high: 0.7, low: 0.2, raw: 0.85, dark: 0.35 };
    const chaos = chaosMap[answers.energy || 'high'];

    for (let y = 0; y < 12; y++) {
      for (let x = 0; x < 12; x++) {
        // pseudo-random deterministic art
        const seed = Math.sin(x * 12.9898 + y * 78.233 + year) * 43758.5453;
        const rand = seed - Math.floor(seed);
        
        if (rand < chaos) {
          ctx.fillStyle = colors[Math.floor(rand * colors.length)];
          ctx.fillRect(x * 10, y * 10, 10, 10);
        } else {
          ctx.fillStyle = answers.energy === 'dark' ? '#1a1a1a' : (answers.vibe === 'retro' ? '#222' : '#111');
          ctx.fillRect(x * 10, y * 10, 10, 10);
        }
      }
    }
  }, [year, answers]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 20 }}>
      <div style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 8 }}>
        12-Bit Soul Pattern
      </div>
      <canvas ref={canvasRef} style={{ width: 120, height: 120, imageRendering: 'pixelated', borderRadius: 8, border: `2px solid ${accent}44`, boxShadow: `0 0 20px ${accent}22` }} />
    </div>
  );
}

const QUESTIONS = [
  {
    id: 'energy',
    q: 'Pick your energy:',
    options: [
      { label: '🔥 Loud & Electric',   value: 'high'   },
      { label: '🌊 Chill & Flowing',    value: 'low'    },
      { label: '⚡ Chaotic & Raw',      value: 'raw'    },
      { label: '🌙 Dark & Introspective', value: 'dark'  },
    ],
  },
  {
    id: 'scene',
    q: 'Your ideal music scene:',
    options: [
      { label: '🏟️ Stadium Concert',    value: 'stadium'  },
      { label: '🕺 Underground Club',   value: 'club'     },
      { label: '🌲 Festival Field',     value: 'festival' },
      { label: '🛋️ Bedroom Headphones', value: 'bedroom'  },
    ],
  },
  {
    id: 'vibe',
    q: 'Which decade feels like home?',
    options: [
      { label: '🎸 60s–70s — Raw & Rebellious', value: 'vintage'  },
      { label: '🕹️ 80s–90s — Neon & Nostalgic', value: 'retro'   },
      { label: '💿 00s — Digital & Bold',         value: 'digital'  },
      { label: '📱 10s–20s — Streaming Era',      value: 'modern'  },
    ],
  },
  {
    id: 'genre',
    q: 'Your genre soul:',
    options: [
      { label: '🎵 Pop — Universal',     value: 'pop'        },
      { label: '🎸 Rock — Authentic',    value: 'rock'       },
      { label: '🎤 Hip-Hop — Fearless',  value: 'hiphop'     },
      { label: '🎛️ Electronic — Future', value: 'electronic' },
    ],
  },
];

// Maps answers → iconic year + song
const ERA_MAP = [
  { test: a => a.vibe === 'vintage' && a.energy === 'raw',     year: 1969, title: 'Woodstock Generation', desc: 'You were born for the revolution.' },
  { test: a => a.vibe === 'vintage' && a.energy === 'high',    year: 1971, title: 'Classic Rock Era', desc: 'You live for riffs and anthems.' },
  { test: a => a.vibe === 'vintage',                            year: 1975, title: 'Golden Age of Rock', desc: 'Bohemian Rhapsody is your anthem.' },
  { test: a => a.vibe === 'retro' && a.scene === 'club',       year: 1983, title: 'Synth-Pop Era', desc: 'The dancefloor is your universe.' },
  { test: a => a.vibe === 'retro' && a.energy === 'high',      year: 1987, title: 'Hair Metal Era', desc: 'Big hair, bigger sound.' },
  { test: a => a.vibe === 'retro' && a.energy === 'raw',       year: 1991, title: 'Grunge Generation', desc: 'Nirvana changed everything for you.' },
  { test: a => a.vibe === 'retro' && a.genre === 'hiphop',     year: 1995, title: 'Golden Age Hip-Hop', desc: 'Tupac, Nas, Biggie — your era.' },
  { test: a => a.vibe === 'retro',                              year: 1997, title: 'Britpop & Indie 90s', desc: 'Wonderwall is eternally yours.' },
  { test: a => a.vibe === 'digital' && a.genre === 'hiphop',   year: 2003, title: 'Crunk & Bling Era', desc: '50 Cent, Usher — peak confidence.' },
  { test: a => a.vibe === 'digital' && a.energy === 'high',    year: 2004, title: 'Rock Revival 00s', desc: 'Seven Nation Army never gets old.' },
  { test: a => a.vibe === 'digital' && a.scene === 'club',     year: 2006, title: 'MySpace Emo Era', desc: 'Welcome to the Black Parade.' },
  { test: a => a.vibe === 'digital',                            year: 2008, title: 'Pop 2.0 Era', desc: 'You were made for the digital age.' },
  { test: a => a.vibe === 'modern' && a.genre === 'electronic',year: 2012, title: 'EDM Festival Era', desc: 'Avicii\'s Levels still hits different.' },
  { test: a => a.vibe === 'modern' && a.energy === 'dark',     year: 2016, title: 'Dark Pop Era', desc: 'Formation. Reputation. Power.' },
  { test: a => a.vibe === 'modern' && a.scene === 'bedroom',   year: 2019, title: 'Bedroom Pop Era', desc: 'Billie Eilish was made for you.' },
  { test: a => a.vibe === 'modern',                             year: 2022, title: 'Streaming Age Soul', desc: 'As It Was is your soundtrack.' },
];

function computeEra(answers) {
  for (const rule of ERA_MAP) {
    if (rule.test(answers)) return rule;
  }
  return ERA_MAP[ERA_MAP.length - 1];
}


export default function YearPersonality({ accent }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const cardRef = useRef(null);

  const shareSnapshot = async () => {
    if (!cardRef.current) return;
    try {
      // Temporarily hide buttons for the snapshot
      const btns = cardRef.current.querySelectorAll('.action-buttons');
      btns.forEach(b => b.style.display = 'none');
      
      const dataUrl = await htmlToImage.toPng(cardRef.current, { backgroundColor: '#0f0f0f', pixelRatio: 2 });
      
      btns.forEach(b => b.style.display = 'flex');

      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], `my-music-era-${result.year}.png`, { type: 'image/png' });
      
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'My Music Era',
          text: `I'm a ${result.year} soul! 🎵 Find your music era at Temporal Music Machine`,
        });
      } else {
        const link = document.createElement('a');
        link.download = `my-music-era-${result.year}.png`;
        link.href = dataUrl;
        link.click();
      }
    } catch (e) {
      console.error('Failed to generate snapshot:', e);
      // Fallback to clipboard
      const text = `I'm a ${result.year} soul — ${result.title}! 🎵 Find your music era at Temporal Music Machine`;
      navigator.clipboard?.writeText(text).then(() => alert('Copied to clipboard!'));
    }
  };

  const handleAnswer = (id, value) => {
    const newAnswers = { ...answers, [id]: value };
    setAnswers(newAnswers);
    if (step < QUESTIONS.length - 1) {
      setStep(s => s + 1);
    } else {
      setResult(computeEra(newAnswers));
    }
  };

  const reset = () => { setStep(0); setAnswers({}); setResult(null); };
  const q = QUESTIONS[step];

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: 640, margin: '0 auto' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>✨ Year Personality</h2>
      <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 32, lineHeight: 1.7 }}>
        4 questions. Your music era revealed.
      </p>

      <AnimatePresence mode="wait">
        {result ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            <div ref={cardRef} style={{ textAlign: 'center', padding: '2rem', background: 'rgba(255,255,255,0.04)', borderRadius: 20, border: `1px solid ${accent}44` }}>
              <div style={{ fontSize: '4rem', fontWeight: 900, color: accent, marginBottom: 8, letterSpacing: '-0.02em' }}>
                {result.year}
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 8 }}>{result.title}</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.95rem', marginBottom: 28, lineHeight: 1.6 }}>{result.desc}</div>

              {/* 12-Bit Graphic Generation */}
              <PixelArtGenerator year={result.year} answers={answers} accent={accent} />

              {/* Video embed for result year */}
              <ResultVideo year={result.year} genre={answers.genre} accent={accent} />

              <div className="action-buttons" style={{ display: 'flex', gap: 10, marginTop: 24 }}>
                <button
                  id="share-personality"
                  onClick={shareSnapshot}
                  style={{ flex: 1, padding: '12px', borderRadius: 12, border: `1px solid ${accent}`, background: accent + '22', color: accent, cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' }}>
                  📸 Share Snapshot
                </button>
                <button
                  id="retry-personality"
                  onClick={reset}
                  style={{ flex: 1, padding: '12px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.12)', background: 'transparent', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: '0.85rem' }}>
                  ↺ Retake
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
            {/* Progress dots */}
            <div style={{ display: 'flex', gap: 6, marginBottom: 28 }}>
              {QUESTIONS.map((_, i) => (
                <div key={i} style={{ width: i === step ? 24 : 8, height: 8, borderRadius: 4,
                  background: i <= step ? accent : 'rgba(255,255,255,0.12)',
                  transition: 'all 0.3s ease' }} />
              ))}
            </div>

            <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 8 }}>
              Question {step + 1} of {QUESTIONS.length}
            </div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 24 }}>{q.q}</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {q.options.map(opt => (
                <motion.button
                  key={opt.value}
                  id={`q${step}-${opt.value}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAnswer(q.id, opt.value)}
                  style={{
                    padding: '16px 20px', borderRadius: 14,
                    border: '1px solid rgba(255,255,255,0.1)',
                    background: 'rgba(255,255,255,0.04)',
                    color: '#fff', textAlign: 'left',
                    fontSize: '0.95rem', cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = accent; e.currentTarget.style.background = accent + '15'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
                >
                  {opt.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ResultVideo({ year, genre, accent }) {
  const [vid, setVid] = useState(null);
  const failedIdsRef = useRef(new Set());

  useEffect(() => {
    failedIdsRef.current = new Set();
    const entry = culturalDatabase[String(year)];
    if (!entry) return;
    const g = genre && entry[genre] ? genre : Object.keys(entry)[0];
    setVid(entry[g]?.primary);
  }, [year, genre]);

  const handleError = () => {
    if (!vid) return;
    failedIdsRef.current.add(vid.videoId);
    const g = genre || 'pop';
    const alts = getAlternates(culturalDatabase, year, g);
    const nextAlt = alts.find(a => !failedIdsRef.current.has(a.videoId));
    if (nextAlt) {
      setVid(nextAlt);
    } else {
      for (let d = 1; d <= 5; d++) {
        for (const y of [year - d, year + d]) {
          const v = selectVideo(culturalDatabase, y, g, 'mainstream');
          if (v?.videoId && !failedIdsRef.current.has(v.videoId)) {
            setVid(v);
            return;
          }
        }
      }
    }
  };

  if (!vid) return null;
  return (
    <div>
      <div style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 8 }}>
        Defining song of {year}
      </div>
      <div style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 2 }}>{vid.title}</div>
      <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.45)', marginBottom: 14 }}>{vid.artist}</div>
      <div style={{ position: 'relative', paddingTop: '56.25%', borderRadius: 14, overflow: 'hidden', background: '#000' }}>
        <div style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <ManagedYouTubePlayer videoId={vid.videoId} onError={handleError} controls={1} />
        </div>
      </div>
    </div>
  );
}
