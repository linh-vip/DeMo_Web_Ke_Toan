import {
  COMMITMENT_BANNER,
  COMMITMENT_PILLARS,
  TESTIMONIALS_DATA,
  TESTIMONIALS_HEADING,
} from '../../../data/commitmentData';

export default function CommitmentSection() {
  return (
    <section
      className="bg-bg-cream py-24 max-[900px]:py-[78px] max-[620px]:py-16"
      id="cam-ket"
      aria-labelledby="commitment-heading"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-52px))] max-[900px]:w-[min(calc(100%-42px),720px)] max-[620px]:w-[calc(100%-36px)]">
        <div className="reveal grid grid-cols-[1.12fr_0.88fr] items-center gap-[44px] overflow-hidden rounded-lg bg-[radial-gradient(circle_at_90%_0%,rgba(201,229,120,0.16),transparent_34%),linear-gradient(130deg,var(--color-brand-primary),var(--color-brand-deep))] px-10 py-[38px] text-text-inverse shadow-lg dark:border dark:border-border-subtle max-[960px]:grid-cols-1 max-[960px]:gap-7 max-[960px]:p-7 max-[620px]:gap-5 max-[620px]:px-[18px] max-[620px]:py-6">
          <div>
            <span className="inline-flex rounded-pill border border-brand-lime/35 bg-brand-lime/12 px-3 py-1.5 text-xs font-bold leading-[1.3] tracking-[0.03em] text-brand-lime">
              {COMMITMENT_BANNER.tag}
            </span>
            <h2
              id="commitment-heading"
              className="mt-[14px] mb-3 font-heading text-[clamp(24px,2.8vw,32px)] font-bold leading-[1.24] tracking-[-0.01em] text-text-inverse"
            >
              {COMMITMENT_BANNER.title}
            </h2>
            <p className="m-0 max-w-[630px] text-sm leading-[1.75] text-text-inverse-muted">
              {COMMITMENT_BANNER.description}
            </p>
          </div>

          <div className="grid gap-2.5">
            {COMMITMENT_PILLARS.map((pillar) => (
              <div
                className="flex items-center gap-3 rounded-sm border border-text-inverse/16 bg-text-inverse/6 p-[14px]"
                key={pillar.id}
              >
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-lime text-sm font-extrabold text-brand-deep"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <div>
                  <strong className="block text-sm font-bold leading-[1.35] text-text-inverse">
                    {pillar.title}
                  </strong>
                  <small className="mt-0.5 block text-xs leading-[1.5] text-text-inverse-muted">
                    {pillar.description}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal mt-14 mb-6 text-center max-[620px]:mt-10">
          <h3 className="m-0 font-heading text-2xl font-bold leading-[1.3] tracking-[-0.01em] text-brand-primary dark:text-text-primary">
            {TESTIMONIALS_HEADING}
          </h3>
        </div>

        <div className="grid grid-cols-3 gap-4 max-[960px]:grid-cols-1">
          {TESTIMONIALS_DATA.map((item) => (
            <article
              className="reveal flex min-h-[250px] flex-col rounded-md border border-border-subtle bg-bg-paper p-[22px] shadow-sm max-[620px]:min-h-0 max-[620px]:p-[18px]"
              key={item.id}
            >
              <div
                className="text-sm leading-[1.2] tracking-[0.12em] text-brand-amber"
                role="img"
                aria-label="Đánh giá 5 trên 5 sao"
              >
                ★★★★★
              </div>
              <p className="mt-[14px] mb-5 font-body text-sm font-normal leading-[1.7] text-text-secondary">
                {item.quote}
              </p>
              <div className="mt-auto flex items-center gap-2.5 border-t border-border-subtle pt-[14px]">
                <div
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-bg-tint font-heading text-xs font-bold leading-none text-brand-primary dark:text-brand-lime"
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
                <div>
                  <strong className="block text-sm font-bold leading-[1.35] text-text-primary">
                    {item.name}
                  </strong>
                  <span className="mt-0.5 block text-xs leading-[1.4] text-text-muted">
                    {item.role}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
