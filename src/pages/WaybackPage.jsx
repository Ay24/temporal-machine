import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useKnob } from '../hooks/useKnob';
import { culturalDatabase, GENRES } from '../data/videoDatabase';
import { getYTEra, formatViews, fakeViewCount, fakeLikeCount, formatUploadDate } from '../data/youtubeEras';
import { selectVideo, getAlternates } from '../engine/culturalEngine';
import YTHeader from '../components/Wayback/YTHeader';
import YTSidebar from '../components/Wayback/YTSidebar';
import YTVideoInfo from '../components/Wayback/YTVideoInfo';
import YTRelated from '../components/Wayback/YTRelated';
import Knob from '../components/Knob/Knob';
import ManagedYouTubePlayer from '../components/ManagedYouTubePlayer/ManagedYouTubePlayer';

const MIN_YT_YEAR = 2005;

export default function WaybackPage() {
  const [genre, setGenre] = useState('pop');
  const [currentVideo, setCurrentVideo] = useState(null);
  const [alternates, setAlternates] = useState([]);
  const [failedIds, setFailedIds] = useState(new Set());
  const iframeRef = useRef(null);

  const { year, displayAngle, isDragging, onPointerDown, onPointerMove, onPointerUp } = useKnob({
    initialYear: 2010,
  });

  const ytEra = getYTEra(year);
  const isPreYT = year < MIN_YT_YEAR;

  // Resolve video for this year+genre
  useEffect(() => {
    const vid = selectVideo(culturalDatabase, year, genre, 'mainstream');
    const alts = getAlternates(culturalDatabase, year, genre);
    setCurrentVideo(vid);
    setAlternates(alts);
    setFailedIds(new Set());
  }, [year, genre]);

  const handleVideoError = useCallback(() => {
    if (!currentVideo) return;
    const next = alternates.find(a => !failedIds.has(a.videoId) && a.videoId !== currentVideo.videoId);
    if (next) {
      setFailedIds(prev => new Set([...prev, currentVideo.videoId]));
      setCurrentVideo(next);
    } else {
      // Exhausted alternates. Recursively scan adjacent years (up to 5 years out)
      setFailedIds(prev => new Set([...prev, currentVideo.videoId]));
      for (let d = 1; d <= 5; d++) {
        for (const y of [year - d, year + d]) {
          const v = selectVideo(culturalDatabase, y, genre, 'mainstream');
          if (v?.videoId && !failedIds.has(v.videoId) && v.videoId !== currentVideo.videoId) {
            setCurrentVideo(v);
            return;
          }
        }
      }
    }
  }, [currentVideo, alternates, failedIds, year, genre]);

  const views = currentVideo ? fakeViewCount(year, currentVideo.score) : 0;
  const likes = fakeLikeCount(views);
  const uploadDate = formatUploadDate(year, ytEra.dateFormat);
  const viewStr = formatViews(views, ytEra.viewsFormat);

  const e = ytEra; // shorthand

  return (
    <div style={{ minHeight: '100vh', background: e.pageBg, fontFamily: e.bodyFont, fontSize: e.bodySize, color: e.textPrimary, transition: 'background 0.6s cubic-bezier(0.4, 0, 0.2, 1), color 0.6s cubic-bezier(0.4, 0, 0.2, 1)' }}>

      <YTHeader era={e} year={year} genre={genre} onGenreChange={setGenre} />

      <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', maxWidth: e.id === 'ambient-modern' ? '100%' : 1280, margin: '0 auto' }}>

        {/* Left nav — 2012+ only */}
        <AnimatePresence>
          {e.showLeftNav && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.4 }}
              style={{ overflow: 'hidden' }}
            >
              <YTSidebar era={e} year={year} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main content */}
        <motion.main 
          layout
          transition={{ duration: 0.5, type: 'spring', bounce: 0.2 }}
          style={{ flex: 1, padding: e.showLeftNav ? '20px 24px' : '20px', minWidth: 0 }}
        >

          <AnimatePresence mode="wait">
            {isPreYT ? (
              <motion.div key="pre-yt" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
                <PreYTPlayer year={year} era={e} video={currentVideo} onVideoError={handleVideoError} />
              </motion.div>
            ) : (
              <motion.div key="yt-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
                {/* Left: player + info */}
                <div style={{ flex: '1 1 600px', minWidth: 0 }}>
                  {/* Player */}
                  <motion.div layout transition={{ duration: 0.5 }} style={{
                    width: '100%', aspectRatio: '16/9',
                    background: '#000', position: 'relative',
                    borderRadius: e.roundedThumbnails ? 12 : 0,
                    overflow: 'hidden',
                  }}>
                    {currentVideo?.videoId ? (
                      <ManagedYouTubePlayer 
                        videoId={currentVideo.videoId} 
                        onError={handleVideoError} 
                        controls={1} 
                      />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 14 }}>
                        No video available
                      </div>
                    )}
                  </motion.div>

                  <motion.div layout transition={{ duration: 0.5 }}>
                    <YTVideoInfo
                      era={e}
                      video={currentVideo}
                      year={year}
                      views={viewStr}
                      likes={likes}
                      uploadDate={uploadDate}
                      alternates={alternates}
                      onSelectAlternate={setCurrentVideo}
                    />
                  </motion.div>
                </div>

                {/* Right: related */}
                <motion.div layout transition={{ duration: 0.5 }} style={{ flex: '1 1 300px', minWidth: 0, paddingBottom: 160 }}>
                  <YTRelated era={e} year={year} genre={genre} culturalDatabase={culturalDatabase} onSelect={setCurrentVideo} />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Knob control */}
          <KnobBar
            year={year} displayAngle={displayAngle} isDragging={isDragging}
            onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp}
            era={e}
          />
        </motion.main>
      </div>
    </div>
  );
}

