import React, { useMemo } from 'react';
import { fakeViewCount, formatViews } from '../../data/youtubeEras';

function getRelatedVideos(culturalDatabase, year, genre, count = 8) {
  const results = [];
  const seenIds = new Set();
  const years = [year, year - 1, year + 1, year - 2, year + 2, year - 3, year + 3];
  const genres = [genre, 'pop', 'rock', 'hiphop', 'rb', 'electronic', 'indie'];

  for (const y of years) {
    for (const g of genres) {
      const entry = culturalDatabase[String(y)]?.[g];
      if (!entry?.primary?.videoId) continue;
      const v = entry.primary;
      if (!seenIds.has(v.videoId)) {
        seenIds.add(v.videoId);
        results.push({ ...v, year: y, genre: g });
        if (results.length >= count) return results;
      }
      for (const alt of (entry.alternates || [])) {
        if (!seenIds.has(alt.videoId)) {
          seenIds.add(alt.videoId);
          results.push({ ...alt, year: y, genre: g });
          if (results.length >= count) return results;
        }
      }
    }
  }
  return results;
}

export default function YTRelated({ era: e, year, genre, culturalDatabase, onSelect }) {
  const related = useMemo(() => getRelatedVideos(culturalDatabase, year, genre), [year, genre, culturalDatabase]);

  const isClassic = e.id === 'classic' || e.id === 'thumbs';
  const isDark = e.darkMode;

  return (
    <div style={{
      width: isClassic ? 300 : 350,
      flexShrink: 0,
      marginBottom: 80,
    }}>
      {/* Up next label */}
      {!isClassic && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 500, color: e.textPrimary, fontFamily: e.bodyFont }}>Up next</span>
          {e.id !== 'onechannel' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: e.textSecondary }}>
              Autoplay
              <div style={{ width: 34, height: 20, background: '#065fd4', borderRadius: 10, position: 'relative' }}>
                <div style={{ position: 'absolute', right: 2, top: 2, width: 16, height: 16, background: '#fff', borderRadius: '50%' }} />
              </div>
            </div>
          )}
        </div>
      )}

      {isClassic && (
        <div style={{ fontSize: 13, fontWeight: 700, color: e.textPrimary, marginBottom: 8, paddingBottom: 4, borderBottom: `1px solid ${e.borderColor}`, fontFamily: e.bodyFont }}>
          Related Videos
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: isClassic ? 0 : 8 }}>
        {related.map((vid, i) => (
          <RelatedItem key={vid.videoId + i} vid={vid} era={e} onClick={() => onSelect(vid)} />
        ))}
      </div>
    </div>
  );
}

function RelatedItem({ vid, era: e, onClick }) {
  const views = fakeViewCount(vid.year, vid.score);
  const viewStr = formatViews(views, e.viewsFormat);
  const thumbUrl = `https://img.youtube.com/vi/${vid.videoId}/mqdefault.jpg`;
  const isClassic = e.id === 'classic' || e.id === 'thumbs';
  const isDark = e.darkMode;

  if (isClassic) {
    return (
      <div
        onClick={onClick}
        style={{ display: 'flex', gap: 8, padding: '6px 0', borderBottom: `1px solid ${e.borderColor}`, cursor: 'pointer' }}
        onMouseEnter={el => { el.currentTarget.style.background = isDark ? '#1a1a1a' : '#f0f0f0'; }}
        onMouseLeave={el => { el.currentTarget.style.background = 'transparent'; }}
      >
        <img
          src={thumbUrl}
          alt={vid.title}
          style={{ width: 120, height: 90, objectFit: 'cover', flexShrink: 0, background: '#000' }}
          onError={ev => { ev.target.style.background = '#222'; ev.target.src = ''; }}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: e.linkColor, marginBottom: 3, lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {vid.title}
          </div>
          <div style={{ fontSize: 11, color: e.textSecondary }}>{vid.artist}</div>
          <div style={{ fontSize: 11, color: e.textSecondary }}>{viewStr}</div>
        </div>
      </div>
    );
  }

  // Cards style (2013+)
  return (
    <div
      onClick={onClick}
      style={{ display: 'flex', gap: 8, cursor: 'pointer', borderRadius: isDark ? 8 : 0, padding: 4 }}
      onMouseEnter={el => { el.currentTarget.style.background = isDark ? '#1a1a1a' : '#f0f0f0'; }}
      onMouseLeave={el => { el.currentTarget.style.background = 'transparent'; }}
    >
      <img
        src={thumbUrl}
        alt={vid.title}
        style={{
          width: 168, height: 94, objectFit: 'cover', flexShrink: 0, background: '#000',
          borderRadius: isDark ? 8 : 2,
        }}
        onError={ev => { ev.target.style.background = '#333'; ev.target.src = ''; }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: e.textPrimary, lineHeight: 1.3, marginBottom: 4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontFamily: e.bodyFont }}>
          {vid.title}
        </div>
        <div style={{ fontSize: 12, color: e.textSecondary, marginBottom: 2, fontFamily: e.bodyFont }}>{vid.artist}</div>
        <div style={{ fontSize: 12, color: e.textSecondary, fontFamily: e.bodyFont }}>{viewStr}</div>
      </div>
    </div>
  );
}
