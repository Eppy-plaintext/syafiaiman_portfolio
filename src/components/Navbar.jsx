import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile.js';
import { CloseIcon, GitHubIcon, MenuIcon } from './Icons.jsx';
import IconLink from './IconLink.jsx';
import ResumeButton from './ResumeButton.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

function Navbar({ theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 1100px)').matches);
  const [activeSection, setActiveSection] = useState('');
  const menuButtonRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1100px)');
    const handleResize = ({ matches }) => {
      setIsMobile(matches);
      if (!matches) setIsOpen(false);
    };
    media.addEventListener('change', handleResize);
    return () => media.removeEventListener('change', handleResize);
  }, []);

  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section[id]')];
    let frame;
    const syncSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = (document.querySelector('.site-header')?.getBoundingClientRect().height || 0) + 120;
        const current = sections.filter((section) => section.getBoundingClientRect().top <= marker).at(-1);
        setActiveSection(current ? `#${current.id}` : '');
      });
    };
    syncSection();
    window.addEventListener('scroll', syncSection, { passive: true });
    window.addEventListener('resize', syncSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', syncSection);
      window.removeEventListener('resize', syncSection);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-open', isOpen);
    return () => document.body.classList.remove('nav-open');
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const frame = requestAnimationFrame(() => panelRef.current?.querySelector('a')?.focus());
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
      }
      if (event.key !== 'Tab') return;
      const controls = [menuButtonRef.current, ...panelRef.current.querySelectorAll('a[href], button:not(:disabled)')];
      const first = controls[0];
      const last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);
  const visitSection = (href) => {
    setActiveSection(href);
    closeMenu();
    if (!isMobile) return;
    requestAnimationFrame(() => {
      const section = document.querySelector(href);
      section?.setAttribute('tabindex', '-1');
      section?.focus({ preventScroll: true });
    });
  };

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <nav className="navbar" aria-label="Primary navigation">
        <a className="brand" href="#top" onClick={closeMenu}>
          {profile.shortName}
        </a>

        <button
          className="icon-button menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="primary-menu"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          ref={menuButtonRef}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <div
          className={`nav-panel ${isOpen ? 'is-open' : ''}`}
          id="primary-menu"
          ref={panelRef}
          inert={isMobile && !isOpen ? '' : undefined}
          aria-hidden={isMobile && !isOpen ? true : undefined}
        >
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} aria-current={activeSection === item.href ? 'location' : undefined} onClick={() => visitSection(item.href)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <ResumeButton compact />
            <div className="social-actions" aria-label="Profile links">
              <IconLink href={profile.github} label="GitHub">
                <GitHubIcon />
              </IconLink>
              <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
