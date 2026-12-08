function SectionHeading({ eyebrow, title, number, children }) {
  return (
    <div className="section-heading" data-scroll-reveal>
      {eyebrow ? <p className="eyebrow">{number ? <span className="section-index" aria-hidden="true">{number}</span> : null}{eyebrow}</p> : null}
      {number ? <span className="section-chapter" aria-hidden="true">{number}</span> : null}
      <h2>{title}</h2>
      {children ? <p>{children}</p> : null}
    </div>
  );
}

export default SectionHeading;
