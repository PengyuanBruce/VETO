import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { storeUrl } from '../../data/company.js';

const NAV = [
  { to: '/products', label: 'Products' },
  { to: '/capabilities', label: 'Capabilities' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/about', label: 'Company' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const overlay = isHome && !scrolled;
  const headerClass = [
    'site-header',
    overlay ? 'site-header--overlay' : '',
    scrolled ? 'site-header--compact site-header--solid' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header className={headerClass} data-component="site-header">
        <div className="container header-inner">
          <Link to="/" className="wordmark" aria-label="VETO home">
            VETO
            <span>DISPLAY MFG.</span>
          </Link>

          <nav className="nav" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <a
              className="btn btn--primary"
              href={storeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get a quote
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="mobile-nav" data-component="mobile-navigation">
          <div className="mobile-nav__top">
            <span className="wordmark" style={{ color: 'var(--color-on-dark)' }}>
              VETO
            </span>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              style={{ color: 'var(--color-on-dark)' }}
            >
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
          <nav className="mobile-nav__links" aria-label="Mobile">
            <Link className="mobile-nav__link" to="/">
              Home
            </Link>
            {NAV.map((item) => (
              <Link key={item.to} className="mobile-nav__link" to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mobile-nav__cta">
            <a
              className="btn btn--primary"
              href={storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ width: '100%', justifyContent: 'space-between' }}
            >
              Get a quote on Alibaba
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
