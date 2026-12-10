import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import BrandLogo from '../components/ui/BrandLogo';
import { useAppContext } from '../context/AppContext';
import { NAV_LINKS } from '../data/siteConfig';

const NAV_LINK_BASE_CLASS =
  "relative whitespace-nowrap py-2 text-sm font-semibold leading-[1.4] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-[2px] after:h-[2px] after:origin-left after:rounded-[2px] after:bg-brand-green after:transition-transform after:duration-[220ms] after:ease-out after:content-[''] hover:text-brand-primary hover:after:scale-x-100 dark:hover:text-brand-lime dark:after:bg-brand-lime max-lg:block max-lg:py-3 max-lg:text-base max-lg:after:hidden";

function isSectionHashLink(href) {
  return href.startsWith('/#') || href.startsWith('#');
}

function getSectionId(href) {
  return href.replace(/^\/?#/, '');
}

function SunIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 2V4M12 20V22M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M2 12H4M20 12H22M4.93 19.07L6.34 17.66M17.66 6.34L19.07 4.93"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M21 12.79A9 9 0 1 1 11.21 3A7 7 0 0 0 21 12.79Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Header({ activeSection: activeSectionProp }) {
  const location = useLocation();
  const { theme, toggleTheme } = useAppContext();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollSection, setScrollSection] = useState('');

  const navRef = useRef(null);
  const hamburgerRef = useRef(null);

  const isDark = theme === 'dark';
  const themeToggleLabel = isDark
    ? 'Chuyển sang chế độ sáng'
    : 'Chuyển sang chế độ tối';

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 12);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    if (activeSectionProp !== undefined || location.pathname !== '/') {
      return undefined;
    }

    const sections = document.querySelectorAll('main section[id]');
    if (!sections.length) return undefined;

    const updateActiveSection = () => {
      const scrollPos = window.scrollY + 140;
      let currentId = '';

      sections.forEach((section) => {
        if (scrollPos >= section.offsetTop) {
          currentId = section.getAttribute('id') || '';
        }
      });

      setScrollSection(currentId);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, [activeSectionProp, location.pathname]);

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

  const activeSection =
    activeSectionProp !== undefined
      ? activeSectionProp
      : location.pathname === '/'
        ? scrollSection
        : '';
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-30 border-b border-border-subtle/78 backdrop-blur-[16px] transition-[box-shadow,background-color] duration-[250ms] ease-out ${
        isScrolled
          ? 'bg-bg-paper/97 shadow-[0_8px_28px_rgba(18,59,48,0.08)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.38)]'
          : 'bg-bg-cream/94'
      }`}
      id="top"
    >
      <div className="mx-auto flex min-h-20 w-[min(1160px,calc(100%-52px))] items-center justify-between gap-4 py-2 lg:grid lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-7 max-[900px]:min-h-[76px] max-[900px]:w-[min(calc(100%-42px),720px)] max-[620px]:min-h-[68px] max-[620px]:w-[calc(100%-36px)]">
        <BrandLogo variant="header" onClick={closeMenu} />

        <nav
          ref={navRef}
          className={`lg:static lg:visible lg:flex lg:translate-y-0 lg:items-center lg:justify-self-center lg:gap-6 lg:border-b-0 lg:bg-transparent lg:p-0 lg:opacity-100 lg:shadow-none xl:gap-8 max-lg:absolute max-lg:inset-x-0 max-lg:top-[calc(100%+1px)] max-lg:block max-lg:border-b max-lg:border-border-subtle max-lg:bg-bg-cream max-lg:px-[22px] max-lg:shadow-md max-lg:transition-[opacity,transform,visibility] max-lg:duration-200 max-lg:ease-out ${
            isMenuOpen
              ? 'max-lg:visible max-lg:translate-y-0 max-lg:pb-[18px] max-lg:opacity-100'
              : 'max-lg:invisible max-lg:-translate-y-[7px] max-lg:opacity-0'
          }`}
          id="mainNav"
          aria-label="Điều hướng chính"
        >
          <ul className="flex items-center gap-6 xl:gap-8 max-lg:grid max-lg:gap-0">
            {NAV_LINKS.map((item) => {
              const isHashLink = isSectionHashLink(item.href);

              return (
                <li
                  key={item.href}
                  className="max-lg:border-b max-lg:border-border-subtle"
                >
                  {isHashLink ? (
                    <Link
                      to={item.href}
                      className={`${NAV_LINK_BASE_CLASS} ${
                        location.pathname === '/' &&
                        activeSection === getSectionId(item.href)
                          ? 'text-brand-primary after:scale-x-100 dark:text-brand-lime'
                          : 'text-text-secondary after:scale-x-0'
                      }`}
                      onClick={closeMenu}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <NavLink
                      to={item.href}
                      end
                      className={({ isActive }) =>
                        `${NAV_LINK_BASE_CLASS} ${
                          isActive
                            ? 'text-brand-primary after:scale-x-100 dark:text-brand-lime'
                            : 'text-text-secondary after:scale-x-0'
                        }`
                      }
                      onClick={closeMenu}
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            aria-pressed={isDark}
            className="hidden min-h-[44px] w-full cursor-pointer items-center justify-between rounded-sm border border-border-strong bg-bg-paper px-4 py-2.5 text-sm font-semibold leading-[1.4] text-text-primary transition-colors duration-200 hover:border-brand-primary hover:bg-bg-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring dark:hover:border-brand-lime max-lg:mt-[14px] max-lg:flex"
          >
            <span className="flex items-center gap-2.5">
              {isDark ? <SunIcon /> : <MoonIcon />}
              <span>{isDark ? 'Giao diện Tối' : 'Giao diện Sáng'}</span>
            </span>
            <span className="rounded-pill bg-bg-tint px-2.5 py-0.5 text-xs font-bold text-text-primary dark:text-brand-lime">
              {isDark ? 'Đổi sang Sáng' : 'Đổi sang Tối'}
            </span>
          </button>

          <Link
            to="/#lien-he"
            className="hidden min-h-[44px] cursor-pointer items-center justify-center gap-[10px] rounded-sm border border-brand-primary bg-brand-primary px-[18px] text-sm font-bold leading-[1.25] text-text-inverse shadow-[0_8px_20px_rgba(18,59,48,0.14)] transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-soft hover:bg-brand-soft hover:shadow-[0_12px_25px_rgba(18,59,48,0.2)] dark:border-brand-lime dark:bg-brand-lime dark:text-bg-cream dark:hover:border-brand-lime-hover dark:hover:bg-brand-lime-hover max-lg:mt-3 max-lg:flex"
            onClick={closeMenu}
          >
            Nhận tư vấn miễn phí
          </Link>
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            aria-pressed={isDark}
            title={themeToggleLabel}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-bg-paper text-text-primary transition-[background-color,border-color,color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-primary hover:bg-bg-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 dark:hover:border-brand-lime dark:hover:text-brand-lime"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          <Link
            to="/#lien-he"
            className="hidden min-h-[42px] cursor-pointer items-center justify-center gap-[10px] whitespace-nowrap rounded-sm border border-brand-primary bg-brand-primary px-4 text-sm font-bold leading-[1.25] text-text-inverse shadow-[0_8px_20px_rgba(18,59,48,0.14)] transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-soft hover:bg-brand-soft hover:shadow-[0_12px_25px_rgba(18,59,48,0.2)] dark:border-brand-lime dark:bg-brand-lime dark:text-bg-cream dark:hover:border-brand-lime-hover dark:hover:bg-brand-lime-hover lg:inline-flex"
          >
            Nhận tư vấn miễn phí
          </Link>

          <button
            ref={hamburgerRef}
            type="button"
            className="flex h-[42px] w-[42px] cursor-pointer flex-col items-center justify-center gap-[5px] rounded-sm border border-border-strong bg-transparent p-0 lg:hidden"
            id="hamburgerBtn"
            aria-label={
              isMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'
            }
            aria-expanded={isMenuOpen}
            aria-controls="mainNav"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span
              className={`h-[2px] w-[18px] rounded-[2px] bg-brand-primary transition-[transform,opacity] duration-200 ease-out dark:bg-text-primary ${
                isMenuOpen ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`h-[2px] w-[18px] rounded-[2px] bg-brand-primary transition-[transform,opacity] duration-200 ease-out dark:bg-text-primary ${
                isMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`h-[2px] w-[18px] rounded-[2px] bg-brand-primary transition-[transform,opacity] duration-200 ease-out dark:bg-text-primary ${
                isMenuOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
