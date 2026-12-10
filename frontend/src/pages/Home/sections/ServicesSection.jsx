import { Link } from 'react-router-dom';
import SectionHeader from '../../../components/ui/SectionHeader';
import { useAppContext } from '../../../context/AppContext';
import { SERVICES_DATA, SERVICES_HEADER } from '../../../data/servicesData';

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
  const { selectServiceAndGoContact } = useAppContext();
  const handleSelect = onSelectService ?? selectServiceAndGoContact;

  return (
    <section
      className="bg-bg-cream pt-[78px] pb-24 max-[900px]:py-[78px] max-[620px]:pt-[58px] max-[620px]:pb-16"
      id="dich-vu"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-52px))] max-[900px]:w-[min(calc(100%-42px),720px)] max-[620px]:w-[calc(100%-36px)]">
        <SectionHeader
          eyebrow={SERVICES_HEADER.eyebrow}
          title={SERVICES_HEADER.title}
          description={SERVICES_HEADER.subtitle}
          titleId="services-heading"
        />

        <div className="grid grid-cols-2 gap-[18px] max-[620px]:grid-cols-1 max-[620px]:gap-[14px]">
          {SERVICES_DATA.map((service) => (
            <article
              className="reveal flex min-h-[370px] flex-col rounded-md border border-border-subtle bg-bg-paper px-[26px] pt-[26px] pb-[22px] shadow-sm transition-[transform,border-color,box-shadow] duration-[250ms] ease-out hover:-translate-y-1 hover:border-border-strong hover:shadow-md max-[620px]:min-h-0 max-[620px]:px-[18px] max-[620px]:pt-[22px] max-[620px]:pb-[18px]"
              key={service.id}
            >
              <div className="mb-[18px] grid h-12 w-12 place-items-center rounded-md border border-border-strong bg-bg-tint text-brand-primary dark:text-brand-lime">
                {SERVICE_ICONS[service.id]}
              </div>
              <h3 className="mt-0 mb-2 font-heading text-xl font-bold leading-[1.35] tracking-[-0.02em] text-brand-primary dark:text-text-primary">
                {service.title}
              </h3>
              <p className="m-0 text-sm leading-[1.7] text-text-secondary">
                {service.description}
              </p>
              <ul className="mt-[18px] mb-5 grid gap-2.5">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="relative pl-6 text-sm leading-[1.55] text-text-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-[2px] left-0 grid h-4 w-4 place-items-center rounded-full bg-bg-tint text-xs font-extrabold text-success"
                    >
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                to="/#lien-he"
                className="group mt-auto flex w-fit items-center gap-2 border-t border-border-subtle pt-[14px] text-sm font-bold leading-[1.4] text-brand-primary dark:text-brand-lime"
                onClick={() => handleSelect(service.serviceValue)}
              >
                Nhận báo giá dịch vụ
                <span
                  aria-hidden="true"
                  className="text-lg text-accent-eyebrow transition-transform duration-200 ease-out group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
