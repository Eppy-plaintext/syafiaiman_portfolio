import { profile } from '../data/profile.js';
import { FileIcon } from './Icons.jsx';

function ResumeButton({ className = '', compact = false }) {
  const label = compact ? 'Resume' : 'Download Resume';

  if (!profile.resume.available) {
    return (
      <button
        className={`button button-muted ${className}`}
        type="button"
        disabled
        title="Resume file is not available yet"
      >
        <FileIcon />
        {label}
      </button>
    );
  }

  return (
    <a className={`button button-secondary ${className}`} href={profile.resume.path} download>
      <FileIcon />
      {label}
    </a>
  );
}

export default ResumeButton;
