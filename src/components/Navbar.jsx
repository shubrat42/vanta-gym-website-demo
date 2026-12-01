import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import Action from './Action';
import { ArrowIcon } from './Icons';

const links = [
  { href: '#equipment', label: 'Equipment' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const frame = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        setScrolled(window.scrollY > 24);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1021px)');
    const onChange = () => {
      if (media.matches) setMenuOpen(false);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
    <header className={`site-header ${scrolled || menuOpen ? 'is-scrolled' : ''}`}>
      <div className="container nav">
        <Logo onClick={() => setMenuOpen(false)} />

        <nav className="nav__links" aria-label="Primary">
          {links.map((link) => (
            <a className="nav__link" key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="nav__catalog" href="#equipment">
            Catalog
            <span className="nav__catalog-icon" aria-hidden="true">
              <ArrowIcon size={13} />
            </span>
          </a>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        hidden={!menuOpen}
      >
        <nav className="mobile-menu__nav" aria-label="Mobile">
          {links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-menu__link"
              style={{ '--menu-delay': `${80 + index * 60}ms` }}
              onClick={() => setMenuOpen(false)}
            >
              <span className="mobile-menu__index">0{index + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <Action href="#contact" variant="sand" onClick={() => setMenuOpen(false)}>
            Start a project
          </Action>
          <div className="mobile-menu__meta">
            <a href="mailto:hello@vantafit.com">hello@vantafit.com</a>
            <a href="tel:+15125550148">+1 (512) 555-0148</a>
          </div>
        </div>
      </div>
    </>
  );
}
