import { useEffect, useRef } from 'react';
import { CloseIcon, GitHubIcon } from './Icons.jsx';
import BounceProjectDetails from './BounceProjectDetails.jsx';
import CindySenseProjectDetails from './CindySenseProjectDetails.jsx';
import JetEngineProjectDetails from './JetEngineProjectDetails.jsx';
import ProjectExternalLink from './ProjectExternalLink.jsx';
import ProjectImage from './ProjectImage.jsx';
import SecurityProjectDetails from './SecurityProjectDetails.jsx';
import WildfireProjectDetails from './WildfireProjectDetails.jsx';

const projectDetails = {
  'security-incident-automation': SecurityProjectDetails,
  bounce: BounceProjectDetails,
  'jet-engine-health': JetEngineProjectDetails,
  'wildfire-detection': WildfireProjectDetails,
  cindysense: CindySenseProjectDetails,
};

const hasContent = (value) => {
  if (Array.isArray(value)) return value.length > 0;
  return Boolean(value);
};

function TextSection({ title, children }) {
  if (!hasContent(children)) return null;
  return (
    <section className="modal-section">
      <h4>{title}</h4>
      <p>{children}</p>
    </section>
  );
}

function ListSection({ title, items }) {
  if (!hasContent(items)) return null;
  return (
    <section className="modal-section">
      <h4>{title}</h4>
      <ul className="modal-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const trigger = document.activeElement;
    const handleKeyDown = (event) => {
      const modal = modalRef.current;
      const lightbox = modal?.querySelector('.image-lightbox-panel');
      if (event.key === 'Escape') {
        if (!lightbox) onClose();
        return;
      }

      const dialog = lightbox || modal;
      if (event.key !== 'Tab' || !dialog) return;

      const controls = Array.from(
        dialog.querySelectorAll('a[href], button:not(:disabled), [tabindex="0"]'),
      );
      const first = controls[0];
      const last = controls.at(-1);
      const focused = document.activeElement;
      const leavingDialog = event.shiftKey ? focused === first : focused === last;
      if (leavingDialog || !dialog.contains(focused)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    };

    document.body.classList.add('modal-open');
    const background = [...document.querySelectorAll('.site-header, #main-content, .site-footer')];
    const previousInert = background.map((element) => element.inert);
    background.forEach((element) => { element.inert = true; });
    window.addEventListener('keydown', handleKeyDown);
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.classList.remove('modal-open');
      background.forEach((element, index) => { element.inert = previousInert[index]; });
      window.removeEventListener('keydown', handleKeyDown);
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [project, onClose]);

  if (!project) return null;

  const screenshots = project.screenshots?.filter((item) => item.src || item.label) || [];
  const Details = projectDetails[project.id];

  return (
    <div className="modal-backdrop" data-lenis-prevent role="presentation" onMouseDown={onClose}>
      <section
        className={`project-modal ${Details ? 'project-modal-wide' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${project.id}-modal-title`}
        ref={modalRef}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-toolbar">
          <span>Project details</span>
          <button className="icon-button modal-close" type="button" onClick={onClose} ref={closeButtonRef}>
            <CloseIcon />
            <span className="sr-only">Close project details</span>
          </button>
        </div>

        <div className="modal-content">
          <div className="modal-header">
            <p className="project-status">{project.status}</p>
            <h3 id={`${project.id}-modal-title`}>{project.title}</h3>
            {project.subtitle ? <p>{project.subtitle}</p> : null}
          </div>

          {Details ? (
            <Details project={project} />
          ) : (
            <div className="modal-body">
              <TextSection title="Overview">{project.details?.overview || project.description}</TextSection>
              <TextSection title="Problem">{project.details?.problem}</TextSection>
              <TextSection title="Solution">{project.details?.solution}</TextSection>

              <ListSection title="Technologies" items={project.technologies} />
              <ListSection title="Key Features" items={project.keyFeatures} />
              <TextSection title="Challenges">{project.details?.challenges}</TextSection>
              <TextSection title="What I Learned">{project.details?.learned}</TextSection>
              <TextSection title="My Role">{project.details?.myRole}</TextSection>
              <ListSection title="My Contributions" items={project.details?.myContributions} />
              <TextSection title="Project Description">{project.details?.projectDescription}</TextSection>

              {screenshots.length ? (
                <section className="modal-section modal-screenshots">
                  <h4>Screenshots</h4>
                  <div className="screenshot-grid">
                    {screenshots.map((screenshot) => (
                      <ProjectImage
                        key={`${screenshot.alt}-${screenshot.label}`}
                        src={screenshot.src}
                        alt={screenshot.alt}
                        label={screenshot.label}
                      />
                    ))}
                  </div>
                </section>
              ) : null}
            </div>
          )}

          <div className="modal-actions">
            {project.githubUrl ? (
              <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
                <GitHubIcon />
                GitHub
              </a>
            ) : null}
            {project.liveDemoUrl ? (
              <ProjectExternalLink href={project.liveDemoUrl} label="View Project" primary />
            ) : null}
            {project.externalLink ? (
              <ProjectExternalLink {...project.externalLink} primary={!project.liveDemoUrl} />
            ) : null}
            {project.videoUrl ? (
              <ProjectExternalLink href={project.videoUrl} label="Watch demo" />
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProjectModal;
