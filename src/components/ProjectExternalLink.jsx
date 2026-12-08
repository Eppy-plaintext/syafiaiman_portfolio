import { ExternalIcon } from './Icons.jsx';

function ProjectExternalLink({ href, label, primary = false }) {
  return (
    <a
      className={`button ${primary ? 'button-primary' : 'button-secondary'}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <ExternalIcon />
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default ProjectExternalLink;
