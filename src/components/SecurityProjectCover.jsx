function SecurityProjectCover({ cover }) {
  return (
    <div className="security-cover" aria-label="Security incident automation workflow cover">
      <div className="placeholder-grid" aria-hidden="true" />
      <div className="security-cover-inner">
        <p>{cover.label}</p>
        <div className="security-cover-flow">
          {cover.steps.map((step, index) => (
            <div className="security-cover-node-group" key={step}>
              <span className="security-cover-node">{step}</span>
              {index < cover.steps.length - 1 ? <span className="security-cover-arrow" aria-hidden="true">-&gt;</span> : null}
            </div>
          ))}
        </div>
        <span>Detection to incident response</span>
      </div>
    </div>
  );
}

export default SecurityProjectCover;
