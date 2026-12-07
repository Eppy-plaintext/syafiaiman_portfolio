import { ExternalIcon, FileIcon, GitHubIcon } from './Icons.jsx';
import ProjectImage from './ProjectImage.jsx';
import SecurityProjectCover from './SecurityProjectCover.jsx';
import WildfireProjectCover from './WildfireProjectCover.jsx';

function ProjectCard({ project, onSelectProject }) {
  const isFeatured = project.priority === 'featured';
  const primaryLink =
    project.externalLink ||
    (project.liveDemoUrl ? { href: project.liveDemoUrl, label: 'View Project' } : null);
  const detailsActionLabel = project.detailsActionLabel || 'Project Details';
  const technologyLimit = project.technologyLimit ?? (isFeatured ? 10 : 6);
  const usesSecurityCover = project.cover?.type === 'security-workflow';
  const usesWildfireCover = project.cover?.type === 'wildfire-comparison';
  const badgeLabel = isFeatured ? project.badge || 'Featured Project' : project.badge;

  return (
    <article className={`project-card ${isFeatured ? 'project-card-featured' : ''}`}>
      {usesSecurityCover ? (
        <SecurityProjectCover cover={project.cover} />
      ) : usesWildfireCover ? (
        <WildfireProjectCover cover={project.cover} />
      ) : (
        <ProjectImage
          src={project.screenshot}
          alt={project.screenshotAlt || `${project.title} screenshot`}
          label={project.screenshotPlaceholder || `${project.title} screenshot placeholder`}
          featured={isFeatured}
          placeholderWorkflow={project.placeholderWorkflow}
          imageFit={project.screenshotFit}
        />
      )}
      <div className="project-card-content">
        <div className="project-title-row">
          <div>
            <p className="project-status">{project.status}</p>
            <h3>{project.title}</h3>
          </div>
          {badgeLabel ? (
            <span className={`project-badge ${isFeatured ? 'featured-pill' : ''}`}>{badgeLabel}</span>
          ) : null}
        </div>
        {project.subtitle ? <p className="project-subtitle">{project.subtitle}</p> : null}
        <p className="project-description">{project.description}</p>

        {project.technologies.length ? (
          <ul className="tech-list" aria-label={`${project.title} technologies`}>
            {project.technologies.slice(0, technologyLimit).map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        ) : null}

        <div className="project-actions">
          {primaryLink ? (
            <a
              className="button button-primary"
              href={primaryLink.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalIcon />
              {primaryLink.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
          {project.showDetails !== false ? (
            <button
              className={`button ${primaryLink ? 'button-secondary' : 'button-primary'}`}
              type="button"
              onClick={() => onSelectProject(project)}
            >
              <FileIcon />
              {detailsActionLabel}
            </button>
          ) : null}
          {project.githubUrl ? (
            <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
              <GitHubIcon />
              GitHub
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
