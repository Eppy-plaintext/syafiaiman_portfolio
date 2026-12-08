import { useState } from 'react';
import ImageLightbox from './ImageLightbox.jsx';
import { imagePreviews } from '../data/imagePreviews.js';

function BounceFlow({ steps }) {
  return (
    <section className="bounce-detail-section">
      <h4>Application Flow</h4>
      <div className="bounce-flow" aria-label="Bounce application flow">
        {steps.map((step, index) => (
          <div className="bounce-flow-step-group" key={step}>
            <div className="bounce-flow-step">{step}</div>
            {index < steps.length - 1 ? <span aria-hidden="true">-&gt;</span> : null}
          </div>
        ))}
      </div>
    </section>
  );
}

function BounceScreenshotSection({ title, image, description, children, large = false, onOpen }) {
  return (
    <section className={`bounce-detail-section ${large ? 'bounce-highlight-section' : ''}`}>
      <h4>{title}</h4>
      <figure className={`bounce-screenshot-card ${large ? 'large' : ''}`}>
        <button className="bounce-screenshot-button" type="button" onClick={() => onOpen(image)}>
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
    <div className="bounce-detail-list">
      <h5>{title}</h5>
      <ul className="modal-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function FeatureCards({ features }) {
  return (
    <section className="bounce-detail-section">
      <h4>Key Features</h4>
      <div className="bounce-feature-grid">
        {features.map((feature) => (
          <article className="bounce-feature-card" key={feature.title}>
            <h5>{feature.title}</h5>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ArchitectureDiagram({ architecture }) {
  return (
    <section className="bounce-detail-section">
      <h4>Technical Architecture</h4>
      <div className="bounce-architecture" aria-label="Bounce technical architecture diagram">
        <div className="bounce-architecture-main">
          {architecture.primary.map((node, index) => (
            <div className="bounce-architecture-node-group" key={node}>
              <div className="bounce-architecture-node">{node}</div>
              {index < architecture.primary.length - 1 ? <span aria-hidden="true">-&gt;</span> : null}
            </div>
          ))}
        </div>
        <div className="bounce-architecture-integrations" aria-label="External integrations">
          {architecture.integrations.map((integration) => (
            <div className="bounce-architecture-node integration" key={integration}>
              {integration}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechGroups({ groups }) {
  return (
    <section className="bounce-detail-section">
      <h4>Technologies</h4>
      <div className="bounce-tech-grid">
        {groups.map((group) => (
          <div className="bounce-tech-group" key={group.title}>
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

function WorkedOn({ items }) {
  return (
    <section className="bounce-detail-section">
      <h4>What I Worked On</h4>
      <ul className="modal-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function BounceProjectDetails({ project }) {
  const [enlargedImage, setEnlargedImage] = useState(null);
  const { details } = project;
  const { images, sections } = details;

  return (
    <>
      <div className="bounce-case-study">
        <section className="bounce-detail-section bounce-overview-section">
          <h4>Project Overview</h4>
          <p>{details.overview}</p>
        </section>

        <BounceFlow steps={details.flow} />

        <BounceScreenshotSection
          title="Landing Page"
          image={images.home}
          description={sections.landingPage}
          onOpen={setEnlargedImage}
        />

        <BounceScreenshotSection
          title="Personalized Trip Configuration"
          image={images.planner}
          description={sections.tripConfiguration}
          onOpen={setEnlargedImage}
        >
          <DetailList title="Visible configuration options" items={details.plannerOptions} />
        </BounceScreenshotSection>

        <BounceScreenshotSection
          title="AI-Powered Generation"
          image={images.aiGeneration}
          description={sections.aiGeneration}
          onOpen={setEnlargedImage}
        />

        <BounceScreenshotSection
          title="Personalized Itinerary"
          image={images.itinerary}
          description={sections.itinerary}
          large
          onOpen={setEnlargedImage}
        >
          <DetailList title="Visible itinerary information and actions" items={details.itineraryHighlights} />
        </BounceScreenshotSection>

        <FeatureCards features={details.featureCards} />
        <ArchitectureDiagram architecture={details.architecture} />
        <TechGroups groups={details.techGroups} />
        <WorkedOn items={details.workedOn} />
      </div>

      {enlargedImage ? <ImageLightbox image={enlargedImage} onClose={() => setEnlargedImage(null)} /> : null}
    </>
  );
}

export default BounceProjectDetails;
