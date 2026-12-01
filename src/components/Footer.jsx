import Logo from './Logo';
import { ArrowUpRight } from './Icons';

const explore = [
  { href: '#equipment', label: 'Equipment' },
  { href: '#series', label: 'Series' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
];

const services = ['Gym setup', 'Installation', 'Consultation', 'Maintenance'];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__statement">
          <span>Built to outlast </span>
          <span>the hype.</span>
        </div>

        <div className="footer__grid">
          <div className="footer__brand">
            <Logo />
            <p>
              Commercial fitness equipment and complete gym environments. Designed in
              Austin, built for facilities that take training seriously.
            </p>
            <div className="footer__socials">
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="VANTA on Instagram (placeholder link)">
                Instagram <ArrowUpRight size={11} />
              </a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="VANTA on LinkedIn (placeholder link)">
                LinkedIn <ArrowUpRight size={11} />
              </a>
              <a href="https://www.youtube.com" target="_blank" rel="noreferrer" aria-label="VANTA on YouTube (placeholder link)">
                YouTube <ArrowUpRight size={11} />
              </a>
            </div>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <p className="footer__heading">Explore</p>
            {explore.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer__col">
            <p className="footer__heading">Services</p>
            {services.map((service) => (
              <a key={service} href="#services">
                {service}
              </a>
            ))}
          </div>

          <div className="footer__col footer__col--contact">
            <p className="footer__heading">Contact</p>
            <a href="mailto:hello@vantafit.com">hello@vantafit.com</a>
            <a href="tel:+15125550148">+1 (512) 555-0148</a>
            <p className="footer__address">
              1420 Foundry Ave, Suite 300
              <br />
              Austin, TX 78754
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Vanta Fitness Systems. All rights reserved.</p>
          <div className="footer__legal">
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
            <a className="footer__top" href="#top">
              Back to top <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
