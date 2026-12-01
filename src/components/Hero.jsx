import { useEffect, useRef } from 'react';
import Action from './Action';

export default function Hero() {
  const mediaRef = useRef(null);
  const frame = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onScroll = () => {
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        const y = Math.min(window.scrollY, window.innerHeight);
        if (mediaRef.current) {
          mediaRef.current.style.transform = `translate3d(0, ${y * 0.16}px, 0)`;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__media" ref={mediaRef}>
        <picture>
          <source
            media="(max-width: 700px)"
            srcSet="/images/cat-cardio-560.webp 560w, /images/cat-cardio.webp 880w"
            sizes="100vw"
          />
          <img
            src="/images/hero-1392.webp"
            srcSet="/images/hero-640.webp 640w, /images/hero-960.webp 960w, /images/hero-1392.webp 1392w"
            sizes="100vw"
            width="1392"
            height="752"
            alt="Athlete gripping a loaded barbell in a dark commercial gym, machines receding into the background"
            fetchpriority="high"
            decoding="async"
          />
        </picture>
      </div>
      <div className="hero__veil" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__tag">
            <span className="hero__tag-dot" aria-hidden="true" />
            New — Vanta Catalog 2026
          </p>

          <h1 className="hero__title" id="hero-title">
            <span className="hero__line">
              <span>Built for the </span>
            </span>
            <span className="hero__line">
              <span>uncompromising</span>
            </span>
          </h1>

          <p className="hero__copy">
            Commercial-grade equipment and complete gym environments for facilities that
            refuse the ordinary. Designed in detail, built to be used hard.
          </p>

          <div className="hero__actions">
            <Action href="#equipment" variant="sand">
              Explore equipment
            </Action>
            <Action href="#contact" variant="ghost">
              Contact us
            </Action>
          </div>
        </div>

        <div className="hero__foot">
          <p className="hero__meta">
            Austin, TX
            <span aria-hidden="true">/</span>
            Commercial fitness systems
          </p>
          <a className="hero__scroll" href="#about">
            <span>Scroll to explore</span>
            <span className="hero__scroll-line" aria-hidden="true">
              <span />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