function PreYTPlayer({ year, era, video, onVideoError }) {
  const isWeb = year >= 1994;

  if (isWeb) {
    // 1994-2004: Windows 95 / Netscape
    return (
      <div style={{ margin: '-20px', padding: '40px 20px', minHeight: 'calc(100vh - 110px)', background: '#008080', paddingBottom: 160 }}>
        <div style={{ maxWidth: 800, margin: '0 auto', background: '#c0c0c0', border: '2px solid', borderTopColor: '#fff', borderLeftColor: '#fff', borderBottomColor: '#808080', borderRightColor: '#808080', padding: 2, fontFamily: '"MS Sans Serif", Arial, sans-serif' }}>
          {/* Title bar */}
          <div style={{ background: '#000080', color: '#fff', padding: '4px 6px', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ background: '#fff', color: '#000080', padding: '0 4px', fontSize: 10, border: '1px solid #000' }}>N</span>
              Netscape Navigator - {year} Music Archive
            </span>
            <span style={{ display: 'flex', gap: 2 }}>
              <button style={{ width: 16, height: 16, background: '#c0c0c0', border: '1px solid', borderTopColor: '#fff', borderLeftColor: '#fff', borderBottomColor: '#000', borderRightColor: '#000', fontSize: 10, lineHeight: 1, padding: 0 }}>_</button>
              <button style={{ width: 16, height: 16, background: '#c0c0c0', border: '1px solid', borderTopColor: '#fff', borderLeftColor: '#fff', borderBottomColor: '#000', borderRightColor: '#000', fontSize: 10, lineHeight: 1, padding: 0 }}>□</button>
              <button style={{ width: 16, height: 16, background: '#c0c0c0', border: '1px solid', borderTopColor: '#fff', borderLeftColor: '#fff', borderBottomColor: '#000', borderRightColor: '#000', fontSize: 10, lineHeight: 1, padding: 0, fontWeight: 'bold' }}>X</button>
            </span>
          </div>
          {/* Menu bar */}
          <div style={{ display: 'flex', gap: 16, padding: '4px 8px', borderBottom: '1px solid #808080', fontSize: 13, color: '#000' }}>
            <span><u>F</u>ile</span><span><u>E</u>dit</span><span><u>V</u>iew</span><span><u>G</u>o</span><span><u>B</u>ookmarks</span><span><u>O</u>ptions</span><span><u>D</u>irectory</span><span><u>H</u>elp</span>
          </div>
          {/* Content */}
          <div style={{ background: '#fff', padding: 30, minHeight: 400, border: '2px solid', borderTopColor: '#808080', borderLeftColor: '#808080', borderBottomColor: '#fff', borderRightColor: '#fff', color: '#000' }}>
            <h1 style={{ textAlign: 'center', color: '#0000ee', textDecoration: 'underline', fontFamily: '"Times New Roman", Times, serif', fontSize: 28, marginBottom: 20 }}>
              The Web's Ultimate Music Archive - {year}
            </h1>
            <div style={{ width: 480, margin: '0 auto', background: '#000', border: '4px solid #808080', borderRadius: 2, overflow: 'hidden', aspectRatio: '4/3' }}>
              <ManagedYouTubePlayer 
                videoId={video?.videoId} 
                onError={onVideoError} 
                controls={1} 
              />
            </div>
            <div style={{ textAlign: 'center', marginTop: 30, fontFamily: '"Times New Roman", Times, serif', fontSize: 18 }}>
              <p><b>Now Playing:</b> {video?.title} by {video?.artist}</p>
              <p><i>{video?.culturalNote}</i></p>
              <div style={{ margin: '30px auto', width: '80%', height: 2, borderTop: '2px solid #808080', borderBottom: '2px solid #fff' }} />
              <div style={{ display: 'flex', justifyContent: 'center', gap: 20, alignItems: 'center' }}>
                <div style={{ border: '1px solid #000', padding: 2, background: '#0000ee', color: '#fff', fontSize: 10, fontWeight: 'bold' }}>NETSCAPE<br/>NOW!</div>
                <p style={{ fontSize: 14 }}>Best viewed at 800x600 resolution.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 1960-1993: CRT TV
  // Wood panel background
  return (
    <div style={{ margin: '-20px', padding: '60px 20px', minHeight: 'calc(100vh - 110px)', background: 'repeating-linear-gradient(90deg, #3d2314 0px, #3d2314 20px, #4a2f1d 20px, #4a2f1d 22px)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: 160 }}>
      <div style={{ width: '100%', maxWidth: 700, background: '#8c593b', padding: '40px 80px 40px 40px', borderRadius: '20px 20px 10px 10px', boxShadow: 'inset 0 0 40px rgba(0,0,0,0.8), 0 30px 50px rgba(0,0,0,0.7)', border: '6px solid #2a1b12', position: 'relative' }}>
        
        {/* Screen Bezel */}
        <div style={{ background: '#111', padding: 24, borderRadius: '50% / 10%', boxShadow: 'inset 0 0 15px #000, 0 0 0 4px #222' }}>
          {/* Actual Screen */}
          <div style={{ width: '100%', aspectRatio: '4/3', background: '#0a0a0a', position: 'relative', overflow: 'hidden', borderRadius: '10% / 50%', boxShadow: '0 0 20px rgba(255,255,255,0.05)' }}>
            
            {/* Screen Glass Reflection */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 40%)', pointerEvents: 'none', zIndex: 10 }} />
            
            {/* Scanlines overlay */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 4px, 3px 100%', pointerEvents: 'none', zIndex: 5 }} />

            <ManagedYouTubePlayer 
              videoId={video?.videoId} 
              onError={onVideoError} 
              controls={0} 
              filter="contrast(1.1) sepia(0.2) hue-rotate(-5deg) saturate(1.3)"
            />

            {/* MTV-style watermark for 80s/90s */}
            {year >= 1981 && year < 1994 && (
              <div style={{ position: 'absolute', bottom: 30, left: 30, color: '#fff', textShadow: '2px 2px 0 #000', fontFamily: 'sans-serif', fontWeight: 900, fontSize: 32, zIndex: 15, letterSpacing: '-2px' }}>
                <span style={{ color: '#ff00ff' }}>M</span>
                <span style={{ color: '#00ffff' }}>T</span>
                <span style={{ color: '#ffff00' }}>V</span>
              </div>
            )}
            
            {/* Song info overlay like old music videos */}
            <div style={{ position: 'absolute', bottom: 30, right: 30, color: '#fff', textShadow: '2px 2px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000', fontFamily: '"Courier New", Courier, monospace', fontSize: 16, zIndex: 15, textAlign: 'right', opacity: 0.9 }}>
              <div>{video?.artist}</div>
              <div style={{ fontWeight: 'bold', fontSize: 18 }}>"{video?.title}"</div>
              <div>{year}</div>
            </div>
            
            {/* VCR Play text if early 90s/80s */}
            {year >= 1975 && year < 1990 && (
              <div style={{ position: 'absolute', top: 30, left: 40, color: '#0f0', textShadow: '0 0 5px #0f0', fontFamily: '"Courier New", Courier, monospace', fontSize: 24, zIndex: 15, fontWeight: 'bold', opacity: 0.8 }}>
                PLAY ►
              </div>
            )}
          </div>
        </div>

        {/* TV Knobs panel */}
        <div style={{ position: 'absolute', right: 20, top: 80, display: 'flex', flexDirection: 'column', gap: 40 }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#111', border: '2px solid #000', boxShadow: 'inset 0 4px 10px rgba(255,255,255,0.3), 0 2px 5px rgba(0,0,0,0.5)', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 5, left: '50%', width: 4, height: 15, background: '#ddd', transform: 'translateX(-50%)', borderRadius: 2 }} />
          </div>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#111', border: '2px solid #000', boxShadow: 'inset 0 4px 10px rgba(255,255,255,0.3), 0 2px 5px rgba(0,0,0,0.5)', position: 'relative', transform: 'rotate(45deg)' }}>
            <div style={{ position: 'absolute', top: 5, left: '50%', width: 4, height: 15, background: '#ddd', transform: 'translateX(-50%)', borderRadius: 2 }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 30, alignItems: 'center' }}>
            {/* Speaker grill lines */}
            {[...Array(6)].map((_, i) => (
              <div key={i} style={{ width: 24, height: 4, background: '#111', borderRadius: 2, boxShadow: 'inset 0 1px 2px #000' }} />
            ))}
          </div>
        </div>
      </div>
      <div style={{ marginTop: 30, textAlign: 'center', color: '#fff', fontSize: 22, fontWeight: 'bold', textShadow: '0 2px 4px rgba(0,0,0,0.8)', fontFamily: 'serif' }}>
        {year} Broadcast
      </div>
    </div>
  );
}

function KnobBar({ year, displayAngle, isDragging, onPointerDown, onPointerMove, onPointerUp, era: e }) {
  const progress = (year - 1960) / (2026 - 1960);

  // We use the physical Knob component, passing a pseudo-era to match the current YT colors
  const pseudoEra = {
    accent: e.headerBg,
    text: e.textSecondary,
    font: e.bodyFont,
    knobMaterial: 'metal'
  };

  return (
    <div 
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100,
        background: e.darkMode ? 'rgba(15,15,15,0.92)' : 'rgba(255,255,255,0.92)',
        borderTop: `1px solid ${e.borderColor}`,
        backdropFilter: 'blur(20px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 32,
        padding: '16px 32px',
        boxShadow: '0 -4px 30px rgba(0,0,0,0.1)',
        transition: 'background 0.5s ease',
      }}
    >
      <Link to="/" style={{ fontSize: 13, color: e.textSecondary, textDecoration: 'none', letterSpacing: '0.05em', fontWeight: 600, transition: 'color 0.2s' }} onMouseEnter={ev => ev.currentTarget.style.color = e.headerBg} onMouseLeave={ev => ev.currentTarget.style.color = e.textSecondary}>
        ← Time Machine
      </Link>

      <div style={{ flex: 1, maxWidth: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <div style={{ width: '100%', position: 'relative', height: 4, background: e.darkMode ? '#333' : '#e0e0e0', borderRadius: 2 }}>
          {/* Active track */}
          <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: `${progress * 100}%`, background: e.headerBg, borderRadius: 2, transition: 'width 0.1s linear' }} />
          {/* Thumb */}
          <div style={{
            position: 'absolute', top: '50%', left: `${progress * 100}%`,
            width: 12, height: 12, background: e.headerBg, borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
            boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
            transition: 'left 0.1s linear'
          }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: 11, color: e.textSecondary, fontWeight: 600 }}>
          <span>1960</span>
          <span>2026</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <div style={{ width: 132, height: 132, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <div style={{ transform: 'scale(0.55)' }}>
            <Knob 
              year={year} 
              displayAngle={displayAngle} 
              isDragging={isDragging} 
              onPointerDown={onPointerDown} 
              onPointerMove={onPointerMove} 
              onPointerUp={onPointerUp} 
              era={pseudoEra} 
            />
          </div>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', minWidth: 140 }}>
          <div style={{ fontSize: 26, fontWeight: 800, color: e.headerBg, lineHeight: 1, fontFamily: 'Arial, sans-serif' }}>
            {year}
          </div>
          <div style={{ fontSize: 12, color: e.textSecondary, fontWeight: 500, marginTop: 2 }}>
            {e.name}
          </div>
        </div>
      </div>
    </div>
  );
}
