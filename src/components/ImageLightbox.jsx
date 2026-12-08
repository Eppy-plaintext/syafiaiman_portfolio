import { useEffect, useRef, useState } from 'react';
import { CloseIcon } from './Icons.jsx';

function ImageLightbox({ image, onClose }) {
  const closeButtonRef = useRef(null);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    const trigger = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div className="image-lightbox" role="presentation" onMouseDown={onClose}>
      <section
        className="image-lightbox-panel"
        role="dialog"
        aria-modal="true"
        aria-label={image.caption}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="image-lightbox-toolbar">
          <span className="image-lightbox-title">{image.caption}</span>
          <button className="icon-button image-lightbox-close" type="button" onClick={onClose} ref={closeButtonRef}>
            <CloseIcon />
            <span className="sr-only">Close enlarged image</span>
          </button>
          <div className="image-lightbox-actions">
            <button className="button button-secondary" type="button" aria-pressed={isZoomed} onClick={() => setIsZoomed((zoomed) => !zoomed)}>
              {isZoomed ? 'Fit image' : 'Zoom image'}
            </button>
            <a className="button button-secondary" href={image.src} target="_blank" rel="noopener noreferrer">
              Open full-size image<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
        <div className={`image-lightbox-viewport ${isZoomed ? 'is-zoomed' : ''}`} tabIndex={0} role="region" aria-label="Image viewer. Use arrow keys to scroll the zoomed image.">
          <img src={image.src} alt={image.alt} />
        </div>
      </section>
    </div>
  );
}

export default ImageLightbox;
