import { useEffect, useState } from 'react';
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

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects onSelectProject={setSelectedProject} />
        <Education />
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
          <span>Built with React</span>
        </div>
      </footer>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}

export default App;
