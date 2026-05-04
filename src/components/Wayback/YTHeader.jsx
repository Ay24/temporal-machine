import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const GENRES = ['pop','rock','hiphop','electronic','rb','indie'];
const GENRE_LABELS = { pop:'Pop', rock:'Rock', hiphop:'Hip-Hop', electronic:'Electronic', rb:'R&B', indie:'Indie' };

export default function YTHeader({ era: e, year, genre, onGenreChange }) {
  const [searchVal, setSearchVal] = useState('');

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, fontFamily: e.bodyFont }}>
      {/* Main header bar */}
      <div style={{
        background: e.headerBg, color: e.headerText,
        display: 'flex', alignItems: 'center', gap: 12,
        padding: e.id === 'classic' ? '8px 12px' : '8px 16px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        transition: 'background 0.5s ease, color 0.5s ease, padding 0.5s ease',
      }}>
        {/* Hamburger (2013+) */}
        {e.showLeftNav && (
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: e.headerText, padding: 8, fontSize: 18 }}>
            ☰
          </button>
        )}

        {/* Logo */}
        <Link to="/wayback" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          {e.logoType === 'new' ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ background: '#ff0000', borderRadius: 6, padding: '3px 7px', fontWeight: 900, fontSize: 16, color: '#fff', fontFamily: 'Arial,sans-serif' }}>▶</div>
              <span style={{ fontWeight: 700, fontSize: 18, color: e.headerText, fontFamily: e.bodyFont, letterSpacing: '-0.5px' }}>YouTube</span>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <span style={{ background: '#fff', color: e.headerBg, fontWeight: 900, fontSize: 20, padding: '1px 5px', borderRadius: 3, fontFamily: 'Arial Black,Arial,sans-serif', lineHeight: 1 }}>You</span>
                <span style={{ fontWeight: 900, fontSize: 20, color: '#fff', fontFamily: 'Arial Black,Arial,sans-serif', lineHeight: 1 }}>Tube</span>
              </div>
              {e.tagline && (
                <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.75)', letterSpacing: '0.04em', marginTop: 1 }}>
                  {e.tagline}
                </div>
              )}
            </div>
          )}
        </Link>

        {/* Search */}
        <div style={{ flex: 1, display: 'flex', maxWidth: 600, margin: '0 auto' }}>
          <input
            value={searchVal}
            onChange={e2 => setSearchVal(e2.target.value)}
            placeholder="Search YouTube"
            style={{
              flex: 1, padding: e.id === 'classic' ? '4px 8px' : '8px 12px',
              border: `1px solid ${e.id === 'dark' ? '#303030' : '#ccc'}`,
              borderRight: 'none',
              borderRadius: e.id === 'dark' ? '2px 0 0 2px' : '2px 0 0 2px',
              fontSize: e.bodySize, fontFamily: e.bodyFont,
              background: e.id === 'dark' ? '#121212' : '#fff',
              color: e.id === 'dark' ? '#e8e8e8' : '#000',
              outline: 'none',
            }}
          />
          <button style={{
            padding: e.id === 'classic' ? '4px 12px' : '8px 18px',
            background: e.id === 'dark' ? '#303030' : '#f8f8f8',
            border: `1px solid ${e.id === 'dark' ? '#303030' : '#ccc'}`,
            borderRadius: '0 2px 2px 0',
            cursor: 'pointer',
            color: e.id === 'dark' ? '#aaa' : '#555',
            fontSize: 16,
          }}>
            🔍
          </button>
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {e.id === 'classic' && (
            <>
              <a style={{ color: '#fff', fontSize: 12, cursor: 'pointer', textDecoration: 'none' }}>Sign Up</a>
              <span style={{ color: 'rgba(255,255,255,0.5)' }}>|</span>
              <a style={{ color: '#fff', fontSize: 12, cursor: 'pointer', textDecoration: 'none' }}>Sign In</a>
            </>
          )}
          {e.id !== 'classic' && (
            <button style={{
              background: e.id === 'dark' ? 'rgba(255,255,255,0.1)' : 'transparent',
              border: `1px solid ${e.id === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.5)'}`,
              borderRadius: 2, padding: '6px 14px',
              color: '#fff', fontSize: 13, cursor: 'pointer', fontFamily: e.bodyFont, fontWeight: 500,
            }}>
              Sign in
            </button>
          )}
        </div>
      </div>

      {/* 2005-2009: secondary nav bar */}
      {!e.showLeftNav && (
        <div style={{
          background: e.id === 'classic' ? '#404040' : e.pageBg,
          borderBottom: `1px solid ${e.borderColor}`,
          display: 'flex', alignItems: 'center', gap: 0,
          padding: '0 12px',
          transition: 'background 0.5s ease, border-color 0.5s ease',
        }}>
          {e.navItems.map(item => (
            <a key={item} style={{
              padding: '8px 12px', fontSize: 13, fontWeight: 500, cursor: 'pointer',
              color: e.id === 'classic' ? '#ddd' : e.textSecondary,
              textDecoration: 'none', display: 'block',
            }}>{item}</a>
          ))}
          {/* Genre tabs */}
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 4, padding: '4px 0' }}>
            {GENRES.map(g => (
              <button
                key={g}
                onClick={() => onGenreChange(g)}
                style={{
                  padding: '3px 10px', borderRadius: 2,
                  background: genre === g ? e.headerBg : 'transparent',
                  border: `1px solid ${genre === g ? e.headerBg : e.borderColor}`,
                  color: genre === g ? '#fff' : e.id === 'classic' ? '#ddd' : e.textSecondary,
                  fontSize: 11, cursor: 'pointer', fontFamily: e.bodyFont,
                }}
              >
                {GENRE_LABELS[g]}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Genre tabs for sidebar era */}
      {e.showLeftNav && (
        <div style={{
          background: e.pageBg, borderBottom: `1px solid ${e.borderColor}`,
          display: 'flex', gap: 4, padding: '6px 20px 6px', overflowX: 'auto',
          transition: 'background 0.5s ease, border-color 0.5s ease',
        }}>
          {GENRES.map(g => (
            <button
              key={g}
              onClick={() => onGenreChange(g)}
              style={{
                padding: '4px 14px', borderRadius: e.id === 'dark' ? 20 : 2,
                background: genre === g ? e.headerBg : (e.id === 'dark' ? '#272727' : '#f0f0f0'),
                border: 'none',
                color: genre === g ? '#fff' : e.textSecondary,
                fontSize: 13, cursor: 'pointer', fontFamily: e.bodyFont, whiteSpace: 'nowrap',
                fontWeight: genre === g ? 500 : 400,
              }}
            >
              {GENRE_LABELS[g]}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
