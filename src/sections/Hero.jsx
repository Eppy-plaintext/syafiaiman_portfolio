import { profile } from '../data/profile.js';
import { ArrowIcon, GitHubIcon, LinkedInIcon } from '../components/Icons.jsx';
import EmailCopyButton from '../components/EmailCopyButton.jsx';
import IconLink from '../components/IconLink.jsx';
import ResumeButton from '../components/ResumeButton.jsx';

function Hero() {
  return (
    <section className="hero section" id="top" aria-labelledby="hero-title" data-enter>
      <div className="hero-content">
        <div className="hero-kicker">
          <p className="eyebrow hero-name"><span className="section-index" aria-hidden="true">00</span>{profile.name}</p>
          <p className="hero-location">{profile.location}</p>
        </div>
        <h1 id="hero-title">
          <span className="hero-line">Cybersecurity.</span>
          <span className="hero-line hero-line-accent">Practical software.</span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-intro">
            Computer and Information Security undergraduate at {profile.university}, building defensive
            security automation, IoT systems, and web applications.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              <ArrowIcon />
              View My Projects
            </a>
            <ResumeButton />
          </div>
        </div>

        <div className="hero-foot">
          <p className="hero-disciplines">Cybersecurity <span>/</span> IoT <span>/</span> Software</p>
          <div className="hero-links" aria-label="Contact and profile links">
            <IconLink href={profile.github} label="GitHub">
              <GitHubIcon />
            </IconLink>
            <IconLink href={profile.linkedin} label="LinkedIn">
              <LinkedInIcon />
            </IconLink>
            <EmailCopyButton />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
