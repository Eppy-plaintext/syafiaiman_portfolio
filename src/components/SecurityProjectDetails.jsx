import { useState } from 'react';
import { GitHubIcon } from './Icons.jsx';
import ImageLightbox from './ImageLightbox.jsx';
import { imagePreviews } from '../data/imagePreviews.js';

function ConceptTag({ children }) {
  return <span className="security-concept-tag">{children}</span>;
}

function SecurityFlow({ title, steps, variant = 'default' }) {
  return (
    <section className="security-detail-section">
      <h4>{title}</h4>
      <div className={`security-flow security-flow-${variant}`} aria-label={`${title} diagram`}>
        {steps.map((step, index) => (
          <div className="security-flow-step-group" key={step}>
            <div className="security-flow-step">{step}</div>
            {index < steps.length - 1 ? <span aria-hidden="true">-&gt;</span> : null}
          </div>
        ))}
      </div>
    </section>
  );
}

function SecurityFigure({ title, image, description, concept, children, prominent = false, onOpen }) {
  return (
    <section className={`security-detail-section ${prominent ? 'security-highlight-section' : ''}`}>
      <div className="security-section-heading-row">
        <h4>{title}</h4>
        {concept ? <ConceptTag>{concept}</ConceptTag> : null}
      </div>
      <figure className={`security-screenshot-card ${prominent ? 'large' : ''}`}>
        <button className="security-screenshot-button" type="button" onClick={() => onOpen(image)}>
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
    <div className="security-detail-list">
      <h5>{title}</h5>
      <ul className="modal-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function AttackChain({ steps }) {
  return (
    <div className="security-attack-chain" aria-label="Correlated attack chain">
      {steps.map((step, index) => (
        <div className="security-attack-step-group" key={step}>
          <div className="security-attack-step">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <strong>{step}</strong>
          </div>
          {index < steps.length - 1 ? <span aria-hidden="true">-&gt;</span> : null}
        </div>
      ))}
    </div>
  );
}

function ConceptCards({ concepts }) {
  return (
    <section className="security-detail-section">
      <h4>Security Engineering Concepts Demonstrated</h4>
      <div className="security-concept-grid">
        {concepts.map((concept) => (
          <article className="security-concept-card" key={concept.title}>
            <h5>{concept.title}</h5>
            <p>{concept.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function TechGroups({ groups }) {
  return (
    <section className="security-detail-section">
      <h4>Technologies</h4>
      <div className="security-tech-grid">
        {groups.map((group) => (
          <div className="security-tech-group" key={group.title}>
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

function RepositorySection({ project }) {
  return (
    <section className="security-detail-section">
      <h4>GitHub</h4>
      <p>
        The project repository contains the implementation for the KQL detection workflow, Python
        automation, correlation logic, and ServiceNow integration.
      </p>
      <a className="button button-secondary security-repository-link" href={project.githubUrl} target="_blank" rel="noreferrer">
        <GitHubIcon />
        GitHub
      </a>
    </section>
  );
}

function SecurityProjectDetails({ project }) {
  const [enlargedImage, setEnlargedImage] = useState(null);
  const { details } = project;
  const { images, sections } = details;

  return (
    <>
      <div className="security-case-study">
        <section className="security-detail-section security-overview-section">
          <div className="security-section-heading-row">
            <div>
              <p className="project-status">{details.category}</p>
              <h4>Project Overview</h4>
            </div>
            <span className="project-badge featured-pill">Featured Project</span>
          </div>
          <p>{details.overview}</p>
          <p className="security-lab-note">{details.labNotice}</p>
        </section>

        <section className="security-detail-section">
          <h4>The Problem</h4>
          <p>{details.problem}</p>
        </section>

        <SecurityFlow title="Architecture / Workflow" steps={details.architecture} />

        <SecurityFigure
          title="01 - Detection with KQL"
          image={images.kqlDetection}
          description={sections.kqlDetection}
          concept="Detection Engineering"
          onOpen={setEnlargedImage}
        >
          <DetailList title="Detection rule highlights" items={details.kqlHighlights} />
        </SecurityFigure>

        <SecurityFigure
          title="02 - Automated Processing"
          image={images.automationProcessing}
          description={sections.automationProcessing}
          concept="Security Automation"
          onOpen={setEnlargedImage}
        >
          <DetailList title="Visible run summary" items={details.automationSummary} />
          <p className="security-note">
            This run demonstrates duplicate-protection behavior: the automation processed detections,
            skipped previously handled events, and did not create new incidents during that screenshot.
          </p>
        </SecurityFigure>

        <section className="security-detail-section">
          <div className="security-section-heading-row">
            <h4>Duplicate Protection</h4>
            <ConceptTag>Duplicate Protection</ConceptTag>
          </div>
          <p>{sections.duplicateProtection}</p>
          <p className="security-note">
            The project uses a local processed-detections state file during runtime; this supports
            repeatable automation runs without displaying sensitive configuration values.
          </p>
        </section>

        <section className="security-detail-section security-highlight-section">
          <div className="security-section-heading-row">
            <h4>03 - Attack Correlation</h4>
            <ConceptTag>Event Correlation</ConceptTag>
          </div>
          <p>{sections.attackCorrelation}</p>
          <AttackChain steps={details.attackChain} />
          <figure className="security-screenshot-card large">
            <button
              className="security-screenshot-button"
              type="button"
              onClick={() => setEnlargedImage(images.attackCorrelation)}
            >
              <img src={images.attackCorrelation.src} {...imagePreviews[images.attackCorrelation.src]} alt={images.attackCorrelation.alt} loading="lazy" decoding="async" />
            </button>
            <figcaption>
              <strong>{images.attackCorrelation.caption}</strong>
              <span>
                The terminal output shows the correlated chain produced by the automation, with
                sensitive values intentionally not repeated in the portfolio text.
              </span>
            </figcaption>
          </figure>
        </section>

        <SecurityFigure
          title="04 - Automated Incident Creation"
          image={images.serviceNowIncidents}
          description={sections.serviceNow}
          concept="Incident Response"
          prominent
          onOpen={setEnlargedImage}
        >
          <DetailList title="Incident types shown in the workflow" items={details.serviceNowIncidentTypes} />
          <ConceptTag>REST API Integration</ConceptTag>
        </SecurityFigure>

        <SecurityFlow title="End-to-End Workflow" steps={details.endToEnd} variant="long" />

        <TechGroups groups={details.techGroups} />
        <ConceptCards concepts={details.conceptCards} />

        <section className="security-detail-section">
          <h4>What I Built</h4>
          <ul className="modal-list">
            {details.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="security-detail-section">
          <h4>What I Learned</h4>
          <ul className="modal-list">
            {details.learned.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <RepositorySection project={project} />
      </div>

      {enlargedImage ? <ImageLightbox image={enlargedImage} onClose={() => setEnlargedImage(null)} /> : null}
    </>
  );
}

export default SecurityProjectDetails;
