import IconLink from '../components/IconLink.jsx';
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/Icons.jsx';
import ResumeButton from '../components/ResumeButton.jsx';
import { profile } from '../data/profile.js';

function Contact() {
  const linkedinReady = profile.linkedin && !profile.linkedin.startsWith('YOUR_');

  return (
    <section className="section contact-section" id="contact">
      <div className="section-inner contact-card">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Let's Connect</h2>
          <p>
            I'm currently interested in internship opportunities in cybersecurity, software
            engineering, artificial intelligence, machine learning, IT, and related technology
            fields.
          </p>
        </div>

        <div className="contact-actions">
          <a className="button button-primary" href={`mailto:${profile.email}`}>
            <MailIcon />
            Email Me
          </a>
          <ResumeButton />
        </div>

        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          {linkedinReady ? (
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          ) : (
            <span>LinkedIn: add later in src/data/profile.js</span>
          )}
          <a href={profile.github} target="_blank" rel="noreferrer">
            {profile.github}
          </a>
        </div>

        <div className="hero-links contact-icon-links" aria-label="Contact links">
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
    </section>
  );
}

export default Contact;
