import React, { useState } from 'react';

export default function YTVideoInfo({ era: e, video, year, views, likes, uploadDate, alternates, onSelectAlternate }) {
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [showDesc, setShowDesc] = useState(false);
  const dislikeCount = Math.floor(likes * 0.08);
  const channelName = video?.artist || 'Unknown Artist';

  if (!video) return null;

  // ── Classic 2005-2008 ──────────────────────────────────────
  if (e.id === 'classic') {
    return (
      <div style={{ marginTop: 8, fontFamily: e.bodyFont }}>
        <div style={{ display: 'flex', gap: 20, marginTop: 8 }}>
          {/* Left: info */}
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: e.textPrimary, marginBottom: 4 }}>{video.title}</div>
            <div style={{ fontSize: 12, color: e.textSecondary, marginBottom: 8 }}>
              From: <span style={{ color: e.linkColor, cursor: 'pointer' }}>{channelName}</span> &nbsp;|&nbsp; {views} &nbsp;|&nbsp; Added: {uploadDate}
            </div>
            {/* Star rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <div style={{ color: '#f4b400', fontSize: 16 }}>★★★★☆</div>
              <span style={{ fontSize: 11, color: e.textSecondary }}>{(likes / 200).toFixed(0)} ratings</span>
            </div>
            {/* Old-school action bar */}
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              {['Add to', 'Share', 'Favorite', 'Playlists', 'Flag'].map(btn => (
                <button key={btn} style={{
                  padding: '3px 10px', fontSize: 11, fontFamily: e.bodyFont,
                  background: '#e8e8e8', border: '1px solid #aaa',
                  borderRadius: 3, cursor: 'pointer', color: '#333',
                }}>
                  {btn}
                </button>
              ))}
            </div>
            {/* Tags */}
            <div style={{ marginTop: 12, fontSize: 11, color: e.textSecondary }}>
              <span style={{ fontWeight: 700 }}>Category:</span> Music &nbsp;&nbsp;
              <span style={{ fontWeight: 700 }}>Tags:</span> {video.artist?.toLowerCase().replace(/\s/g,',')} music {year}
            </div>
          </div>
          {/* Right: about box */}
          <div style={{ width: 220, background: '#f8f8f8', border: '1px solid #ccc', padding: 10, fontSize: 11, color: e.textSecondary }}>
            <div style={{ fontWeight: 700, fontSize: 12, color: e.textPrimary, marginBottom: 6 }}>About This Video</div>
            <div style={{ marginBottom: 4 }}><b>Views:</b> {views}</div>
            <div style={{ marginBottom: 4 }}><b>Added:</b> {uploadDate}</div>
            <div style={{ marginBottom: 4 }}><b>Category:</b> Music</div>
            {video.chartRank && <div><b>Chart rank:</b> #{video.chartRank}</div>}
            {video.culturalNote && <div style={{ marginTop: 6, fontStyle: 'italic' }}>{video.culturalNote}</div>}
          </div>
        </div>
      </div>
    );
  }

  // ── Thumbs era 2009-2011 ───────────────────────────────────
  if (e.id === 'thumbs') {
    return (
      <div style={{ marginTop: 10, fontFamily: e.bodyFont }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: e.textPrimary, marginBottom: 6 }}>{video.title}</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style={{ fontSize: 12, color: e.textSecondary }}>{views} &nbsp;|&nbsp; {uploadDate}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <button onClick={() => setLiked(l => !l)} style={{ padding: '4px 12px', background: liked ? '#e0e0e0' : '#f5f5f5', border: '1px solid #ccc', borderRadius: '3px 0 0 3px', cursor: 'pointer', fontSize: 12, fontFamily: e.bodyFont }}>
              👍 {likes.toLocaleString()}
            </button>
            <button onClick={() => setDisliked(d => !d)} style={{ padding: '4px 12px', background: disliked ? '#e0e0e0' : '#f5f5f5', border: '1px solid #ccc', borderLeft: 'none', borderRadius: '0 3px 3px 0', cursor: 'pointer', fontSize: 12, fontFamily: e.bodyFont }}>
              👎 {dislikeCount.toLocaleString()}
            </button>
            {['Share', 'Add to', 'Flag'].map(b => (
              <button key={b} style={{ padding: '4px 10px', background: '#f5f5f5', border: '1px solid #ccc', borderRadius: 3, cursor: 'pointer', fontSize: 12, fontFamily: e.bodyFont }}>{b}</button>
            ))}
          </div>
        </div>
        <div style={{ fontSize: 13, color: e.linkColor, cursor: 'pointer', marginBottom: 4 }}>{channelName}</div>
        {video.culturalNote && <div style={{ fontSize: 12, color: e.textSecondary, marginTop: 4 }}>{video.culturalNote}</div>}
      </div>
    );
  }

  // ── One Channel 2012-2014 ─────────────────────────────────
  if (e.id === 'onechannel') {
    return (
      <div style={{ marginTop: 12, fontFamily: e.bodyFont }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: e.textPrimary, lineHeight: 1.4, marginBottom: 6 }}>{video.title}</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ fontSize: 13, color: e.textSecondary }}>{views} · {uploadDate}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <button onClick={() => setLiked(l => !l)} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '5px 12px', background: liked ? '#e0e0e0' : 'transparent', border: '1px solid #ccc', borderRadius: '2px 0 0 2px', cursor: 'pointer', fontSize: 13, fontFamily: e.bodyFont, color: e.textPrimary }}>
              👍 {likes.toLocaleString()}
            </button>
            <button onClick={() => setDisliked(d => !d)} style={{ padding: '5px 12px', background: disliked ? '#e0e0e0' : 'transparent', border: '1px solid #ccc', borderLeft: 'none', borderRadius: '0 2px 2px 0', cursor: 'pointer', fontSize: 13, fontFamily: e.bodyFont, color: e.textPrimary }}>
              👎 {dislikeCount.toLocaleString()}
            </button>
            <button style={{ padding: '5px 12px', background: 'transparent', border: '1px solid #ccc', borderRadius: 2, cursor: 'pointer', fontSize: 13, fontFamily: e.bodyFont }}>Share</button>
            <button style={{ padding: '5px 12px', background: 'transparent', border: '1px solid #ccc', borderRadius: 2, cursor: 'pointer', fontSize: 13, fontFamily: e.bodyFont }}>+ Add to</button>
          </div>
        </div>
        {/* Like bar */}
        <div style={{ height: 4, background: '#e5e5e5', borderRadius: 2, marginBottom: 12, overflow: 'hidden' }}>
          <div style={{ width: `${(likes / (likes + dislikeCount) * 100).toFixed(0)}%`, height: '100%', background: '#167ac6' }} />
        </div>
        {/* Channel row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderTop: '1px solid #e5e5e5' }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: e.headerBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 16 }}>
            {channelName[0]?.toUpperCase()}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 500, color: e.linkColor, cursor: 'pointer' }}>{channelName}</div>
            <div style={{ fontSize: 12, color: e.textSecondary }}>{(likes * 24).toLocaleString()} subscribers</div>
          </div>
          <button onClick={() => setSubscribed(s => !s)} style={{
            padding: '8px 16px', borderRadius: 2, border: 'none', cursor: 'pointer', fontFamily: e.bodyFont, fontSize: 13, fontWeight: 700,
            background: subscribed ? '#aaa' : e.subscribeBg, color: '#fff',
          }}>
            {subscribed ? '✓ Subscribed' : 'Subscribe'}
          </button>
        </div>
      </div>
    );
  }

  // ── Material 2015-2017 ────────────────────────────────────
  if (e.id === 'material') {
    return (
      <div style={{ marginTop: 12, fontFamily: e.bodyFont }}>
        <div style={{ fontSize: 18, fontWeight: 500, color: e.textPrimary, lineHeight: 1.4, marginBottom: 4 }}>{video.title}</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8, borderBottom: `1px solid ${e.borderColor}`, paddingBottom: 10 }}>
          <div style={{ fontSize: 14, color: e.textSecondary }}>{views} · {uploadDate}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
            {[
              { icon: '👍', label: `LIKE · ${likes.toLocaleString()}`, action: () => setLiked(l => !l), active: liked },
              { icon: '👎', label: 'DISLIKE', action: () => setDisliked(d => !d), active: disliked },
              { icon: '↗', label: 'SHARE', action: () => {} },
              { icon: '⋯', label: 'MORE', action: () => {} },
            ].map((btn, i) => (
              <button key={i} onClick={btn.action} style={{
                display: 'flex', alignItems: 'center', gap: 4, padding: '6px 14px',
                background: 'transparent', border: 'none', cursor: 'pointer',
                color: btn.active ? e.headerBg : e.textSecondary,
                fontFamily: e.bodyFont, fontSize: 12, fontWeight: 700, letterSpacing: '0.07em',
              }}>
                {btn.icon} {btn.label}
              </button>
            ))}
          </div>
        </div>
        {/* Channel row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: e.headerBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700 }}>
            {channelName[0]?.toUpperCase()}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 500, color: e.textPrimary }}>{channelName}</div>
            <div style={{ fontSize: 12, color: e.textSecondary }}>{(likes * 24).toLocaleString()} subscribers</div>
          </div>
          <button onClick={() => setSubscribed(s => !s)} style={{
            padding: '8px 16px', borderRadius: 2, border: 'none', cursor: 'pointer', fontFamily: e.bodyFont, fontSize: 14, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase',
            background: subscribed ? '#aaa' : e.subscribeBg, color: '#fff',
          }}>
            {subscribed ? '✓ SUBSCRIBED' : 'SUBSCRIBE'}
          </button>
        </div>
        {video.culturalNote && <div style={{ marginTop: 10, fontSize: 13, color: e.textSecondary }}>{video.culturalNote}</div>}
      </div>
    );
  }

  // ── Dark mode 2018+ ──────────────────────────────────────
  return (
    <div style={{ marginTop: 12, fontFamily: e.bodyFont }}>
      <div style={{ fontSize: 20, fontWeight: 700, color: e.textPrimary, lineHeight: 1.4, marginBottom: 8 }}>{video.title}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        <div style={{ fontSize: 14, color: e.textSecondary }}>{views} · {uploadDate}</div>
        {/* Pill-style action buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'flex', background: '#272727', borderRadius: 20, overflow: 'hidden' }}>
            <button onClick={() => setLiked(l => !l)} style={{
              display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px',
              background: liked ? '#3f3f3f' : 'transparent', border: 'none', borderRight: '1px solid #3f3f3f',
              cursor: 'pointer', color: e.textPrimary, fontFamily: e.bodyFont, fontSize: 14,
            }}>
              👍 {likes.toLocaleString()}
            </button>
            <button onClick={() => setDisliked(d => !d)} style={{
              padding: '8px 16px', background: disliked ? '#3f3f3f' : 'transparent', border: 'none',
              cursor: 'pointer', color: e.textPrimary, fontFamily: e.bodyFont, fontSize: 14,
            }}>
              👎
            </button>
          </div>
          {['↗ Share', '💾 Save', '⋯'].map(btn => (
            <button key={btn} style={{
              padding: '8px 16px', background: '#272727', border: 'none', borderRadius: 20,
              cursor: 'pointer', color: e.textPrimary, fontFamily: e.bodyFont, fontSize: 14,
            }}>{btn}</button>
          ))}
        </div>
      </div>
      {/* Channel row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderTop: `1px solid ${e.borderColor}`, borderBottom: `1px solid ${e.borderColor}`, marginBottom: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: e.headerBg === '#0f0f0f' ? '#cc0000' : e.headerBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, flexShrink: 0 }}>
          {channelName[0]?.toUpperCase()}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: e.textPrimary }}>{channelName}</div>
          <div style={{ fontSize: 13, color: e.textSecondary }}>{(likes * 24).toLocaleString()} subscribers</div>
        </div>
        <button onClick={() => setSubscribed(s => !s)} style={{
          padding: '10px 20px', borderRadius: 20, border: 'none', cursor: 'pointer',
          background: subscribed ? '#272727' : e.subscribeBg, color: subscribed ? e.textSecondary : '#fff',
          fontFamily: e.bodyFont, fontSize: 14, fontWeight: 500,
        }}>
          {subscribed ? '✓ Subscribed' : 'Subscribe'}
        </button>
      </div>
      {/* Description box */}
      <div
        style={{ background: '#272727', borderRadius: 12, padding: 12, cursor: 'pointer', fontSize: 14, color: e.textPrimary }}
        onClick={() => setShowDesc(s => !s)}
      >
        <div style={{ display: 'flex', gap: 16, marginBottom: showDesc ? 8 : 0 }}>
          <span style={{ fontWeight: 600 }}>{views}</span>
          <span>{uploadDate}</span>
          {video.score && <span style={{ color: e.textSecondary }}>#{video.chartRank ?? ''} on Charts</span>}
        </div>
        {showDesc && (
          <div style={{ color: e.textSecondary, fontSize: 13, lineHeight: 1.6 }}>
            {video.culturalNote || `${video.title} by ${video.artist}. One of the defining songs of ${video.year ?? ''}.`}
          </div>
        )}
        <div style={{ color: e.textSecondary, fontSize: 13, marginTop: 4 }}>
          {showDesc ? '▲ Show less' : '▼ ...more'}
        </div>
      </div>
    </div>
  );
}
