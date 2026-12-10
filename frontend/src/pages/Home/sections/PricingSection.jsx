import { useState } from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '../../../components/ui/SectionHeader';
import { useAppContext } from '../../../context/AppContext';
import {
  BILLING_CYCLES,
  PRICING_HEADER,
  PRICING_NOTES,
  PRICING_PLANS,
  formatVnd,
  getMonthlyPriceByCycle,
  getPlanSelectValue,
} from '../../../data/pricingData';

export default function PricingSection({
  billingCycle: billingCycleProp,
  onBillingCycleChange: onBillingCycleChangeProp,
  onSelectService,
}) {
  const { selectServiceAndGoContact } = useAppContext();
  const [internalBillingCycle, setInternalBillingCycle] = useState(
    BILLING_CYCLES.QUARTERLY
  );

  const billingCycle = billingCycleProp ?? internalBillingCycle;
  const handleBillingCycleChange =
    onBillingCycleChangeProp ?? setInternalBillingCycle;
  const handleSelectPlan = onSelectService ?? selectServiceAndGoContact;
  return (
    <section
      className="bg-bg-cream-dark py-24 max-[900px]:py-[78px] max-[620px]:py-16"
      id="bang-gia"
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-52px))] max-[900px]:w-[min(calc(100%-42px),720px)] max-[620px]:w-[calc(100%-36px)]">
        <div>
          <SectionHeader
            eyebrow={PRICING_HEADER.eyebrow}
            title={PRICING_HEADER.title}
            description={PRICING_HEADER.subtitle}
            titleId="pricing-heading"
            compactBottom
          />

          <div
            className="reveal mb-10 flex flex-wrap items-center justify-center gap-3"
            role="group"
            aria-label="Chọn chu kỳ thanh toán"
          >
            <div className="inline-flex rounded-sm border border-border-strong bg-bg-paper p-1">
              <button
                type="button"
                className={`min-h-[38px] cursor-pointer rounded-[6px] border-0 px-4 text-sm font-bold leading-[1.3] transition-[background-color,color] duration-200 ease-out ${
                  billingCycle === BILLING_CYCLES.QUARTERLY
                    ? 'bg-brand-primary text-text-inverse shadow-[0_3px_8px_rgba(18,59,48,0.16)] dark:bg-brand-lime dark:text-bg-cream'
                    : 'bg-transparent text-text-secondary'
                }`}
                aria-pressed={billingCycle === BILLING_CYCLES.QUARTERLY}
                onClick={() => handleBillingCycleChange(BILLING_CYCLES.QUARTERLY)}
              >
                {PRICING_HEADER.quarterlyLabel}
              </button>
              <button
                type="button"
                className={`min-h-[38px] cursor-pointer rounded-[6px] border-0 px-4 text-sm font-bold leading-[1.3] transition-[background-color,color] duration-200 ease-out ${
                  billingCycle === BILLING_CYCLES.YEARLY
                    ? 'bg-brand-primary text-text-inverse shadow-[0_3px_8px_rgba(18,59,48,0.16)] dark:bg-brand-lime dark:text-bg-cream'
                    : 'bg-transparent text-text-secondary'
                }`}
                aria-pressed={billingCycle === BILLING_CYCLES.YEARLY}
                onClick={() => handleBillingCycleChange(BILLING_CYCLES.YEARLY)}
              >
                {PRICING_HEADER.yearlyLabel}
              </button>
            </div>
            <span className="rounded-pill border border-border-strong bg-bg-tint px-3 py-[7px] text-xs font-bold leading-[1.3] text-accent-eyebrow">
              {PRICING_HEADER.discountPill}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 items-stretch gap-[18px] max-[960px]:grid-cols-1 max-[960px]:gap-5">
          {PRICING_PLANS.map((plan) => {
            const monthlyPrice = formatVnd(
              getMonthlyPriceByCycle(plan, billingCycle)
            );
            const optionValue = getPlanSelectValue(plan, billingCycle);
            const isPopular = plan.isPopular;

            return (
              <article
                className={`reveal relative flex min-w-0 flex-col rounded-md border px-[22px] pt-[26px] pb-[22px] transition-[transform,box-shadow] duration-[250ms] ease-out hover:-translate-y-1 max-[620px]:px-[18px] max-[620px]:pt-[22px] max-[620px]:pb-[18px] ${
                  isPopular
                    ? 'border-brand-primary bg-[linear-gradient(160deg,var(--color-brand-popular-start),var(--color-brand-popular-end))] text-text-inverse shadow-lg dark:border-brand-lime/50 [&_:focus-visible]:outline-focus-ring-inverse'
                    : 'border-border-subtle bg-bg-paper shadow-sm hover:shadow-md'
                }`}
                key={plan.id}
              >
                {isPopular && (
                  <span className="absolute -top-[13px] right-[18px] rounded-pill border border-brand-lime-hover bg-brand-lime px-3 py-[5px] text-xs font-extrabold leading-[1.2] text-brand-deep">
                    {plan.popularBadge}
                  </span>
                )}
                <h3
                  className={`m-0 font-heading text-xl font-bold leading-[1.35] tracking-[-0.02em] ${
                    isPopular
                      ? 'text-text-inverse'
                      : 'text-brand-primary dark:text-text-primary'
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 mb-4 min-h-12 text-sm leading-[1.6] max-[960px]:min-h-0 ${
                    isPopular
                      ? 'text-text-inverse-muted'
                      : 'text-text-secondary'
                  }`}
                >
                  {plan.target}
                </p>

                <div
                  className={`rounded-sm border p-[14px] ${
                    isPopular
                      ? 'border-text-inverse/20 bg-text-inverse/8'
                      : 'border-border-subtle bg-bg-cream'
                  }`}
                >
                  <div className="flex items-baseline gap-1.5">
                    <span
                      className={`whitespace-nowrap font-heading text-[clamp(24px,2.2vw,32px)] font-extrabold leading-[1.15] tracking-[-0.04em] tabular-nums max-[620px]:text-2xl ${
                        isPopular
                          ? 'text-brand-lime'
                          : 'text-brand-primary dark:text-brand-lime'
                      }`}
                    >
                      {monthlyPrice}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        isPopular
                          ? 'text-text-inverse-muted'
                          : 'text-text-muted'
                      }`}
                    >
                      / tháng
                    </span>
                  </div>
                  <span
                    className={`mt-1.5 block text-xs font-medium leading-[1.4] ${
                      isPopular
                        ? 'text-text-inverse-muted'
                        : 'text-text-muted'
                    }`}
                  >
                    {plan.quota}
                  </span>
                </div>

                <ul className="mt-[18px] mb-[22px] grid gap-2.5">
                  {plan.features.map((feature, index) => (
                    <li
                      key={index}
                      className={`relative pl-5 text-sm leading-[1.55] ${
                        isPopular
                          ? 'text-text-inverse-muted'
                          : 'text-text-secondary'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-0 left-0 text-sm font-extrabold ${
                          isPopular ? 'text-brand-lime' : 'text-success'
                        }`}
                      >
                        ✓
                      </span>
                      {feature.highlight ? (
                        <>
                          <strong
                            className={
                              isPopular
                                ? 'text-text-inverse'
                                : 'text-brand-primary dark:text-text-primary'
                            }
                          >
                            {feature.strongPrefix}
                          </strong>
                          {feature.text}
                        </>
                      ) : (
                        feature.text
                      )}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/#lien-he"
                  className={`mt-auto inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-sm border px-[18px] text-sm font-bold leading-[1.25] transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 ${
                    isPopular
                      ? 'border-brand-lime bg-brand-lime text-brand-deep shadow-[0_8px_20px_rgba(18,59,48,0.14)] hover:border-brand-lime-soft hover:bg-brand-lime-soft'
                      : 'border-border-strong bg-transparent text-brand-primary hover:border-brand-primary hover:bg-brand-primary/5 dark:text-brand-lime dark:hover:border-brand-lime dark:hover:bg-brand-lime/10'
                  }`}
                  onClick={() => handleSelectPlan(optionValue)}
                >
                  Đăng ký gói này
                </Link>
              </article>
            );
          })}
        </div>

        <div className="reveal mt-5 grid grid-cols-3 gap-[14px] rounded-md border border-border-subtle bg-bg-paper p-[18px] max-[960px]:grid-cols-1 max-[960px]:gap-3 max-[960px]:p-4">
          {PRICING_NOTES.map((note, index) => (
            <div
              className={`flex items-start gap-2.5 text-xs leading-[1.65] text-text-secondary ${
                index > 0
                  ? 'border-l border-border-subtle pl-[14px] max-[960px]:border-t max-[960px]:border-l-0 max-[960px]:pt-3 max-[960px]:pl-0'
                  : ''
              }`}
              key={note.id}
            >
              <span
                className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-bg-tint font-heading text-xs font-bold leading-none text-accent-eyebrow"
                aria-hidden="true"
              >
                {note.icon}
              </span>
              <div>
                <strong className="text-text-primary">{note.title}</strong>{' '}
                {note.content}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
