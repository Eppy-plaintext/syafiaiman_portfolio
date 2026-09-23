function WildfireProjectCover({ cover }) {
  return (
    <div className="wildfire-cover" aria-label="Wildfire detection project cover">
      <div className="placeholder-grid" aria-hidden="true" />
      <div className="wildfire-cover-inner">
        <p>{cover.title}</p>
        <div className="wildfire-cover-samples">
          {cover.samples.map((sample) => (
            <figure key={sample.label}>
              <img src={sample.src} alt={sample.alt} loading="lazy" />
              <figcaption>{sample.label}</figcaption>
            </figure>
          ))}
        </div>
        <span>{cover.subtitle}</span>
      </div>
    </div>
  );
}

export default WildfireProjectCover;
