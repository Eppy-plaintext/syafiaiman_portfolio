import { profile } from '../data/profile.js';
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon, ShieldIcon } from '../components/Icons.jsx';
import IconLink from '../components/IconLink.jsx';
import ResumeButton from '../components/ResumeButton.jsx';

function Hero() {
  return (
    <section className="hero section" id="top">
      <div className="hero-content">
        <p className="eyebrow">{profile.location}</p>
        <h1>Hi, I'm Syafi.</h1>
        <h2>{profile.title}</h2>
        <p>
          I'm a Malaysian student studying Computer and Information Security at Sejong University in
          Seoul, with interests in cybersecurity, security automation, software development,
          artificial intelligence, and building practical technology projects.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            <ArrowIcon />
            View My Projects
          </a>
          <ResumeButton />
        </div>

        <div className="hero-links" aria-label="Contact and profile links">
          <IconLink href={profile.github} label="GitHub">
            <GitHubIcon />
          </IconLink>
          <IconLink href={profile.linkedin} label="LinkedIn">
            <LinkedInIcon />
          </IconLink>
          <IconLink href={`mailto:${profile.email}`} label="Email">
            <MailIcon />
          </IconLink>
        </div>
      </div>

      <aside className="hero-visual" aria-label="Software and security interests">
        <div className="visual-card">
          <div className="visual-header">
            <ShieldIcon />
            <span>Security-minded student developer</span>
          </div>
          <div className="signal-map" aria-hidden="true">
            <span className="node node-main" />
            <span className="node node-one" />
            <span className="node node-two" />
            <span className="node node-three" />
            <span className="line line-one" />
            <span className="line line-two" />
            <span className="line line-three" />
          </div>
          <ul className="visual-list">
            <li>Cybersecurity</li>
            <li>Security Automation</li>
            <li>Software Engineering</li>
            <li>AI and Machine Learning</li>
          </ul>
        </div>
      </aside>
    </section>
  );
}

export default Hero;
