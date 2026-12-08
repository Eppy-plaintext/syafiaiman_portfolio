import { useState } from 'react';
import ImageLightbox from './ImageLightbox.jsx';
import { imagePreviews } from '../data/imagePreviews.js';

function DatasetExamples({ images }) {
  return (
    <section className="wildfire-detail-section">
      <h4>Dataset Examples</h4>
      <div className="wildfire-dataset-grid">
        {[images.wildfireSample, images.noWildfireSample].map((image) => (
          <figure className="wildfire-sample-card" key={image.caption}>
            <img src={image.src} alt={image.alt} loading="lazy" />
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function CnnArchitecture({ steps }) {
  return (
    <section className="wildfire-detail-section">
      <h4>CNN Architecture</h4>
      <div className="cnn-pipeline" aria-label="CNN architecture pipeline">
        {steps.map((step, index) => (
          <div className="cnn-step-group" key={`${step.title}-${index}`}>
            <div className="cnn-step">
              <strong>{step.title}</strong>
              {step.detail ? <span>{step.detail}</span> : null}
            </div>
            {index < steps.length - 1 ? <span className="cnn-arrow" aria-hidden="true">-&gt;</span> : null}
          </div>
        ))}
      </div>
    </section>
  );
}

function TechnicalFigure({ image, children, onOpen }) {
  return (
    <figure className="wildfire-graph-card">
      <button className="wildfire-graph-button" type="button" onClick={() => onOpen(image)}>
        <img src={image.src} {...imagePreviews[image.src]} alt={image.alt} loading="lazy" decoding="async" />
      </button>
      <figcaption>
        <strong>{image.caption}</strong>
        {children ? <span>{children}</span> : null}
      </figcaption>
    </figure>
  );
}

function WildfireProjectDetails({ project }) {
  const [enlargedImage, setEnlargedImage] = useState(null);
  const { details } = project;
  const { images } = details;

  return (
    <>
      <div className="wildfire-case-study">
        <section className="wildfire-detail-section wildfire-overview-section">
          <h4>Project Overview</h4>
          <p>{details.overview}</p>
        </section>

        <DatasetExamples images={images} />

        <section className="wildfire-detail-section">
          <h4>Wildfire Image Classification</h4>
          <p>{details.classificationIntro}</p>
        </section>

        <CnnArchitecture steps={details.cnnArchitecture} />

        <section className="wildfire-detail-section classification-results-section">
          <h4>Classification Results</h4>
          <div className="accuracy-result-card">
            <strong>{details.accuracy.value}</strong>
            <span>{details.accuracy.label}</span>
            <p>{details.accuracy.note}</p>
          </div>
          <p>
            Correct predictions: {details.accuracy.correctPredictions} / {details.accuracy.totalPredictions}.
          </p>
          <TechnicalFigure image={images.confusionMatrix} onOpen={setEnlargedImage} />
        </section>

        <section className="wildfire-detail-section">
          <h4>Training Performance</h4>
          <TechnicalFigure image={images.trainingValidationLoss} onOpen={setEnlargedImage}>
            {details.trainingSummary}
          </TechnicalFigure>
        </section>

        <section className="wildfire-detail-section burned-area-section">
          <div className="wildfire-section-intro">
            <p className="project-status">Regression Component</p>
            <h4>Burned Area Prediction</h4>
            <p>
              This section is separate from the CNN classification task and focuses on regression-based
              burned-area prediction.
            </p>
          </div>
          <TechnicalFigure image={images.actualVsPredicted} onOpen={setEnlargedImage}>
            {details.burnedAreaOverview}
          </TechnicalFigure>
        </section>

        <section className="wildfire-detail-section">
          <h4>Residual Error Analysis</h4>
          <TechnicalFigure image={images.residualError} onOpen={setEnlargedImage}>
            {details.residualOverview}
          </TechnicalFigure>
        </section>

        <section className="wildfire-detail-section">
          <h4>Technologies</h4>
          <ul className="tech-list" aria-label={`${project.title} technologies`}>
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </section>
      </div>

      {enlargedImage ? <ImageLightbox image={enlargedImage} onClose={() => setEnlargedImage(null)} /> : null}
    </>
  );
}

export default WildfireProjectDetails;
