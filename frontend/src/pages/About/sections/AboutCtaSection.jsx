import { useAppContext } from '../../../context/AppContext';
import { aboutCtaData } from '../../../data/aboutData';
import { SITE_CONFIG } from '../../../data/siteConfig';

export default function AboutCtaSection() {
  const { selectServiceAndGoContact } = useAppContext();

  return (
    <section
      id="dat-lich-ra-soat"
      aria-labelledby="about-cta-heading"
      className="bg-bg-paper py-20 max-[620px]:py-14"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-52px))] max-[900px]:w-[min(calc(100%-42px),720px)] max-[620px]:w-[calc(100%-36px)]">
        <div className="reveal flex flex-col justify-between gap-8 overflow-hidden rounded-lg bg-[radial-gradient(circle_at_90%_0%,rgba(201,229,120,0.16),transparent_36%),linear-gradient(130deg,var(--color-brand-primary),var(--color-brand-deep))] px-10 py-11 text-text-inverse shadow-lg dark:border dark:border-border-subtle lg:flex-row lg:items-center max-[620px]:px-5 max-[620px]:py-8 [&_:focus-visible]:outline-focus-ring-inverse">
          <div className="max-w-[640px]">
            <span className="inline-flex rounded-pill border border-brand-lime/35 bg-brand-lime/12 px-3 py-1.5 text-xs font-bold leading-[1.3] tracking-[0.03em] text-brand-lime">
              Khảo sát thực trạng miễn phí
            </span>
            <h2
              id="about-cta-heading"
              className="mt-4 mb-3 font-heading text-[clamp(26px,3vw,36px)] font-bold leading-[1.22] tracking-[-0.01em] text-text-inverse"
            >
              {aboutCtaData.title}
            </h2>
            <p className="m-0 text-base leading-[1.7] text-text-inverse-muted">
              {aboutCtaData.description}
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
            <button
              type="button"
              onClick={() => selectServiceAndGoContact('Kế toán thuế trọn gói')}
              className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-sm border border-brand-lime bg-brand-lime px-6 py-3 text-base font-bold leading-[1.25] text-brand-deep shadow-[0_8px_22px_rgba(0,0,0,0.16)] transition-[transform,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-lime-hover hover:bg-brand-lime-hover"
            >
              <span>{aboutCtaData.buttonLabel}</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12H19M19 12L13 6M19 12L13 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <a
              href={SITE_CONFIG.hotlineHref}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-text-inverse/45 bg-transparent px-6 py-3 text-base font-bold leading-[1.25] text-text-inverse transition-[transform,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-text-inverse hover:bg-text-inverse/12"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M22 16.92V19.92C22 20.47 21.55 20.92 21 20.92C10.51 20.92 2 12.41 2 1.92C2 1.37 2.45 0.92 3 0.92H6C6.55 0.92 7 1.37 7 1.92C7 3.17 7.2 4.38 7.57 5.51C7.68 5.86 7.59 6.24 7.33 6.5L5.5 8.33C7.07 11.42 9.58 13.93 12.67 15.5L14.5 13.67C14.76 13.41 15.14 13.32 15.49 13.43C16.62 13.8 17.83 14 19.08 14C19.63 14 20.08 14.45 20.08 15V16.92H22Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Hotline: {SITE_CONFIG.hotline}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
