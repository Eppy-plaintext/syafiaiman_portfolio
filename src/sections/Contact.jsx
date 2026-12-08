import IconLink from '../components/IconLink.jsx';
import { GitHubIcon, LinkedInIcon } from '../components/Icons.jsx';
import EmailCopyButton from '../components/EmailCopyButton.jsx';
import ResumeButton from '../components/ResumeButton.jsx';
import { profile } from '../data/profile.js';

function Contact() {
  const linkedinReady = profile.linkedin && !profile.linkedin.startsWith('YOUR_');

  return (
    <section className="section contact-section" id="contact">
      <div className="section-inner contact-card">
        <div>
          <p className="eyebrow"><span className="section-index" aria-hidden="true">07</span>Contact</p>
          <h2>Interested? Let’s talk.</h2>
          <p>
            If my work caught your eye or you have an internship in mind, I’d love to hear from
            you. I’m open to opportunities in cybersecurity, software engineering, AI/ML, and IT.
          </p>
        </div>

        <div className="contact-actions">
          <EmailCopyButton variant="button" />
          <ResumeButton />
        </div>

        <div className="contact-links">
          <EmailCopyButton variant="text" />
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
          <EmailCopyButton />
        </div>
      </div>
    </section>
  );
}

export default Contact;
