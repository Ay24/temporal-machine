import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as htmlToImage from 'html-to-image';
import { culturalDatabase } from '../../data/videoDatabase';
import { getAlternates } from '../../engine/culturalEngine';
import ManagedYouTubePlayer from '../../components/ManagedYouTubePlayer/ManagedYouTubePlayer';

const YEARS = Object.keys(culturalDatabase).map(Number).sort((a, b) => a - b);
const GENRES_POOL = ['pop', 'rock', 'hiphop', 'rb', 'electronic', 'indie'];

function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function buildRound() {
  const year = pickRandom(YEARS);
  const yearData = culturalDatabase[String(year)];
  if (!yearData) return buildRound();
  const genre = pickRandom(GENRES_POOL.filter(g => yearData[g]?.primary?.videoId));
  if (!genre) return buildRound();
  const video = yearData[genre].primary;
  // Generate 3 decoy years
  const decoys = [];
  while (decoys.length < 3) {
    const d = pickRandom(YEARS);
    if (d !== year && !decoys.includes(d)) decoys.push(d);
  }
  const options = [year, ...decoys].sort(() => Math.random() - 0.5);
  return { year, genre, video, options };
}

export default function ChallengeMode({ accent }) {
  const [mode, setMode] = useState('menu'); // menu | playing | done
  const [round, setRound] = useState(null);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [roundNum, setRoundNum] = useState(0);
  const [history, setHistory] = useState([]);
  const [timeLeft, setTimeLeft] = useState(15);
  const [phase, setPhase] = useState('watching'); // watching | guessing | revealed
  const timerRef = useRef(null);
  const resultCardRef = useRef(null);
  const TOTAL_ROUNDS = 5;
  const WATCH_SECONDS = 20;

  const startGame = () => {
    setScore(0); setRoundNum(1); setHistory([]);
    setRound(buildRound());
    setSelected(null); setPhase('watching');
    setTimeLeft(WATCH_SECONDS);
    setMode('playing');
  };

  const handleVideoError = () => {
    if (!round) return;
    const alts = getAlternates(culturalDatabase, round.year, round.genre);
    const nextAlt = alts.find(a => a.videoId !== round.video.videoId);
    if (nextAlt) {
      setRound({ ...round, video: nextAlt });
    } else {
      setRound(buildRound());
    }
    setTimeLeft(WATCH_SECONDS);
  };

  const shareSnapshot = async () => {
    if (!resultCardRef.current) return;
    try {
      const btns = resultCardRef.current.querySelectorAll('.action-buttons');
      btns.forEach(b => b.style.display = 'none');
      
      const dataUrl = await htmlToImage.toPng(resultCardRef.current, { backgroundColor: '#0f0f0f', pixelRatio: 2 });
      
      btns.forEach(b => b.style.display = 'flex');

      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], `temporal-challenge-score.png`, { type: 'image/png' });
      
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'My Music Challenge Score',
          text: `I scored ${score}/${maxScore} on the Temporal Music Machine Challenge! 🎯 Can you beat me?`,
        });
      } else {
        const link = document.createElement('a');
        link.download = `temporal-challenge-score.png`;
        link.href = dataUrl;
        link.click();
      }
    } catch (e) {
      console.error(e);
      const text = `I scored ${score}/${maxScore} on the Temporal Music Machine Challenge! 🎯 Can you beat me?`;
      navigator.clipboard?.writeText(text).then(() => alert('Copied! Challenge your friends 🎯'));
    }
  };

  // Watch timer
  useEffect(() => {
    if (mode !== 'playing' || phase !== 'watching') return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); setPhase('guessing'); setTimeLeft(15); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [mode, phase, roundNum]);

  // Guess timer
  useEffect(() => {
    if (mode !== 'playing' || phase !== 'guessing') return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); handleGuess(null); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [mode, phase]);

  const handleGuess = (guessYear) => {
    clearInterval(timerRef.current);
    const correct = guessYear === round.year;
    const points = correct ? Math.max(1, Math.round(timeLeft / 3)) : 0;
    setSelected(guessYear);
    setScore(s => s + points);
    setHistory(h => [...h, { year: round.year, guessed: guessYear, correct, points, video: round.video }]);
    setPhase('revealed');
  };

  const nextRound = () => {
    if (roundNum >= TOTAL_ROUNDS) { setMode('done'); return; }
    setRoundNum(r => r + 1);
    setRound(buildRound());
    setSelected(null);
    setPhase('watching');
    setTimeLeft(WATCH_SECONDS);
  };

  const maxScore = TOTAL_ROUNDS * 5;

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: 700, margin: '0 auto' }}>
      <AnimatePresence mode="wait">

        {/* MENU */}
        {mode === 'menu' && (
          <motion.div key="menu" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>🎯 Challenge Mode</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 32, lineHeight: 1.7 }}>
              Watch a music video clip, then guess the year it's from. 5 rounds. Clock is ticking.
            </p>
            <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: '1.5rem', marginBottom: 24, border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontWeight: 700, marginBottom: 12, fontSize: '1rem' }}>How it works:</div>
              {[
                '👀 Watch the video for up to 20 seconds',
                '⏱️ Then guess the year from 4 options — you have 15 seconds',
                '⚡ Faster correct guesses = more points',
                '🏆 Beat all 5 rounds to get your score',
              ].map((s, i) => (
                <div key={i} style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: 8, display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  {s}
                </div>
              ))}
            </div>
            <button
              id="start-challenge"
              onClick={startGame}
              style={{
                width: '100%', padding: '16px', borderRadius: 14,
                background: `linear-gradient(135deg,${accent},${accent}88)`,
                border: 'none', color: '#fff', fontSize: '1rem', fontWeight: 700,
                cursor: 'pointer', letterSpacing: '0.05em',
              }}>
              ▶ Start Challenge
            </button>
          </motion.div>
        )}

        {/* PLAYING */}
        {mode === 'playing' && round && (
          <motion.div key={`round-${roundNum}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>
                Round {roundNum} / {TOTAL_ROUNDS}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  {phase === 'watching' ? '👀 Watch' : phase === 'guessing' ? '⏱️ Guess' : '✓ Result'}
                </div>
                {phase !== 'revealed' && (
                  <div style={{ fontSize: '1rem', fontWeight: 800, color: timeLeft <= 5 ? '#ef4444' : accent, minWidth: 28, textAlign: 'right' }}>
                    {timeLeft}s
                  </div>
                )}
              </div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: accent }}>
                Score: {score}
              </div>
            </div>

            {/* Progress bar */}
            <div style={{ height: 3, background: 'rgba(255,255,255,0.1)', borderRadius: 2, marginBottom: 20, overflow: 'hidden' }}>
              <motion.div
                style={{ height: '100%', background: accent, borderRadius: 2 }}
                animate={{ width: `${(roundNum / TOTAL_ROUNDS) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            {/* Video */}
            <div style={{ position: 'relative', paddingTop: '56.25%', borderRadius: 16, overflow: 'hidden', background: '#000', marginBottom: 20 }}>
              {phase === 'watching' && (
                <div style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                  <ManagedYouTubePlayer
                    videoId={round.video.videoId}
                    controls={0}
                    onError={handleVideoError}
                  />
                </div>
              )}
              {phase === 'guessing' && (
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}>
                  <div style={{ fontSize: '3rem', marginBottom: 8 }}>🤔</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>What year is this from?</div>
                </div>
              )}
              {phase === 'revealed' && (
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
                  <div style={{ fontSize: '2rem', marginBottom: 4 }}>{selected === round.year ? '🎉' : '😅'}</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: selected === round.year ? '#4ade80' : '#f87171' }}>
                    {round.year}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>
                    {round.video.title} — {round.video.artist}
                  </div>
                </div>
              )}
            </div>

            {/* Options */}
            {(phase === 'guessing' || phase === 'revealed') && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
                {round.options.map(y => {
                  let bg = 'rgba(255,255,255,0.05)';
                  let border = 'rgba(255,255,255,0.12)';
                  let color = '#fff';
                  if (phase === 'revealed') {
                    if (y === round.year) { bg = '#16a34a22'; border = '#4ade80'; color = '#4ade80'; }
                    else if (y === selected) { bg = '#dc262622'; border = '#f87171'; color = '#f87171'; }
                  }
                  return (
                    <button
                      key={y}
                      id={`guess-${y}`}
                      onClick={() => phase === 'guessing' && handleGuess(y)}
                      disabled={phase === 'revealed'}
                      style={{
                        padding: '14px', borderRadius: 12,
                        border: `1px solid ${border}`, background: bg, color,
                        fontSize: '1.1rem', fontWeight: 700, cursor: phase === 'guessing' ? 'pointer' : 'default',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={e => { if (phase === 'guessing') { e.currentTarget.style.borderColor = accent; e.currentTarget.style.background = accent + '22'; }}}
                      onMouseLeave={e => { if (phase === 'guessing') { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}}
                    >
                      {y}
                    </button>
                  );
                })}
              </div>
            )}

            {phase === 'revealed' && (
              <div style={{ textAlign: 'center' }}>
                {history[history.length - 1]?.correct && (
                  <div style={{ color: '#4ade80', marginBottom: 8, fontWeight: 600 }}>
                    ✓ Correct! +{history[history.length - 1]?.points} points
                  </div>
                )}
                {!history[history.length - 1]?.correct && (
                  <div style={{ color: '#f87171', marginBottom: 8 }}>
                    The answer was <strong>{round.year}</strong>
                  </div>
                )}
                {round.video?.culturalNote && (
                  <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>
                    ✦ {round.video.culturalNote}
                  </div>
                )}
                <button
                  id="next-round"
                  onClick={nextRound}
                  style={{
                    padding: '12px 32px', borderRadius: 12,
                    background: `linear-gradient(135deg,${accent},${accent}88)`,
                    border: 'none', color: '#fff', fontWeight: 700,
                    cursor: 'pointer', fontSize: '0.9rem',
                  }}>
                  {roundNum >= TOTAL_ROUNDS ? 'See Results →' : 'Next Round →'}
                </button>
              </div>
            )}

            {phase === 'watching' && (
              <div style={{ textAlign: 'center' }}>
                <button
                  id="skip-to-guess"
                  onClick={() => { clearInterval(timerRef.current); setPhase('guessing'); setTimeLeft(15); }}
                  style={{ padding: '10px 24px', borderRadius: 10, border: `1px solid ${accent}`, background: 'transparent', color: accent, cursor: 'pointer', fontSize: '0.8rem' }}>
                  I've seen enough — Guess Now →
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* RESULTS */}
        {mode === 'done' && (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            <div ref={resultCardRef} style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: 24, border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ textAlign: 'center', marginBottom: 32 }}>
                <div style={{ fontSize: '4rem', marginBottom: 12 }}>
                  {score >= maxScore * 0.8 ? '🏆' : score >= maxScore * 0.5 ? '🎵' : '🎲'}
                </div>
                <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>
                  {score >= maxScore * 0.8 ? 'Music Historian!' : score >= maxScore * 0.5 ? 'Music Lover' : 'Keep Exploring'}
                </h2>
                <div style={{ fontSize: '3rem', fontWeight: 900, color: accent, marginBottom: 4 }}>{score}</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>out of {maxScore} points</div>
              </div>

              {/* Round history */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
                {history.map((h, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: `1px solid ${h.correct ? '#4ade8022' : '#f8717122'}` }}>
                    <span style={{ fontSize: '1rem' }}>{h.correct ? '✅' : '❌'}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>{h.video.title} — {h.video.artist}</div>
                      <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)' }}>
                        {h.correct ? `You guessed ${h.year}` : `You guessed ${h.guessed ?? '⏱ timed out'} · Answer: ${h.year}`}
                      </div>
                    </div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: h.correct ? '#4ade80' : '#f87171' }}>+{h.points}</div>
                  </div>
                ))}
              </div>

              <div className="action-buttons" style={{ display: 'flex', gap: 10 }}>
                <button
                  id="share-challenge"
                  onClick={shareSnapshot}
                  style={{ flex: 1, padding: '12px', borderRadius: 12, border: `1px solid ${accent}`, background: accent + '22', color: accent, cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' }}>
                  📸 Share Snapshot
                </button>
                <button
                  id="play-again"
                  onClick={startGame}
                  style={{ flex: 1, padding: '12px', borderRadius: 12, border: 'none', background: `linear-gradient(135deg,${accent},${accent}88)`, color: '#fff', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' }}>
                  ↺ Play Again
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
