import { FileIcon, GitHubIcon } from './Icons.jsx';
import ProjectExternalLink from './ProjectExternalLink.jsx';
import ProjectImage from './ProjectImage.jsx';
import SecurityProjectCover from './SecurityProjectCover.jsx';
import WildfireProjectCover from './WildfireProjectCover.jsx';
import { projectPreviews } from '../data/imagePreviews.js';

function ProjectCard({ project, number, onSelectProject }) {
  const isFeatured = project.priority === 'featured';
  const hasDetails = project.showDetails !== false;
  const detailsActionLabel = project.detailsActionLabel || 'Project Details';
  const technologyLimit = Math.min(project.technologyLimit ?? 4, 4);
  const usesSecurityCover = project.cover?.type === 'security-workflow';
  const usesWildfireCover = project.cover?.type === 'wildfire-comparison';
  const badgeLabel = isFeatured ? project.badge || 'Featured Project' : project.badge;

  return (
    <article
      className={`project-card ${isFeatured ? 'project-card-featured' : ''}`}
      aria-labelledby={`${project.id}-card-title`}
      data-scroll-reveal
      data-spotlight
    >
      <div className="project-card-media">
        {project.cardImage ? (
          <ProjectImage {...project.cardImage} {...projectPreviews[project.id]} imageFit="contain" />
        ) : usesSecurityCover ? (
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
      </div>
      <div className="project-card-content">
        <div className="project-title-row">
          <div>
            <p className="project-index">Project <span>{String(number).padStart(2, '0')}</span></p>
            <p className="project-status">{project.status}</p>
            <h3 id={`${project.id}-card-title`}>{project.cardTitle || project.title}</h3>
          </div>
          {badgeLabel && badgeLabel !== project.status ? (
            <span className={`project-badge ${isFeatured ? 'featured-pill' : ''}`}>{badgeLabel}</span>
          ) : null}
        </div>
        {project.cardSubtitle || project.subtitle ? <p className="project-card-subtitle">{project.cardSubtitle || project.subtitle}</p> : null}
        <p className="project-description">{project.cardSummary || project.description}</p>

        {project.technologies.length ? (
          <ul className="tech-list" aria-label={`${project.title} technologies`}>
            {project.technologies.slice(0, technologyLimit).map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        ) : null}

        <div className="project-actions">
          {project.liveDemoUrl ? (
            <ProjectExternalLink href={project.liveDemoUrl} label="View Project" primary />
          ) : null}
          {hasDetails ? (
            <button
              className={`button ${project.liveDemoUrl ? 'button-secondary' : 'button-primary'}`}
              type="button"
              aria-haspopup="dialog"
              aria-label={`${detailsActionLabel}: ${project.title}`}
              onClick={() => onSelectProject(project)}
            >
              <FileIcon />
              {detailsActionLabel}
            </button>
          ) : null}
          {project.externalLink ? (
            <ProjectExternalLink {...project.externalLink} primary={!hasDetails && !project.liveDemoUrl} />
          ) : null}
          {project.githubUrl ? (
            <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
              <GitHubIcon />
              GitHub
            </a>
          ) : null}
          {project.videoUrl ? (
            <ProjectExternalLink href={project.videoUrl} label="Watch demo" />
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
