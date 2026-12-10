import { aboutHeroData } from '../../../data/aboutData';

export default function AboutHeroSection() {
  return (
    <section
      id="gioi-thieu"
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_76%_45%,rgba(58,113,83,0.34),transparent_36%),linear-gradient(125deg,var(--color-brand-deep),var(--color-brand-primary)_64%,var(--color-brand-surface))] py-16 text-text-inverse before:pointer-events-none before:absolute before:top-[-260px] before:right-[-120px] before:h-[580px] before:w-[580px] before:rounded-full before:border before:border-bg-tint/13 before:content-[''] after:pointer-events-none after:absolute after:top-[-200px] after:right-[-60px] after:h-[460px] after:w-[460px] after:rounded-full after:border after:border-bg-tint/9 after:content-[''] lg:py-24 [&_:focus-visible]:outline-focus-ring-inverse"
    >
      <div className="relative z-[1] mx-auto w-[min(1160px,calc(100%-52px))] max-[900px]:w-[min(calc(100%-42px),720px)] max-[620px]:w-[calc(100%-36px)]">
        <div className="reveal max-w-[820px]">
          <div className="mb-5 inline-flex w-fit items-center gap-[9px] rounded-pill border border-text-inverse/22 bg-text-inverse/8 px-[14px] py-[7px] text-xs font-semibold leading-[1.4] tracking-[0.02em] text-text-inverse">
            <span
              className="h-[7px] w-[7px] shrink-0 rounded-full bg-brand-lime shadow-[0_0_0_4px_rgba(201,229,120,0.16)]"
              aria-hidden="true"
            />
            <span>{aboutHeroData.eyebrow}</span>
          </div>

          <h1
            id="about-hero-heading"
            className="mt-0 mb-5 font-heading text-[clamp(32px,4.2vw,50px)] font-extrabold leading-[1.15] tracking-[-0.01em] text-text-inverse"
          >
            {aboutHeroData.title}
          </h1>

          <p className="m-0 max-w-[65ch] text-base leading-[1.75] text-text-inverse-muted">
            {aboutHeroData.description}
          </p>
        </div>

        <div className="reveal mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
          {aboutHeroData.highlights.map((highlight) => (
            <div
              key={highlight}
              className="flex items-center gap-3.5 rounded-md border border-border-subtle bg-bg-paper px-5 py-4 text-text-primary shadow-sm dark:border-border-strong"
            >
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-sm bg-bg-tint text-brand-primary dark:text-brand-lime"
                aria-hidden="true"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 6L9 17L4 12"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-sm font-bold leading-[1.45] text-brand-primary dark:text-text-primary">
                {highlight}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
