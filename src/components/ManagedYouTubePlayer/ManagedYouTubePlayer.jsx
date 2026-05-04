import React, { useEffect, useRef } from 'react';

/**
 * Managed YouTube Player component that properly catches API errors (like video unavailable)
 * and safely wraps the official window.YT.Player.
 */
export default function ManagedYouTubePlayer({ videoId, onError, onReady, controls = 1, filter = '' }) {
  const containerRef = useRef(null);
  const onErrorRef = useRef(onError);
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    onErrorRef.current = onError;
    onReadyRef.current = onReady;
  }, [onError, onReady]);

  useEffect(() => {
    if (!videoId) return;
    let player = null;
    let checkInterval = null;

    const init = () => {
      if (!containerRef.current) return;
      // create a throwaway div for YT to replace
      const el = document.createElement('div');
      containerRef.current.appendChild(el);
      
      player = new window.YT.Player(el, {
        width: '100%',
        height: '100%',
        videoId: videoId,
        playerVars: {
          autoplay: 1,
          modestbranding: 1,
          rel: 0,
          origin: window.location.origin,
          disablekb: 1,
          controls: controls,
        },
        events: {
          onError: (e) => {
            onErrorRef.current?.(e.data);
          },
          onReady: (e) => {
             // ensure video plays when ready
             e.target.playVideo();
             onReadyRef.current?.(e);
          }
        }
      });
    };

    if (window.YT && window.YT.Player) {
      init();
    } else {
      checkInterval = setInterval(() => {
        if (window.YT && window.YT.Player) {
          clearInterval(checkInterval);
          init();
        }
      }, 100);
    }

    return () => {
      if (checkInterval) clearInterval(checkInterval);
      if (player && typeof player.destroy === 'function') {
        player.destroy();
      }
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [videoId, controls]);

  return <div ref={containerRef} style={{ width: '100%', height: '100%', filter }} />;
}
