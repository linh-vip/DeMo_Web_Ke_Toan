import { Link } from 'react-router-dom';
import BrandLogo from '../components/ui/BrandLogo';
import {
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICE_LINKS,
  SITE_CONFIG,
} from '../data/siteConfig';

function toHomeHash(href) {
  return href.startsWith('#') ? `/${href}` : href;
}

export default function Footer() {
  return (
    <footer className="bg-bg-footer text-text-inverse-muted [&_:focus-visible]:outline-focus-ring-inverse">
      <div className="mx-auto grid w-[min(1160px,calc(100%-52px))] grid-cols-[1.4fr_0.8fr_0.9fr_1fr] gap-[35px] pt-[52px] pb-[42px] max-[900px]:w-[min(calc(100%-42px),720px)] max-[900px]:grid-cols-[1.2fr_1fr_1fr] max-[900px]:gap-x-5 max-[900px]:gap-y-[30px] max-[620px]:w-[calc(100%-36px)] max-[620px]:grid-cols-2 max-[620px]:gap-x-[17px] max-[620px]:gap-y-[25px] max-[620px]:pt-[38px] max-[620px]:pb-[30px]">
        <div className="max-[900px]:col-span-full">
          <BrandLogo variant="footer" />
          <p className="mt-4 mb-2 max-w-[320px] text-xs leading-[1.7] text-text-inverse">
            <strong>{SITE_CONFIG.legalName}</strong>
          </p>
          <p className="m-0 max-w-[330px] text-xs leading-[1.8] text-text-inverse-muted [&_strong]:text-text-inverse">
            <strong>Mã số thuế:</strong> {SITE_CONFIG.taxCode}
            <br />
            <strong>Giấy phép hành nghề Đại lý thuế:</strong>{' '}
            {SITE_CONFIG.license}
            <br />
            <strong>Địa chỉ:</strong> {SITE_CONFIG.address}
          </p>
        </div>

        <div>
          <h3 className="mt-1 mb-[14px] font-heading text-sm font-bold leading-[1.4] text-text-inverse">
            Liên kết nhanh
          </h3>
          <ul className="grid gap-[10px]">
            {FOOTER_QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  to={toHomeHash(link.href)}
                  className="text-xs leading-[1.65] text-text-inverse-muted transition-colors duration-200 hover:text-brand-lime"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mt-1 mb-[14px] font-heading text-sm font-bold leading-[1.4] text-text-inverse">
            Dịch vụ trọng tâm
          </h3>
          <ul className="grid gap-[10px]">
            {FOOTER_SERVICE_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  to={toHomeHash(link.href)}
                  className="text-xs leading-[1.65] text-text-inverse-muted transition-colors duration-200 hover:text-brand-lime"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mt-1 mb-[14px] font-heading text-sm font-bold leading-[1.4] text-text-inverse">
            Thông tin liên hệ
          </h3>
          <p className="mt-0 mb-2 text-xs leading-[1.65] text-text-inverse-muted">
            Hotline:{' '}
            <a
              href={SITE_CONFIG.hotlineHref}
              className="text-text-inverse underline underline-offset-[3px] transition-colors duration-200 hover:text-brand-lime"
            >
              {SITE_CONFIG.hotline}
            </a>
          </p>
          <p className="mt-0 mb-2 text-xs leading-[1.65] text-text-inverse-muted">
            Zalo:{' '}
            <a
              href={SITE_CONFIG.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-inverse underline underline-offset-[3px] transition-colors duration-200 hover:text-brand-lime"
            >
              {SITE_CONFIG.zalo}
            </a>
          </p>
          <p className="mt-0 mb-2 text-xs leading-[1.65] text-text-inverse-muted">
            Email:{' '}
            <a
              href={SITE_CONFIG.emailHref}
              className="text-text-inverse underline underline-offset-[3px] transition-colors duration-200 hover:text-brand-lime"
            >
              {SITE_CONFIG.email}
            </a>
          </p>
          <p className="mt-0 mb-2 text-xs leading-[1.65] text-text-inverse-muted">
            Giờ làm việc: {SITE_CONFIG.workingHoursFooter}
          </p>
        </div>
      </div>

      <div className="border-t border-text-inverse/14">
        <div className="mx-auto flex min-h-[50px] w-[min(1160px,calc(100%-52px))] items-center justify-between gap-[18px] py-3 max-[900px]:w-[min(calc(100%-42px),720px)] max-[620px]:w-[calc(100%-36px)] max-[620px]:flex-col max-[620px]:items-start max-[620px]:justify-center max-[620px]:gap-1">
          <p className="m-0 text-xs leading-[1.5] text-text-inverse-muted">
            {SITE_CONFIG.copyright}
          </p>
          <p className="m-0 text-xs leading-[1.5] text-text-inverse-muted">
            {SITE_CONFIG.vasCompliance}
          </p>
        </div>
      </div>
    </footer>
  );
}
