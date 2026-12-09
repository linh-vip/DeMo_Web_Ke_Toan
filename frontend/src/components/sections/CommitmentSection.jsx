import {
  COMMITMENT_BANNER,
  COMMITMENT_PILLARS,
  TESTIMONIALS_DATA,
  TESTIMONIALS_HEADING,
} from '../../data/commitmentData';
import './CommitmentSection.css';

export default function CommitmentSection() {
  return (
    <section
      className="trust-section section-padding"
      id="cam-ket"
      aria-labelledby="commitment-heading"
    >
      <div className="container">
        <div className="commitment-box reveal">
          <div className="commitment-content">
            <span className="commitment-tag">{COMMITMENT_BANNER.tag}</span>
            <h2 id="commitment-heading" className="commitment-title">
              {COMMITMENT_BANNER.title}
            </h2>
            <p className="commitment-desc">{COMMITMENT_BANNER.description}</p>
          </div>

          <div className="commitment-pillars">
            {COMMITMENT_PILLARS.map((pillar) => (
              <div className="pillar-item" key={pillar.id}>
                <span className="pillar-icon" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <strong>{pillar.title}</strong>
                  <small>{pillar.description}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonials-header reveal">
          <h3 className="testimonials-heading">{TESTIMONIALS_HEADING}</h3>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS_DATA.map((item) => (
            <article className="testimonial-card reveal" key={item.id}>
              <div
                className="stars"
                role="img"
                aria-label="Đánh giá 5 trên 5 sao"
              >
                ★★★★★
              </div>
              <p className="testimonial-quote">{item.quote}</p>
              <div className="testimonial-author">
                <div className="author-avatar" aria-hidden="true">
                  {item.initials}
                </div>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
