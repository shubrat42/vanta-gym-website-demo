import Reveal from './Reveal';

export default function Intro() {
  return (
    <section className="intro" id="about" aria-labelledby="intro-title">
      <div className="container">
        <div className="intro__top">
          <Reveal className="eyebrow eyebrow--ink intro__eyebrow" as="p">
            <span className="eyebrow-dot" aria-hidden="true" />
            The Vanta standard
          </Reveal>

          <Reveal as="h2" className="intro__title" id="intro-title" delay={60}>
            Precision is not a feature. It is the foundation.
          </Reveal>

          <Reveal as="div" className="intro__aside" delay={140}>
            <p>
              We build equipment and spaces around a simple idea: the best gym is the one
              that gets out of the member&rsquo;s way. Every weld, pad and pivot is judged on
              how it feels in the middle of a working set.
            </p>
            <p className="intro__aside-note">
              Vanta designs and supplies complete commercial facilities — equipment,
              layout, installation and long-term care.
            </p>
          </Reveal>
        </div>

        <Reveal className="intro__media" delay={120}>
          <img
            src="/images/intro-1568.webp"
            srcSet="/images/intro-700.webp 700w, /images/intro-1100.webp 1100w, /images/intro-1568.webp 1568w"
            sizes="(min-width: 1440px) 1312px, calc(100vw - 40px)"
            width="1568"
            height="672"
            alt="Premium open gym floor with rows of black strength machines and floor-to-ceiling windows"
            loading="lazy"
            decoding="async"
          />
          <div className="intro__badge">
            <span className="intro__badge-label">Built in</span>
            <span className="intro__badge-value">Austin, TX</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
