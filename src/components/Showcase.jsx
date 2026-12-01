import { useCallback, useEffect, useRef, useState } from 'react';
import Action from './Action';
import { series } from '../data/site';

const PIN_QUERY = '(min-width: 900px) and (prefers-reduced-motion: no-preference)';
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * Vertical scroll drives a horizontal track that is pinned for the length
 * of the section. Written with direct style updates + rAF so scrolling never
 * triggers React renders (only the active index does).
 */
export default function Showcase({ onExplore }) {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const panelRefs = useRef([]);
  const geometry = useRef({ top: 0, distance: 0, maxX: 0 });
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    const bar = barRef.current;
    if (!section || !track || !viewport) return;

    const media = window.matchMedia(PIN_QUERY);
    let frame = 0;
    const lastIndex = series.length - 1;

    const paint = () => {
      frame = 0;
      if (!media.matches || !geometry.current.maxX) {
        track.style.transform = '';
        if (bar) bar.style.transform = '';
        return;
      }
      const { top, distance, maxX } = geometry.current;
      const progress = clamp((window.scrollY - top) / distance, 0, 1);
      track.style.transform = `translate3d(${-progress * maxX}px, 0, 0)`;
      if (bar) bar.style.transform = `scaleX(${progress})`;

      const index = clamp(Math.round(progress * lastIndex), 0, lastIndex);
      if (index !== activeRef.current) {
        activeRef.current = index;
        setActive(index);
      }
    };

    const requestPaint = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const measure = () => {
      if (!media.matches) {
        section.style.height = '';
        track.style.transform = '';
        if (bar) bar.style.transform = '';
        return;
      }
      const maxX = Math.max(0, track.scrollWidth - viewport.clientWidth);
      section.style.height = `${window.innerHeight + maxX}px`;
      geometry.current = {
        top: section.getBoundingClientRect().top + window.scrollY,
        distance: Math.max(1, section.offsetHeight - window.innerHeight),
        maxX,
      };
      paint();
    };

    const onScroll = () => {
      const { top, distance } = geometry.current;
      const y = window.scrollY;
      if (y + window.innerHeight < top - 200 || y > top + distance + window.innerHeight + 200) {
        return;
      }
      requestPaint();
    };

    // On touch layouts the track scrolls horizontally instead of being pinned.
    const onTrackScroll = () => {
      if (media.matches || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const centre = viewport.scrollLeft + viewport.clientWidth / 2;
        let closest = 0;
        let best = Infinity;
        panelRefs.current.forEach((panel, index) => {
          if (!panel) return;
          const distance = Math.abs(panel.offsetLeft + panel.offsetWidth / 2 - centre);
          if (distance < best) {
            best = distance;
            closest = index;
          }
        });
        if (closest !== activeRef.current) {
          activeRef.current = closest;
          setActive(closest);
        }
      });
    };

    measure();
    requestPaint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    media.addEventListener('change', measure);
    viewport.addEventListener('scroll', onTrackScroll, { passive: true });

    const resizeObserver = new ResizeObserver(() => measure());
    resizeObserver.observe(track);
    if (document.fonts?.ready) document.fonts.ready.then(measure).catch(() => {});

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      media.removeEventListener('change', measure);
      viewport.removeEventListener('scroll', onTrackScroll);
      resizeObserver.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = useCallback((index) => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia(PIN_QUERY).matches) {
      const { top, distance } = geometry.current;
      window.scrollTo({ top: top + (distance * index) / (series.length - 1) + 2, behavior: 'smooth' });
    } else {
      panelRefs.current[index]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, []);

  return (
    <section
      className="showcase"
      id="series"
      aria-labelledby="showcase-title"
      ref={sectionRef}
      data-active={active}
    >
      <div className="showcase__pin">
        <div className="showcase__head container">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Our series
            </p>
            <h2 className="showcase__title" id="showcase-title">
              Made to move.{' '}<br />Built to last.
            </h2>
          </div>
          <div className="showcase__hint" aria-hidden="true">
            <span className="showcase__hint-desktop">Scroll</span>
            <span className="showcase__hint-mobile">Swipe</span>
            <span className="showcase__hint-line">
              <span />
            </span>
          </div>
        </div>

        <div className="showcase__viewport" ref={viewportRef}>
          <div className="showcase__track" ref={trackRef}>
            {series.map((item, index) => (
              <article
                className={`panel ${item.ink !== '#141311' ? 'panel--dark' : ''}`}
                key={item.id}
                style={{
                  '--panel-bg': item.color,
                  '--panel-fg': item.ink,
                }}
                ref={(node) => {
                  panelRefs.current[index] = node;
                }}
                aria-label={`${item.kicker}, series ${item.index} of 0${series.length}`}
              >
                <div className="panel__body">
                  <div className="panel__top">
                    <span className="panel__index">{item.index} / 0{series.length}</span>
                    <span className="panel__kicker">{item.kicker}</span>
                  </div>

                  <div className="panel__content">
                    <h3 className="panel__title">{item.title}</h3>
                    <p className="panel__desc">{item.description}</p>
                  </div>

                  <div className="panel__cta">
                    <Action
                      onClick={() => onExplore(item.filter)}
                      variant={item.ink === '#141311' ? 'dark' : 'light'}
                      size="sm"
                    >
                      {item.cta}
                    </Action>
                  </div>
                </div>

                <div className="panel__media">
                  <span className="panel__rail" aria-hidden="true">
                    <span />
                  </span>
                  <img
                    src={item.image}
                    srcSet={`${item.imageSmall} 700w, ${item.image} 1024w`}
                    sizes="(min-width: 1200px) 540px, 46vw"
                    width="1024"
                    height="1024"
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="showcase__foot container">
          <div className="showcase__steps" aria-label="Series navigation">
            {series.map((item, index) => (
              <button
                type="button"
                key={item.id}
                className={`showcase__step ${active === index ? 'is-active' : ''}`}
                onClick={() => goTo(index)}
                aria-label={`${item.index} — ${item.kicker}`}
                aria-current={active === index ? 'true' : undefined}
              >
                <span>{item.index}</span>
                <span className="showcase__step-name">{item.kicker}</span>
              </button>
            ))}
          </div>
          <div className="showcase__rail" aria-hidden="true">
            <span className="showcase__bar" ref={barRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
