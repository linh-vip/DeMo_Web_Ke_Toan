import { useEffect, useRef, useState } from 'react';
import { useAppContext } from '../../../context/AppContext';
import { storyAndLegalData } from '../../../data/aboutData';

export default function StoryAndLegalSection() {
  const { showToast } = useAppContext();
  const [copiedId, setCopiedId] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyTaxCode = async (item) => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(item.value);
      setCopiedId(item.id);
      showToast({
        title: 'Đã sao chép Mã số thuế',
        message: `Mã số thuế ${item.value} đã được lưu vào bộ nhớ tạm.`,
      });

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setCopiedId(null);
      }, 2000);
    } catch {
      showToast({
        title: 'Không thể sao chép tự động',
        message: `Vui lòng sao chép thủ công Mã số thuế: ${item.value}`,
      });
    }
  };

  return (
    <section
      id="ho-so-phap-ly"
      aria-labelledby="story-legal-heading"
      className="bg-bg-cream py-24 max-[900px]:py-[78px] max-[620px]:py-16"
    >
      <div className="mx-auto grid w-[min(1160px,calc(100%-52px))] grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10 max-[900px]:w-[min(calc(100%-42px),720px)] max-[620px]:w-[calc(100%-36px)]">
        <div className="reveal lg:col-span-7">
          <span className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase leading-[1.4] tracking-[0.14em] text-accent-eyebrow before:h-[2px] before:w-[18px] before:bg-brand-gold before:content-['']">
            Hành trình &amp; Sứ mệnh
          </span>
          <h2
            id="story-legal-heading"
            className="mt-0 mb-5 font-heading text-[clamp(28px,3.2vw,38px)] font-bold leading-[1.22] tracking-[-0.03em] text-brand-primary dark:text-text-primary"
          >
            {storyAndLegalData.storyTitle}
          </h2>
          <div className="grid gap-4">
            {storyAndLegalData.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="m-0 max-w-[65ch] text-base leading-[1.75] text-text-secondary"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <aside className="reveal lg:col-span-5 rounded-lg border border-border-strong bg-bg-paper p-6 shadow-md sm:p-7">
          <div className="inline-flex items-center gap-2 rounded-pill border border-border-subtle bg-bg-tint px-3 py-1 text-xs font-bold leading-[1.4] text-brand-primary dark:text-brand-lime">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 2L4 5V11C4 16.25 7.4 21.05 12 22.5C16.6 21.05 20 16.25 20 11V5L12 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 12L11 14L15 10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Xác thực pháp lý doanh nghiệp</span>
          </div>

          <h3 className="mt-3.5 mb-1 font-heading text-xl font-bold leading-[1.35] text-brand-primary dark:text-text-primary">
            Hồ sơ pháp lý &amp; Năng lực hành nghề
          </h3>
          <p className="mt-0 mb-5 text-base leading-[1.6] text-text-muted">
            Thông tin đăng ký doanh nghiệp và chứng nhận hành nghề Đại lý thuế
            chính thức.
          </p>

          <dl className="m-0 divide-y divide-border-subtle border-t border-border-subtle">
            {storyAndLegalData.legalProfile.map((item) => {
              const isTaxCode = item.id === 'tax-code';
              const isCopied = copiedId === item.id;

              return (
                <div key={item.id} className="py-3.5 first:pt-4 last:pb-0">
                  <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-text-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-1 m-0 flex flex-wrap items-center justify-between gap-2 text-base font-semibold leading-[1.55] text-text-primary">
                    <span
                      className={
                        isTaxCode
                          ? 'font-bold tracking-[0.02em] text-brand-primary [font-variant-numeric:tabular-nums] dark:text-brand-lime'
                          : 'text-text-primary'
                      }
                    >
                      {item.value}
                    </span>

                    {isTaxCode && (
                      <button
                        type="button"
                        onClick={() => handleCopyTaxCode(item)}
                        aria-label={`Sao chép mã số thuế ${item.value}`}
                        className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-sm border border-border-strong bg-bg-cream px-2.5 py-1 text-xs font-bold leading-[1.2] text-brand-primary transition-colors duration-200 hover:border-brand-primary hover:bg-bg-tint focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 dark:text-brand-lime dark:hover:border-brand-lime"
                      >
                        {isCopied ? (
                          <>
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M20 6L9 17L4 12"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span>Đã sao chép</span>
                          </>
                        ) : (
                          <>
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                            >
                              <rect
                                x="9"
                                y="9"
                                width="13"
                                height="13"
                                rx="2"
                                stroke="currentColor"
                                strokeWidth="2"
                              />
                              <path
                                d="M5 15H4C2.9 15 2 14.1 2 13V4C2 2.9 2.9 2 4 2H13C14.1 2 15 2.9 15 4V5"
                                stroke="currentColor"
                                strokeWidth="2"
                              />
                            </svg>
                            <span>Sao chép MST</span>
                          </>
                        )}
                      </button>
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </aside>
      </div>
    </section>
  );
}
