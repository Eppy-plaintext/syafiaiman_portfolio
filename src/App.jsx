import { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import About from './sections/About.jsx';
import Contact from './sections/Contact.jsx';
import Education from './sections/Education.jsx';
import Experience from './sections/Experience.jsx';
import Hero from './sections/Hero.jsx';
import Languages from './sections/Languages.jsx';
import Projects from './sections/Projects.jsx';
import Skills from './sections/Skills.jsx';
import { profile } from './data/profile.js';

const getStoredTheme = () => {
  if (typeof window === 'undefined') return 'light';

  const storedTheme = window.localStorage.getItem('theme');
  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

function App() {
  const [theme, setTheme] = useState(getStoredTheme);
  const [selectedProject, setSelectedProject] = useState(null);
  const mainRef = useRef(null);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const main = mainRef.current;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let stopMotion;
    let disposed = false;

    const loadMotion = async () => {
      if (!motionPreference.matches) {
        stopMotion?.();
        stopMotion = undefined;
        return;
      }

      try {
        const { enablePortfolioMotion } = await import('./portfolioMotion.js');
        if (!disposed && motionPreference.matches && !stopMotion) {
          stopMotion = enablePortfolioMotion(main);
        }
      } catch (error) {
        console.warn('Portfolio motion could not be loaded.', error);
      }
    };

    loadMotion();
    motionPreference.addEventListener('change', loadMotion);
    return () => {
      disposed = true;
      motionPreference.removeEventListener('change', loadMotion);
      stopMotion?.();
    };
  }, []);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Hero />
        <About />
        <Education />
        <Projects onSelectProject={setSelectedProject} />
        <Skills />
        <Experience />
        <Languages />
        <Contact />
      </main>
      <footer className="site-footer">
        <p>
          <strong>{profile.name}</strong> &copy; {new Date().getFullYear()}
        </p>
        <div className="footer-links" aria-label="Footer links">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          {profile.linkedin && !profile.linkedin.startsWith('YOUR_') ? (
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          ) : (
            <span>LinkedIn placeholder</span>
          )}
          <span>{profile.location}</span>
        </div>
      </footer>
      <ProjectModal project={selectedProject} onClose={closeProject} />
    </>
  );
}

export default App;
