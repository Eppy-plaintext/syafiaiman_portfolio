import { useState } from 'react';
import ImageLightbox from './ImageLightbox.jsx';
import { imagePreviews } from '../data/imagePreviews.js';

function ProjectFigure({ image, onOpen, sizes }) {
  return (
    <figure className="project-figure">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Enlarge ${image.caption}`}
        onClick={() => onOpen(image)}
      >
        <img
          src={image.src}
          {...imagePreviews[image.src]}
          sizes={sizes || imagePreviews[image.src]?.sizes}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
        />
      </button>
      <figcaption>{image.caption}</figcaption>
    </figure>
  );
}

function CindySenseProjectDetails({ project }) {
  const [enlargedImage, setEnlargedImage] = useState(null);
  const { overview, architecture, backendSections, prototypes } = project.details;

  return (
    <>
      <div className="modal-body">
        <section className="modal-section modal-screenshots">
          <h4>Project Overview</h4>
          <p>{overview}</p>
        </section>

        <section className="modal-section modal-screenshots">
          <h4>System Architecture</h4>
          <ProjectFigure image={architecture} onOpen={setEnlargedImage} />
        </section>

        {backendSections.map(({ title, description }) => (
          <section className="modal-section" key={title}>
            <h4>{title}</h4>
            <p>{description}</p>
          </section>
        ))}

        <section className="modal-section modal-screenshots">
          <h4>Dashboard Screenshots</h4>
          <div className="screenshot-grid cindysense-screenshots">
            {project.screenshots.map((image, index) => (
              <ProjectFigure
                key={image.src}
                image={image}
                onOpen={setEnlargedImage}
                sizes={index > 0 ? '(max-width: 720px) calc(100vw - 44px), (max-width: 1152px) calc(50vw - 48px), 527px' : undefined}
              />
            ))}
          </div>
        </section>

        <section className="modal-section">
          <h4>Research Prototypes</h4>
          <p>{prototypes}</p>
        </section>

        <section className="modal-section">
          <h4>Technologies</h4>
          <ul className="tech-list">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </section>
      </div>

      {enlargedImage ? <ImageLightbox image={enlargedImage} onClose={() => setEnlargedImage(null)} /> : null}
    </>
  );
}

export default CindySenseProjectDetails;
