function ProjectImage({ src, srcSet, sizes, alt, label, width, height, featured = false, placeholderWorkflow = [], imageFit = 'cover' }) {
  if (src) {
    return (
      <img
        className={`project-image ${featured ? 'featured' : ''} fit-${imageFit}`}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
      />
    );
  }

  const hasWorkflowPlaceholder = placeholderWorkflow.length > 0;

  return (
    <div
      className={`project-image-placeholder ${featured ? 'featured' : ''} ${
        hasWorkflowPlaceholder ? 'workflow' : ''
      }`}
      role="img"
      aria-label={label}
    >
      <div className="placeholder-grid" aria-hidden="true" />
      {hasWorkflowPlaceholder ? (
        <div className="workflow-placeholder-card" aria-hidden="true">
          <span className="workflow-placeholder-label">{label}</span>
          <div className="workflow-steps">
            {placeholderWorkflow.map((step) => (
              <span key={step}>{step}</span>
            ))}
          </div>
          <div className="workflow-output">
            <span>status: sanitized demo</span>
            <span>secrets: omitted</span>
          </div>
        </div>
      ) : (
        <span>{label}</span>
      )}
    </div>
  );
}

export default ProjectImage;
