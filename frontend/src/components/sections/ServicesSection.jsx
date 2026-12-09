import { SERVICES_DATA, SERVICES_HEADER } from '../../data/servicesData';
import SectionHeader from '../common/SectionHeader';
import './ServicesSection.css';

const SERVICE_ICONS = {
  'ke-toan-thue-tron-goi': (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="9" y="3" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="2" />
      <path d="M9 12H15M9 16H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  'lap-bao-cao-tai-chinh': (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 20H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <rect x="6" y="12" width="3" height="8" rx="1" stroke="currentColor" strokeWidth="2" />
      <rect x="10.5" y="8" width="3" height="12" rx="1" stroke="currentColor" strokeWidth="2" />
      <rect x="15" y="4" width="3" height="16" rx="1" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  'quyet-toan-hoan-thue': (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2L4 5V11C4 16.55 7.4 21.74 12 23C16.6 21.74 20 16.55 20 11V5L12 2Z"
        stroke="currentColor"
        strokeWidth="2"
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
  ),
  'thanh-lap-dn-thay-doi-gpkd': (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 21H21M5 21V7L12 3L19 7V21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 21V15H15V21M9 10H10M14 10H15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
};

export default function ServicesSection({ onSelectService }) {
  return (
    <section
      className="services-section section-padding"
      id="dich-vu"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <SectionHeader
          eyebrow={SERVICES_HEADER.eyebrow}
          title={SERVICES_HEADER.title}
          description={SERVICES_HEADER.subtitle}
          titleId="services-heading"
        />

        <div className="services-grid">
          {SERVICES_DATA.map((service) => (
            <article className="service-card reveal" key={service.id}>
              <div className="service-icon">{SERVICE_ICONS[service.id]}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              <ul className="service-list">
                {service.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a
                href="#lien-he"
                className="service-link"
                onClick={() => onSelectService?.(service.serviceValue)}
              >
                Nhận báo giá dịch vụ
                <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
