import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import EraStory from '../features/EraStory/EraStory.jsx';
import YearPersonality from '../features/YearPersonality/YearPersonality.jsx';
import ChallengeMode from '../features/ChallengeMode/ChallengeMode.jsx';

const FEATURES = [
  {
    id: 'era-story',
    title: 'My Era Story',
    subtitle: 'Enter your birth year — relive your musical journey',
    icon: '🎞️',
    gradient: 'linear-gradient(135deg,#1a0a2e 0%,#16213e 50%,#0f3460 100%)',
    accent: '#e94560',
    route: '/explore/era-story',
  },
  {
    id: 'year-personality',
    title: 'Year Personality',
    subtitle: 'Which year defines your soul? Find your era.',
    icon: '✨',
    gradient: 'linear-gradient(135deg,#0d1b2a 0%,#1b2838 50%,#2d6a4f 100%)',
    accent: '#52b788',
    route: '/explore/year-personality',
  },
  {
    id: 'challenge',
    title: 'Challenge Mode',
    subtitle: 'Guess the year from the vibe. How well do you know history?',
    icon: '🎯',
    gradient: 'linear-gradient(135deg,#2d1b00 0%,#3d2200 50%,#6b4200 100%)',
    accent: '#f4a261',
    route: '/explore/challenge',
  },
  {
    id: 'wayback',
    title: 'YouTube Wayback Machine',
    subtitle: 'Watch the real YouTube UI change as you travel through time.',
    icon: '📺',
    gradient: 'linear-gradient(135deg,#1a0000 0%,#2d0000 50%,#1a0000 100%)',
    accent: '#ff0000',
    route: '/wayback',
  },
];

export default function ExplorePage() {
  const { mode } = useParams();
  const navigate = useNavigate();
  const active = FEATURES.find(f => f.id === mode);

  return (
    <div
      style={{
        height: '100vh',
        overflowY: 'auto',
        overflowX: 'hidden',
        background: active
          ? active.gradient
          : 'linear-gradient(160deg,#080810 0%,#0e0e1e 40%,#12121f 100%)',
        fontFamily: '"Inter", system-ui, sans-serif',
        color: '#fff',
        transition: 'background 0.8s ease',
      }}
    >
      {/* Top Nav */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1rem 2rem', borderBottom: '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 99,
        background: 'rgba(0,0,0,0.45)',
      }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>←</span>
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase' }}>Time Machine</span>
        </Link>
        <div style={{ fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)' }}>
          Temporal Music Machine · Features
        </div>
        {active && (
          <button
            onClick={() => navigate('/explore')}
            style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 20, padding: '4px 14px', color: 'rgba(255,255,255,0.6)', fontSize: '0.65rem', cursor: 'pointer', letterSpacing: '0.1em' }}
          >
            All Features
          </button>
        )}
      </nav>

      <AnimatePresence mode="wait">
        {!active ? (
          <motion.div
            key="hub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {/* Hero */}
            <div style={{ textAlign: 'center', padding: '5rem 2rem 3rem' }}>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 16 }}
              >
                Experience Features
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{ fontSize: 'clamp(2rem,5vw,4rem)', fontWeight: 800, margin: '0 0 1rem', lineHeight: 1.1,
                  background: 'linear-gradient(135deg,#fff 0%,rgba(255,255,255,0.5) 100%)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >
                Go deeper into<br />music history.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                style={{ color: 'rgba(255,255,255,0.45)', maxWidth: 480, margin: '0 auto', fontSize: '0.95rem', lineHeight: 1.7 }}
              >
                Three cinematic experiences that reveal your musical identity,
                challenge your cultural knowledge, and generate content you'll want to share.
              </motion.p>
            </div>

            {/* Feature Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
              gap: 24, padding: '0 2rem 4rem', maxWidth: 1100, margin: '0 auto'
            }}>
              {FEATURES.map((f, i) => (
                <FeatureCard key={f.id} feature={f} index={i} onClick={() => navigate(f.route || `/explore/${f.id}`)} />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{ minHeight: 'calc(100vh - 64px)' }}
          >
            {active.id === 'era-story' && <EraStory accent={active.accent} />}
            {active.id === 'year-personality' && <YearPersonality accent={active.accent} />}
            {active.id === 'challenge' && <ChallengeMode accent={active.accent} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FeatureCard({ feature, index, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.button
      id={`feature-card-${feature.id}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'block', width: '100%', textAlign: 'left', cursor: 'pointer',
        background: hovered
          ? 'rgba(255,255,255,0.07)'
          : 'rgba(255,255,255,0.03)',
        border: `1px solid ${hovered ? feature.accent : 'rgba(255,255,255,0.08)'}`,
        borderRadius: 20, padding: '2rem',
        transition: 'all 0.25s ease',
        transform: hovered ? 'translateY(-4px)' : 'none',
        boxShadow: hovered ? `0 12px 40px rgba(0,0,0,0.4), 0 0 0 1px ${feature.accent}22` : 'none',
      }}
    >
      <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>{feature.icon}</div>
      <div style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 8, color: '#fff' }}>{feature.title}</div>
      <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, marginBottom: 20 }}>{feature.subtitle}</div>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase',
        color: feature.accent, fontWeight: 600
      }}>
        Launch {hovered ? '→' : '·'}
      </div>
    </motion.button>
  );
}
