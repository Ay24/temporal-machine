import React, { useRef, useEffect } from 'react';

/**
 * Full-screen YouTube video background.
 * The #yt-player div is the mounting point for the IFrame API.
 */
export default function VideoLayer() {
  return (
    <div
      className="fixed inset-0 w-full h-full overflow-hidden"
      style={{ zIndex: 0 }}
    >
      {/* YouTube player container */}
      <div
        id="yt-player"
        className="absolute"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          // Force 16:9 that always covers viewport
          width: 'max(100vw, 177.78vh)',
          height: 'max(56.25vw, 100vh)',
          pointerEvents: 'none',
        }}
      />

      {/* Black gradient vignette — keeps edges dark for text legibility */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(
              ellipse 80% 80% at 50% 50%,
              transparent 30%,
              rgba(0,0,0,0.55) 100%
            )
          `,
          zIndex: 2,
        }}
      />

      {/* Bottom dark gradient — ensures knob/overlay area is readable */}
      <div
        className="absolute bottom-0 left-0 right-0 h-2/3 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%)',
          zIndex: 3,
        }}
      />

    </div>
  );
}
