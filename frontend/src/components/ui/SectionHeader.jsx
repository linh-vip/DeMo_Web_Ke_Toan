export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  titleId,
  compactBottom = false,
}) {
  const isLeft = align === 'left';

  return (
    <div
      className={`reveal max-w-[740px] ${
        isLeft ? 'mx-0 text-left' : 'mx-auto text-center'
      } ${compactBottom ? 'mb-6' : 'mb-[44px] max-[620px]:mb-[30px]'}`}
    >
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase leading-[1.4] tracking-[0.14em] text-accent-eyebrow before:h-[2px] before:w-[18px] before:bg-brand-gold before:content-['']">
          {eyebrow}
        </span>
      )}
      <h2
        id={titleId}
        className="m-0 font-heading text-[clamp(32px,3.4vw,44px)] font-bold leading-[1.2] tracking-[-0.04em] text-brand-primary dark:text-text-primary"
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-[14px] mb-0 max-w-[650px] text-base leading-[1.7] text-text-secondary ${
            isLeft ? 'mx-0' : 'mx-auto'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
