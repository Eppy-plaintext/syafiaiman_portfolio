import { useEffect, useRef } from 'react';
import { CloseIcon, ExternalIcon, GitHubIcon } from './Icons.jsx';
import BounceProjectDetails from './BounceProjectDetails.jsx';
import JetEngineProjectDetails from './JetEngineProjectDetails.jsx';
import ProjectImage from './ProjectImage.jsx';
import SecurityProjectDetails from './SecurityProjectDetails.jsx';
import WildfireProjectDetails from './WildfireProjectDetails.jsx';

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

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (document.querySelector('.image-lightbox')) return;
        onClose();
      }
    };

    document.body.classList.add('modal-open');
    window.addEventListener('keydown', handleKeyDown);
    window.setTimeout(() => closeButtonRef.current?.focus(), 0);

    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const screenshots = project.screenshots?.filter((item) => item.src || item.label) || [];
  const isSecurityProject = project.id === 'security-incident-automation';
  const isBounceProject = project.id === 'bounce';
  const isJetEngineProject = project.id === 'jet-engine-health';
  const isWildfireProject = project.id === 'wildfire-detection';

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className={`project-modal ${
          isSecurityProject || isWildfireProject || isBounceProject || isJetEngineProject ? 'project-modal-wide' : ''
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${project.id}-modal-title`}
        ref={modalRef}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="icon-button modal-close" type="button" onClick={onClose} ref={closeButtonRef}>
          <CloseIcon />
          <span className="sr-only">Close project details</span>
        </button>

        <div className="modal-header">
          <p className="project-status">{project.status}</p>
          <h3 id={`${project.id}-modal-title`}>{project.title}</h3>
          <p>{project.subtitle}</p>
        </div>

        {isSecurityProject ? (
          <SecurityProjectDetails project={project} />
        ) : isBounceProject ? (
          <BounceProjectDetails project={project} />
        ) : isJetEngineProject ? (
          <JetEngineProjectDetails project={project} />
        ) : isWildfireProject ? (
          <WildfireProjectDetails project={project} />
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
          <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
            <GitHubIcon />
            GitHub
          </a>
          {project.liveDemoUrl ? (
            <a className="button button-primary" href={project.liveDemoUrl} target="_blank" rel="noreferrer">
              <ExternalIcon />
              View Project
            </a>
          ) : null}
        </div>
      </section>
    </div>
  );
}

export default ProjectModal;
