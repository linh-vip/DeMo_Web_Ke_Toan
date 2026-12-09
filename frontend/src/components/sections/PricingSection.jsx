import {
  BILLING_CYCLES,
  PRICING_HEADER,
  PRICING_NOTES,
  PRICING_PLANS,
  formatVnd,
  getMonthlyPriceByCycle,
  getPlanSelectValue,
} from '../../data/pricingData';
import SectionHeader from '../common/SectionHeader';
import './PricingSection.css';

export default function PricingSection({
  billingCycle,
  onBillingCycleChange,
  onSelectService,
}) {
  return (
    <section
      className="pricing-section section-padding"
      id="bang-gia"
      aria-labelledby="pricing-heading"
    >
      <div className="container">
        <div className="pricing-header-wrap">
          <SectionHeader
            eyebrow={PRICING_HEADER.eyebrow}
            title={PRICING_HEADER.title}
            description={PRICING_HEADER.subtitle}
            titleId="pricing-heading"
          />

          <div
            className="billing-toggle-wrap reveal"
            role="group"
            aria-label="Chọn chu kỳ thanh toán"
          >
            <div className="billing-toggle">
              <button
                type="button"
                className={`billing-btn${
                  billingCycle === BILLING_CYCLES.QUARTERLY ? ' is-active' : ''
                }`}
                aria-pressed={billingCycle === BILLING_CYCLES.QUARTERLY}
                onClick={() => onBillingCycleChange(BILLING_CYCLES.QUARTERLY)}
              >
                {PRICING_HEADER.quarterlyLabel}
              </button>
              <button
                type="button"
                className={`billing-btn${
                  billingCycle === BILLING_CYCLES.YEARLY ? ' is-active' : ''
                }`}
                aria-pressed={billingCycle === BILLING_CYCLES.YEARLY}
                onClick={() => onBillingCycleChange(BILLING_CYCLES.YEARLY)}
              >
                {PRICING_HEADER.yearlyLabel}
              </button>
            </div>
            <span className="discount-pill">{PRICING_HEADER.discountPill}</span>
          </div>
        </div>

        <div className="pricing-grid">
          {PRICING_PLANS.map((plan) => {
            const monthlyPrice = formatVnd(
              getMonthlyPriceByCycle(plan, billingCycle)
            );
            const optionValue = getPlanSelectValue(plan, billingCycle);

            return (
              <article
                className={`pricing-card${plan.isPopular ? ' is-popular' : ''} reveal`}
                key={plan.id}
              >
                {plan.isPopular && (
                  <span className="popular-badge">{plan.popularBadge}</span>
                )}
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-target">{plan.target}</p>

                <div className="plan-price-box">
                  <div className="plan-price">
                    <span className="price-amount">{monthlyPrice}</span>
                    <span className="price-unit">/ tháng</span>
                  </div>
                  <span className="plan-quota">{plan.quota}</span>
                </div>

                <ul className="plan-features">
                  {plan.features.map((feature, index) => (
                    <li key={index}>
                      {feature.highlight ? (
                        <>
                          <strong>{feature.strongPrefix}</strong>
                          {feature.text}
                        </>
                      ) : (
                        feature.text
                      )}
                    </li>
                  ))}
                </ul>

                <a
                  href="#lien-he"
                  className={`btn ${
                    plan.isPopular ? 'btn-primary' : 'btn-outline'
                  } plan-btn`}
                  onClick={() => onSelectService?.(optionValue)}
                >
                  Đăng ký gói này
                </a>
              </article>
            );
          })}
        </div>

        <div className="pricing-note-box reveal">
          {PRICING_NOTES.map((note) => (
            <div className="note-item" key={note.id}>
              <span className="note-dot" aria-hidden="true">
                {note.icon}
              </span>
              <div>
                <strong>{note.title}</strong> {note.content}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
