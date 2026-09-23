import { ExternalIcon, FileIcon, GitHubIcon } from './Icons.jsx';
import ProjectImage from './ProjectImage.jsx';
import SecurityProjectCover from './SecurityProjectCover.jsx';
import WildfireProjectCover from './WildfireProjectCover.jsx';

function ProjectCard({ project, onSelectProject }) {
  const isFeatured = project.priority === 'featured';
  const hasLiveDemo = Boolean(project.liveDemoUrl);
  const detailsActionLabel = project.detailsActionLabel || 'Project Details';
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
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>

        {project.technologies.length ? (
          <ul className="tech-list" aria-label={`${project.title} technologies`}>
            {project.technologies.slice(0, isFeatured ? 10 : 6).map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        ) : null}

        <div className="project-actions">
          {hasLiveDemo ? (
            <a className="button button-primary" href={project.liveDemoUrl} target="_blank" rel="noreferrer">
              <ExternalIcon />
              View Project
            </a>
          ) : null}
          <button
            className={`button ${hasLiveDemo ? 'button-secondary' : 'button-primary'}`}
            type="button"
            onClick={() => onSelectProject(project)}
          >
            <FileIcon />
            {detailsActionLabel}
          </button>
          <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
            <GitHubIcon />
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
