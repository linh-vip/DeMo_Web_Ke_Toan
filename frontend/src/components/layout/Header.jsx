import { useEffect, useRef, useState } from 'react';
import LogoMK from '../../assets/icons/LogoMK';
import { NAV_LINKS, SITE_CONFIG } from '../../data/siteConfig';
import './Header.css';

export default function Header({ activeSection = '' }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navRef = useRef(null);
  const hamburgerRef = useRef(null);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 12);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        hamburgerRef.current?.focus();
      }
    };

    const handleClickOutside = (event) => {
      if (
        navRef.current &&
        hamburgerRef.current &&
        !navRef.current.contains(event.target) &&
        !hamburgerRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClickOutside);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`site-header${isScrolled ? ' is-scrolled' : ''}`}
      id="top"
    >
      <div className="container header-inner">
        <a
          href="#top"
          className="brand-logo"
          aria-label="Trang chủ Kế toán Thuế MK"
        >
          <span className="brand-icon-wrap" aria-hidden="true">
            <LogoMK className="brand-icon" />
          </span>
          <span className="brand-text">
            <strong>{SITE_CONFIG.brandName}</strong>
            <small>{SITE_CONFIG.brandTagline}</small>
          </span>
        </a>

        <nav
          ref={navRef}
          className={`main-nav${isMenuOpen ? ' is-open' : ''}`}
          id="mainNav"
          aria-label="Điều hướng chính"
        >
          <ul className="nav-list">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`nav-link${isActive ? ' is-active' : ''}`}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#lien-he"
            className="btn btn-primary nav-cta-mobile"
            onClick={closeMenu}
          >
            Nhận tư vấn miễn phí
          </a>
        </nav>

        <div className="header-actions">
          <a href="#lien-he" className="btn btn-primary header-cta">
            Nhận tư vấn miễn phí
          </a>
          <button
            ref={hamburgerRef}
            type="button"
            className={`hamburger-btn${isMenuOpen ? ' is-open' : ''}`}
            id="hamburgerBtn"
            aria-label={
              isMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'
            }
            aria-expanded={isMenuOpen}
            aria-controls="mainNav"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
        </div>
      </div>
    </header>
  );
}
