import './SectionHeader.css';

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  titleId,
}) {
  const alignClass =
    align === 'left' ? 'section-header--left' : 'section-header--center';

  return (
    <div className={`section-header ${alignClass} reveal`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 id={titleId} className="section-title">
        {title}
      </h2>
      {description && <p className="section-subtitle">{description}</p>}
    </div>
  );
}
