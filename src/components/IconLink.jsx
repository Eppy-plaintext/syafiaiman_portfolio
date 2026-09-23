function IconLink({ href, label, children, disabled = false }) {
  if (disabled || !href || href.startsWith('YOUR_')) {
    return (
      <span className="icon-link disabled" aria-disabled="true" title={`${label} placeholder`}>
        {children}
        <span className="sr-only">{label} placeholder</span>
      </span>
    );
  }

  const isMail = href.startsWith('mailto:');

  return (
    <a
      className="icon-link"
      href={href}
      target={isMail ? undefined : '_blank'}
      rel={isMail ? undefined : 'noreferrer'}
      aria-label={label}
      title={label}
    >
      {children}
    </a>
  );
}

export default IconLink;
