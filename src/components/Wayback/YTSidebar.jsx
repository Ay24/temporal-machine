import React from 'react';

export default function YTSidebar({ era: e, year }) {
  const isModern = e.id === 'dark';

  const items2013 = [
    { icon: '🏠', label: 'Home' },
    { icon: '📺', label: 'My Subscriptions' },
    { icon: '🕐', label: 'History' },
    { icon: '⏰', label: 'Watch Later' },
    { icon: '👍', label: 'Liked videos' },
    { icon: '📋', label: 'Browse channels' },
  ];

  const itemsDark = [
    { icon: '🏠', label: 'Home' },
    { icon: '🎬', label: 'Shorts' },
    { icon: '📺', label: 'Subscriptions' },
    null,
    { icon: '📚', label: 'Library' },
    { icon: '🕐', label: 'History' },
    { icon: '⏰', label: 'Watch Later' },
    null,
    { icon: '🔥', label: 'Trending' },
    { icon: '🎵', label: 'Music' },
    { icon: '🎮', label: 'Gaming' },
  ];

  const items = isModern ? itemsDark : items2013;

  return (
    <aside style={{
      width: isModern ? 240 : 210,
      flexShrink: 0,
      background: e.navBg,
      borderRight: `1px solid ${e.borderColor}`,
      minHeight: 'calc(100vh - 110px)',
      paddingTop: 12,
      paddingBottom: 80,
    }}>
      {items.map((item, i) =>
        item === null ? (
          <div key={i} style={{ height: 1, background: e.borderColor, margin: '8px 0' }} />
        ) : (
          <div
            key={i}
            style={{
              display: 'flex', alignItems: 'center', gap: 16,
              padding: '8px 20px', cursor: 'pointer',
              borderRadius: isModern ? '0 20px 20px 0' : 0,
              fontSize: 14, color: e.navText,
              fontFamily: e.bodyFont,
              transition: 'background 0.15s',
            }}
            onMouseEnter={ev => { ev.currentTarget.style.background = e.id === 'dark' ? '#272727' : '#f0f0f0'; }}
            onMouseLeave={ev => { ev.currentTarget.style.background = 'transparent'; }}
          >
            <span style={{ fontSize: 18, width: 24, textAlign: 'center' }}>{item.icon}</span>
            <span style={{ fontSize: 14 }}>{item.label}</span>
          </div>
        )
      )}
    </aside>
  );
}
