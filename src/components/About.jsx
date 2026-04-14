import React, { useEffect, useRef, useState } from 'react';
import './About.css';

export default function About() {
  const contentRef = useRef(null);
  const gridRef = useRef(null);
  const beamRef = useRef(null);
  const thinBeamRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // Reveal beams with a timed GSAP tween (used when the cards first intersect).
  const revealBeams = () => {
    const gsap = window.gsap;
    const beam = beamRef.current;
    const thinBeam = thinBeamRef.current;

    if (!beam && !thinBeam) return;

    if (!gsap) {
      if (beam) beam.classList.add('beam-visible');
      if (thinBeam) thinBeam.classList.add('beam-visible');
      return;
    }

    if (beam) beam.style.setProperty('--beam-mask', '0%');
    if (thinBeam) thinBeam.style.setProperty('--beam-mask', '0%');

    if (beam) {
      try {
        gsap.fromTo(
          beam,
          { '--beam-mask': '0%', opacity: 0, filter: 'blur(20px) saturate(120%)' },
          { '--beam-mask': '100%', opacity: 1, filter: 'blur(6px) saturate(165%)', duration: 3.2, ease: 'power3.out' }
        );
      } catch (e) {
        beam.style.setProperty('--beam-mask', '100%');
        beam.style.opacity = '1';
        beam.style.filter = 'blur(6px) saturate(165%)';
      }
    }

    if (thinBeam) {
      if (!thinBeam.dataset.revealed) {
        try {
          gsap.fromTo(
            thinBeam,
            { '--beam-mask': '0%', opacity: 0, filter: 'blur(24px) saturate(110%)' },
            { '--beam-mask': '100%', opacity: 0.95, filter: 'blur(5px) saturate(165%)', duration: 3.0, ease: 'power3.out', delay: 0.08 }
          );
        } catch (e) {
          thinBeam.style.setProperty('--beam-mask', '100%');
          thinBeam.style.opacity = '0.95';
          thinBeam.style.filter = 'blur(5px) saturate(165%)';
        }
        thinBeam.dataset.revealed = 'true';
      }
    }
  };

  // When the About content is in view, toggle the hero blur. Keep observing
  // so the blur is removed when the user scrolls back up.
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const heroEl = typeof document !== 'undefined' ? document.querySelector('.hero') : null;

    const blurObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const isVisible = entry.isIntersecting;
        setVisible(isVisible);
        try {
          if (!heroEl) return;
          if (isVisible) heroEl.classList.add('hero--blurred');
          else heroEl.classList.remove('hero--blurred');
        } catch (e) {}
      });
  }, { threshold: 0.5, rootMargin: '0px 0px -30% 0px' });

    blurObs.observe(el);
    return () => {
      try { if (heroEl) heroEl.classList.remove('hero--blurred'); } catch (e) {}
      blurObs.disconnect();
    };
  }, []);

  // Reveal observer for mission/vision cards — triggers the beam reveal
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll('.mv-card'));
    if (!cards.length) return;

    let beamRevealed = false;
    // Toggle visibility on enter/leave so cards transition off-screen when
    // the user scrolls past them and return when scrolling back up.
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('mv-visible');
          if (!beamRevealed) {
            revealBeams();
            beamRevealed = true;
          }
        } else {
          entry.target.classList.remove('mv-visible');
        }
      });

      // If any card is visible, mark the section so CSS can reveal beams as a
      // reliable fallback when JS tweens fail or run slowly.
      try {
        const anyVisible = cards.some((c) => c.classList.contains('mv-visible'));
        if (anyVisible) section.classList.add('beams-visible');
        else section.classList.remove('beams-visible');
      } catch (e) {}
    }, { threshold: 0.5 });

    cards.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  // Thin-beam early observer so the thin shard starts sooner than the main beam
  useEffect(() => {
    const grid = gridRef.current;
    const thinBeam = thinBeamRef.current;
    if (!grid || !thinBeam) return;

    let thinStarted = false;
    const thinObs = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !thinStarted) {
          const gsap = window.gsap;
          if (!gsap) {
            thinBeam.classList.add('beam-visible');
            thinBeam.dataset.revealed = 'true';
          } else {
            if (!thinBeam.dataset.revealed) {
              thinBeam.style.setProperty('--beam-mask', '0%');
              try {
                gsap.fromTo(thinBeam, { '--beam-mask': '0%', opacity: 0, filter: 'blur(24px) saturate(110%)' }, { '--beam-mask': '100%', opacity: 0.95, filter: 'blur(5px) saturate(165%)', duration: 2.6, ease: 'power3.out' });
              } catch (e) {
                thinBeam.style.setProperty('--beam-mask', '100%');
                thinBeam.style.opacity = '0.95';
                thinBeam.style.filter = 'blur(5px) saturate(165%)';
              }
              thinBeam.dataset.revealed = 'true';
            }
          }
          thinStarted = true;
          observer.disconnect();
        }
      });
    }, { root: null, rootMargin: '360px 0px -80px 0px', threshold: 0 });

    thinObs.observe(grid);
    return () => thinObs.disconnect();
  }, []);

  return (
    <section className="about">
      <div className="about-ring-center" aria-hidden="true" />
      <div className="about-shards" aria-hidden="true">
        <img src="assets/geometric-01.png" alt="shard" className="about-shard about-shard-1" />
        <img src="assets/geometric-02.png" alt="shard" className="about-shard about-shard-2" />
        <img src="assets/geometric-04.png" alt="shard" className="about-shard about-shard-3" />
      </div>

      <div ref={contentRef} className={`about-content ${visible ? 'about-visible' : ''}`}>
        <h2 className="about-heading">Who are we?</h2>
        <p className="about-body">
          We are a collective that creates playful moments of light and colour,
          transforming overlooked urban spaces and invite people to pause,
          interact, and reconnect with their surroundings.
        </p>
      </div>

      <div className="mission-vision-grid" ref={gridRef}>
        {/* decorative light beams positioned inside the grid so they line up with cards */}
        <img aria-hidden="true" src="assets/light-thin.png" className="about-light-beam about-light-beam--thin" ref={thinBeamRef} />
        <img aria-hidden="true" src="assets/light.png" className="about-light-beam" ref={beamRef} />

        <div className="mv-card">
          <h3 className="mv-title">Our Mission</h3>
          <p className="mv-body">
            Our mission is to make cities more playful, human-centred places.
          </p>
          <p className="mv-body">
            Through light, colour, and interactive installations, we transform
            spaces into moments of curiosity and connection.
          </p>
          <p className="mv-body">
            We prioritise sustainable materials and community collaboration in
            everything we create.
          </p>
        </div>
        <div className="mv-card">
          <h3 className="mv-title">Our Vision</h3>
          <p className="mv-body">
            Our vision is a future where cities are not only functional, but
            inspiring places to live, explore, and connect.
          </p>
          <p className="mv-body">
            We imagine urban environments filled with light, colour, and playful
            interventions that transform everyday spaces into shared experiences.
          </p>
        </div>
      </div>
    </section>
  );

}
