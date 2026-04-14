import { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import './Intro.css';

// Use the geometric images placed in the repo root `/assets/` folder.
const IMAGE_POOL = [
  '/assets/geometric-01.png',
  '/assets/geometric-02.png',
    '/assets/geometric-03.png',
  '/assets/geometric-04.png',
  '/assets/geometric-06.png',
  '/assets/geometric-07.png',
  '/assets/geometric-08.png',
];

const SHARDS = [
  { id: 1,  cx: 50,  cy: 50,  tx: -42, ty: -38, rot: 15,  size: '2xl', color: 'warm' },
  { id: 2,  cx: 50,  cy: 50,  tx: 38,  ty: -35, rot: -25, size: 'md',  color: 'pink' },
  { id: 3,  cx: 50,  cy: 50,  tx: -30, ty: 40,  rot: 40,  size: 'sm',  color: 'purple' },
  { id: 4,  cx: 50,  cy: 50,  tx: 44,  ty: 36,  rot: -10, size: 'lg',  color: 'warm' },
  { id: 5,  cx: 50,  cy: 50,  tx: -15, ty: -48, rot: 55,  size: 'sm',  color: 'pink' },
  { id: 6,  cx: 50,  cy: 50,  tx: 20,  ty: 48,  rot: -45, size: 'md',  color: 'purple' },
  { id: 7,  cx: 50,  cy: 50,  tx: -48, ty: 12,  rot: 30,  size: 'md',  color: 'warm' },
  { id: 8,  cx: 50,  cy: 50,  tx: 48,  ty: -12, rot: -60, size: 'sm',  color: 'pink' },
  { id: 9,  cx: 50,  cy: 50,  tx: 10,  ty: -42, rot: 70,  size: 'xl',  color: 'purple' },
  { id: 10, cx: 50,  cy: 50,  tx: -38, ty: -20, rot: -35, size: 'sm',  color: 'warm' },
  { id: 11, cx: 50,  cy: 50,  tx: 30,  ty: 20,  rot: 20,  size: 'lg',  color: 'pink' },
  { id: 12, cx: 50,  cy: 50,  tx: -10, ty: 44,  rot: -15, size: 'sm',  color: 'purple' },
  { id: 13, cx: 50,  cy: 50,  tx: 42,  ty: -28, rot: 50,  size: 'md',  color: 'warm' },
  { id: 14, cx: 50,  cy: 50,  tx: -44, ty: 30,  rot: -70, size: 'lg',  color: 'pink' },
  { id: 15, cx: 50,  cy: 50,  tx: 8,   ty: 46,  rot: 10,  size: 'md',  color: 'purple' },
  { id: 16, cx: 50,  cy: 50,  tx: -20, ty: -44, rot: -50, size: 'xl',  color: 'warm' },
];

export default function Intro({ onDone }) {
  const [phase, setPhase] = useState('idle'); // idle -> logo -> explode -> done
  const scrollIntervalRef = useRef(null);
  const shardHostRef = useRef(null);
  const [shardMount, setShardMount] = useState(null); // mount point inside shadow root

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('logo'), 600);
    const t2 = setTimeout(() => setPhase('explode'), 2000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // Create a Shadow Root for the shards container so the intro shards' CSS
  // and markup are isolated from global stylesheet changes.
  useEffect(() => {
    if (shardHostRef.current && !shardMount) {
      try {
        const host = shardHostRef.current;
        const sr = host.attachShadow({ mode: 'open' });
        // link the intro CSS into the shadow root so styles are self-contained
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'src/components/Intro.css';
        sr.appendChild(link);
        const mount = document.createElement('div');
        // give the mount the same base class so CSS in the shadow root
        // can target it the same way as the original stylesheet expects
        mount.className = `shards-container`;
        sr.appendChild(mount);
        setShardMount(mount);
      } catch (e) {
        // fallback: if Shadow DOM isn't available just render normally
        setShardMount(null);
      }
    }
  }, [shardHostRef, shardMount]);

  // Mirror the phase class into the shadow mount so internal styles like
  // `.shards-exploded .shard` will work inside the shadow root.
  useEffect(() => {
    if (shardMount) {
      try {
        if (phase === 'explode' || phase === 'done') {
          shardMount.classList.add('shards-exploded');
        } else {
          shardMount.classList.remove('shards-exploded');
        }
      } catch (e) {}
    }
  }, [phase, shardMount]);

  // When the Intro mounts, mark the document as intro-active so the main
  // content can be kept underneath as an overlay (no layout scrolling).
  useEffect(() => {
    try { document.documentElement.classList.add('intro-active'); } catch (e) {}
    return () => { try { document.documentElement.classList.remove('intro-active'); } catch (e) {} };
  }, []);

  const handleSwipeOrClick = () => {
    if (phase === 'explode') {
      // Lock scroll and clamp the main site so the overlay can animate
      // away while the page underneath is fixed and not scrollable.
      // This ensures the reveal animation always exposes the top of the
      // main site (hero) and ignores further user scroll input until we
      // explicitly release the lock.
      try { document.documentElement.classList.add('no-scroll'); } catch (e) {}
      try { document.documentElement.classList.add('intro-revealing'); } catch (e) {}
      // also ensure the main-site gets an explicit locked class so it
      // remains fixed even if html.intro-active is toggled briefly.
      try { document.querySelector('.main-site')?.classList.add('main-site-locked'); } catch (e) {}
      // start an aggressive top-lock (will be cleared after transition)
      if (scrollIntervalRef.current == null) {
        let tries = 0;
        scrollIntervalRef.current = setInterval(() => {
          try { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch (er) {}
          tries += 1;
          if (tries > 12 && scrollIntervalRef.current) {
            clearInterval(scrollIntervalRef.current);
            scrollIntervalRef.current = null;
          }
        }, 40);
      }

      setPhase('done');
      // After the intro exit animation completes, reveal main and keep the
      // viewport locked at the top until the main site is visually stable.
      // We also run a short scrollIntoView retry loop to make extra sure the
      // hero is at the top of the viewport. Finally, we release the lock.
      setTimeout(() => {
        onDone && onDone();
        try { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch (er) {}

        // run a tiny retry loop to ensure #hero is scrolled to start across
        // timing differences in browsers / layout. This is non-animated.
        const ensureHeroTop = () => {
          try {
            const hero = document.getElementById('hero');
            if (hero) hero.scrollIntoView({ behavior: 'auto', block: 'start' });
            else window.scrollTo(0, 0);
          } catch (e) {}
        };
        ensureHeroTop();
        setTimeout(ensureHeroTop, 50);
        setTimeout(ensureHeroTop, 150);

        // clear any ongoing interval after a short pause and then release locks
        setTimeout(() => {
          if (scrollIntervalRef.current) { clearInterval(scrollIntervalRef.current); scrollIntervalRef.current = null; }
          try { document.documentElement.classList.remove('no-scroll'); } catch (e) {}
          try { document.documentElement.classList.remove('intro-revealing'); } catch (e) {}
          try { document.querySelector('.main-site')?.classList.remove('main-site-locked'); } catch (e) {}
          // also ensure the intro-active overlay marker is removed so the
          // main-site can resume normal layout/scrolling.
          try { document.documentElement.classList.remove('intro-active'); } catch (e) {}
        }, 500);
      }, 800);
    }
  };

  useEffect(() => {
    let startY = 0;
    const onTouchStart = (e) => { startY = e.touches[0].clientY; };
    const onTouchEnd = (e) => {
      if (e.changedTouches[0].clientY < startY - 40) {
        // Immediately force the viewport to the top of the page so the main
        // index starts at the top instead of jumping elsewhere.
        try { document.documentElement.classList.add('no-scroll'); } catch (er) {}
        try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (er) {}
        handleSwipeOrClick();
      }
    };
    const onWheel = (e) => {
      // If the intro is visible and user scrolls down, force the viewport to
      // the top of the index immediately, lock scrolling, and trigger the
      // intro exit. This hardcodes the start position to the top of the page.
      if (phase === 'explode' && e.deltaY > 30) {
        e.preventDefault();
        try { document.documentElement.classList.add('no-scroll'); } catch (er) {}
        try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (er) {}
        handleSwipeOrClick();
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    // wheel needs passive: false so we can preventDefault during the intro
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('wheel', onWheel);
    };
  }, [phase]);

    // prepare JSX for shards so we can either portal into shadow root or
    // render inline if shadow DOM wasn't available
    const shardsJsx = (
      <>
        {SHARDS.map((s) => {
          const imgSrc = s.src || IMAGE_POOL[(s.id - 1) % IMAGE_POOL.length];
          const isBlur = !!s.blur || s.color === 'blur';
          const colorName = isBlur ? (s.baseColor || 'warm') : s.color;
          const blurClass = isBlur ? ` shard-blur shard-${colorName}-blur` : '';
          return (
            <span
              key={s.id}
              className={`shard shard-${colorName} shard-${s.size}${blurClass}`}
              style={{
                '--tx': `${s.tx}vw`,
                '--ty': `${s.ty}vh`,
                '--rot': `${s.rot}deg`,
                '--delay': `${(s.id * 0.05).toFixed(2)}s`,
              }}
            >
              <img src={imgSrc} alt={`shard-${s.id}`} />
              <span className="shard-overlay" aria-hidden="true" />
            </span>
          );
        })}
      </>
    );

    return (
      <div
        className={`intro-root ${phase === 'done' ? 'intro-exit' : ''}`}
        onClick={handleSwipeOrClick}
      >
        <div className="intro-bg-glow" />

        {/* Shards host: this element will get a shadow root and the shards
            will be rendered inside it so they're immune to outside CSS. */}
        <div ref={shardHostRef} className={`shards-container ${phase === 'explode' || phase === 'done' ? 'shards-exploded' : ''}`} />
        {/* If a shadow mount was created, portal the shards into it; otherwise
            render them inline as a fallback. */}
        {shardMount ? createPortal(shardsJsx, shardMount) : shardsJsx}

        {/* Logo */}
        <div className={`intro-logo-wrap ${phase === 'logo' || phase === 'explode' ? 'logo-visible' : ''}`}>
          <img
            src="https://cdn.codia.ai/figma/Zv3QMnQHTS2c1JRkM2S14Z/img-3de2e2aa8f669c62.png"
            alt="Afterglo"
            className="intro-logo-img"
          />
          <p className="intro-collective">C O L L E C T I V E</p>
        </div>

        {/* Scroll hint */}
        <div className={`intro-scroll-hint ${phase === 'explode' ? 'hint-visible' : ''}`}>
          <span>Scroll to learn</span>
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
            <path d="M8 2L8 22M8 22L2 16M8 22L14 16" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    );
}
