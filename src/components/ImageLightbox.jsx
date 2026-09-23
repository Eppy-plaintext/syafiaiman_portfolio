import { useEffect, useRef } from 'react';
import { CloseIcon } from './Icons.jsx';

function ImageLightbox({ image, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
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
        <button className="icon-button image-lightbox-close" type="button" onClick={onClose} ref={closeButtonRef}>
          <CloseIcon />
          <span className="sr-only">Close enlarged image</span>
        </button>
        <img src={image.src} alt={image.alt} />
        <p>{image.caption}</p>
      </section>
    </div>
  );
}

export default ImageLightbox;
