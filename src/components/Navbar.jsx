import { useEffect, useState } from 'react';
import { profile } from '../data/profile.js';
import { CloseIcon, GitHubIcon, LinkedInIcon, MailIcon, MenuIcon } from './Icons.jsx';
import IconLink from './IconLink.jsx';
import ResumeButton from './ResumeButton.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

function Navbar({ theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 840) {
        setIsOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-open', isOpen);
    return () => document.body.classList.remove('nav-open');
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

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
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <div className={`nav-panel ${isOpen ? 'is-open' : ''}`} id="primary-menu">
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={closeMenu}>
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
              <IconLink href={profile.linkedin} label="LinkedIn">
                <LinkedInIcon />
              </IconLink>
              <IconLink href={`mailto:${profile.email}`} label="Email">
                <MailIcon />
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
