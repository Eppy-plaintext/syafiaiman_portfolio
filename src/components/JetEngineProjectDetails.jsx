import { useState } from 'react';
import ImageLightbox from './ImageLightbox.jsx';
import { imagePreviews } from '../data/imagePreviews.js';

function AnalysisFlow({ steps }) {
  return (
    <section className="jet-detail-section">
      <h4>Analysis Pipeline</h4>
      <div className="jet-flow" aria-label="Jet engine analysis pipeline">
        {steps.map((step, index) => (
          <div className="jet-flow-step-group" key={step}>
            <div className="jet-flow-step">{step}</div>
            {index < steps.length - 1 ? <span aria-hidden="true">-&gt;</span> : null}
          </div>
        ))}
      </div>
    </section>
  );
}

function TechnicalFigure({ title, image, description, children, prominent = false, onOpen }) {
  return (
    <section className={`jet-detail-section ${prominent ? 'jet-highlight-section' : ''}`}>
      <h4>{title}</h4>
      <figure className={`jet-graph-card ${prominent ? 'large' : ''}`}>
        <button className="jet-graph-button" type="button" onClick={() => onOpen(image)}>
          <img src={image.src} {...imagePreviews[image.src]} alt={image.alt} loading="lazy" decoding="async" />
        </button>
        <figcaption>
          <strong>{image.caption}</strong>
          <span>{description}</span>
        </figcaption>
      </figure>
      {children}
    </section>
  );
}

function DetailList({ title, items }) {
  return (
    <div className="jet-detail-list">
      <h5>{title}</h5>
      <ul className="modal-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function TechGroups({ groups }) {
  return (
    <section className="jet-detail-section">
      <h4>Technologies</h4>
      <div className="jet-tech-grid">
        {groups.map((group) => (
          <div className="jet-tech-group" key={group.title}>
            <h5>{group.title}</h5>
            <ul className="tech-list" aria-label={`${group.title} technologies`}>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function JetEngineProjectDetails({ project }) {
  const [enlargedImage, setEnlargedImage] = useState(null);
  const { details } = project;
  const { images, sections } = details;

  return (
    <>
      <div className="jet-case-study">
        <section className="jet-detail-section jet-overview-section">
          <div className="jet-section-heading-row">
            <h4>Project Overview</h4>
            <span className="project-badge">Group Project</span>
          </div>
          <p>{details.overview}</p>
        </section>

        <AnalysisFlow steps={details.flow} />

        <TechnicalFigure
          title="Sensor Trend Analysis"
          image={images.sensorTrends}
          description={sections.sensorTrends}
          onOpen={setEnlargedImage}
        />

        <TechnicalFigure
          title="Sensor Correlation Analysis"
          image={images.sensorCorrelation}
          description={sections.sensorCorrelation}
          onOpen={setEnlargedImage}
        />

        <TechnicalFigure
          title="Health Index & Predictive Trend"
          image={images.healthIndex}
          description={sections.healthIndex}
          prominent
          onOpen={setEnlargedImage}
        >
          <DetailList title="Visible graph elements" items={details.healthIndexHighlights} />
        </TechnicalFigure>

        <TechnicalFigure
          title="Robustness to Noisy Data"
          image={images.noisyPrediction}
          description={sections.noisyData}
          onOpen={setEnlargedImage}
        />

        <TechGroups groups={details.techGroups} />

        {details.myContribution ? (
          <section className="jet-detail-section">
            <h4>My Contribution</h4>
            <p>{details.myContribution}</p>
          </section>
        ) : null}

        <section className="jet-detail-section">
          <h4>What I Learned</h4>
          <ul className="modal-list">
            {details.learned.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      {enlargedImage ? <ImageLightbox image={enlargedImage} onClose={() => setEnlargedImage(null)} /> : null}
    </>
  );
}

export default JetEngineProjectDetails;
