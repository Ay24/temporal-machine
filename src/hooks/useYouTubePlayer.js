import { useEffect, useRef, useCallback } from 'react';

const FADE_STEPS = 20;
const FADE_INTERVAL_MS = 25; // 500ms total fade

/**
 * Manages the YouTube IFrame Player lifecycle.
 * Returns player controls and loading state.
 */
export function useYouTubePlayer({ containerId = 'yt-player', onReady, onStateChange, onVideoError } = {}) {
  const playerRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const currentVolumeRef = useRef(0);
  const targetVolumeRef = useRef(70);
  const isReadyRef = useRef(false);
  const pendingVideoRef = useRef(null);

  const callbacksRef = useRef({ onReady, onStateChange, onVideoError });
  useEffect(() => {
    callbacksRef.current = { onReady, onStateChange, onVideoError };
  }, [onReady, onStateChange, onVideoError]);

  // Load IFrame API script (idempotent)
  useEffect(() => {
    // The API is already loaded via index.html script tag.
    // We just wait for the YT global to become available.
    let attempts = 0;
    const check = setInterval(() => {
      attempts++;
      if (window.YT && window.YT.Player) {
        clearInterval(check);
        initPlayer();
      }
      if (attempts > 100) clearInterval(check); // give up after 10s
    }, 100);

    return () => clearInterval(check);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function initPlayer() {
    if (playerRef.current) return;
    playerRef.current = new window.YT.Player(containerId, {
      height: '100%',
      width: '100%',
      videoId: '',
      playerVars: {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        modestbranding: 1,
        rel: 0,
        showinfo: 0,
        iv_load_policy: 3,
        fs: 0,
        playsinline: 1,
        mute: 1, // start muted to bypass autoplay policy
        enablejsapi: 1,
        origin: window.location.origin,
      },
      events: {
        onReady: (e) => {
          isReadyRef.current = true;
          e.target.setVolume(0);
          currentVolumeRef.current = 0;
          if (pendingVideoRef.current) {
            const { videoId, startTime } = pendingVideoRef.current;
            pendingVideoRef.current = null;
            loadVideo(videoId, startTime);
          }
          callbacksRef.current.onReady?.(e);
        },
        onStateChange: (e) => {
          // YT.PlayerState.BUFFERING = 3, PLAYING = 1
          if (e.data === 1) {
            // Video is playing — fade in volume
            fadeVolumeTo(targetVolumeRef.current);
          }
          callbacksRef.current.onStateChange?.(e);
        },
        onError: (e) => {
          // Error codes: 100=not found, 101/150=not embeddable
          callbacksRef.current.onVideoError?.(e.data);
        },
      },
    });
  }

  const clearFadeTimer = useCallback(() => {
    if (fadeTimerRef.current) {
      clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const fadeVolumeTo = useCallback((targetVol) => {
    clearFadeTimer();
    if (!playerRef.current || !isReadyRef.current) return;
    const startVol = currentVolumeRef.current;
    const step = (targetVol - startVol) / FADE_STEPS;
    let ticks = 0;
    fadeTimerRef.current = setInterval(() => {
      ticks++;
      const newVol = Math.max(0, Math.min(100, startVol + step * ticks));
      currentVolumeRef.current = newVol;
      try { playerRef.current.setVolume(newVol); } catch (_) {}
      if (ticks >= FADE_STEPS) clearFadeTimer();
    }, FADE_INTERVAL_MS);
  }, [clearFadeTimer]);

  const fadeOut = useCallback(() => {
    return new Promise((resolve) => {
      clearFadeTimer();
      if (!playerRef.current || !isReadyRef.current) { resolve(); return; }
      const startVol = currentVolumeRef.current;
      const step = startVol / FADE_STEPS;
      let ticks = 0;
      fadeTimerRef.current = setInterval(() => {
        ticks++;
        const newVol = Math.max(0, startVol - step * ticks);
        currentVolumeRef.current = newVol;
        try { playerRef.current.setVolume(newVol); } catch (_) {}
        if (ticks >= FADE_STEPS) {
          clearFadeTimer();
          resolve();
        }
      }, FADE_INTERVAL_MS);
    });
  }, [clearFadeTimer]);

  const loadVideo = useCallback(async (videoId, startTime = 0) => {
    if (!videoId) return;
    if (!isReadyRef.current || !playerRef.current) {
      pendingVideoRef.current = { videoId, startTime };
      return;
    }
    // Fade out current, then load new
    await fadeOut();
    try {
      playerRef.current.loadVideoById({ videoId, startSeconds: startTime });
    } catch (_) {}
    // Volume fades in on onStateChange → playing
  }, [fadeOut]);

  const unmute = useCallback(() => {
    targetVolumeRef.current = 70;
    if (isReadyRef.current && playerRef.current) {
      try {
        playerRef.current.unMute();
        playerRef.current.setVolume(70);
        // playVideo() is required after mute:1 autoplay workaround
        playerRef.current.playVideo();
      } catch (_) {}
      currentVolumeRef.current = 70;
      fadeVolumeTo(70);
    }
  }, [fadeVolumeTo]);

  const setVolume = useCallback((vol) => {
    targetVolumeRef.current = vol;
    if (isReadyRef.current && playerRef.current) {
      try { playerRef.current.setVolume(vol); } catch (_) {}
      currentVolumeRef.current = vol;
    }
  }, []);

  return { loadVideo, unmute, setVolume, playerRef, isReadyRef };
}
