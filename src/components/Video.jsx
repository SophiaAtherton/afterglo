import './Video.css';
import React, { useEffect, useRef } from 'react';

export default function Video() {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const canvas = document.createElement('canvas');

    const captureFrameFromSrcAt = (src, time) => new Promise((resolve) => {
      try {
        const tmp = document.createElement('video');
        tmp.muted = true;
        tmp.preload = 'auto';
        tmp.crossOrigin = 'anonymous';
        tmp.src = src;

        const cleanupTmp = () => {
          try { tmp.removeEventListener('loadedmetadata', onTmpLoaded); tmp.removeEventListener('seeked', onTmpSeeked); } catch (e) {}
          try { tmp.src = ''; } catch (e) {}
        };

        const onTmpLoaded = () => {
          try { tmp.currentTime = Math.min(time, tmp.duration || time); } catch (e) { /* ignore */ }
        };

        const onTmpSeeked = () => {
          try {
            const width = tmp.videoWidth || 1280;
            const height = tmp.videoHeight || Math.round((width * 9) / 16);
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(tmp, 0, 0, width, height);
            const data = canvas.toDataURL('image/png');
            cleanupTmp();
            resolve(data);
          } catch (e) {
            cleanupTmp();
            resolve(null);
          }
        };

        tmp.addEventListener('loadedmetadata', onTmpLoaded);
        tmp.addEventListener('seeked', onTmpSeeked);

        if (tmp.readyState >= 1) {
          try { tmp.currentTime = Math.min(time, tmp.duration || time); } catch (e) {}
        }
      } catch (e) { resolve(null); }
    });

    const onLoaded = async () => {
      try {
        const target = v.duration && v.duration > 33 ? 33 : Math.min(1, Math.floor(v.duration / 2) || 0);
        const src = v.currentSrc || (v.querySelector && (v.querySelector('source')?.src)) || v.src;
        if (!src) return;
        const data = await captureFrameFromSrcAt(src, target);
        if (data) v.setAttribute('poster', data);
      } catch (e) {}
    };

    v.addEventListener('loadedmetadata', onLoaded);

    return () => {
      try { v.removeEventListener('loadedmetadata', onLoaded); } catch (e) {}
    };
  }, []);

  return (
    <section className="video-section panel" id="video">
      <div className="video-wrap">
          {/* decorative blurred shards behind the video */}
          <img src="/assets/geometric-04.png" alt="" aria-hidden="true" className="video-shard video-shard--tl shard-blur" />
          <img src="/assets/geometric-07.png" alt="" aria-hidden="true" className="video-shard video-shard--br shard-blur" />
        <video
          ref={videoRef}
          className="video-el"
          controls
          preload="metadata"
          poster="/assets/placeholder.png"
          aria-label="Afterglo project video"
        >
          <source src="/assets/design-for-play-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
}
