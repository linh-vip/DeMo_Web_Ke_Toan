import LogoMK from '../../assets/icons/LogoMK';
import {
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICE_LINKS,
  SITE_CONFIG,
} from '../../data/siteConfig';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a
            href="#top"
            className="brand-logo footer-logo"
            aria-label="Về đầu trang Kế toán Thuế MK"
          >
            <span className="brand-icon-wrap" aria-hidden="true">
              <LogoMK className="brand-icon" rectFill="#FFFFFF" />
            </span>
            <span className="brand-text">
              <strong>{SITE_CONFIG.brandName}</strong>
              <small>{SITE_CONFIG.brandTagline}</small>
            </span>
          </a>
          <p className="footer-legal-name">
            <strong>{SITE_CONFIG.legalName}</strong>
          </p>
          <p className="footer-meta">
            <strong>Mã số thuế:</strong> {SITE_CONFIG.taxCode}
            <br />
            <strong>Giấy phép hành nghề Đại lý thuế:</strong>{' '}
            {SITE_CONFIG.license}
            <br />
            <strong>Địa chỉ:</strong> {SITE_CONFIG.address}
          </p>
        </div>

        <div className="footer-links">
          <h3>Liên kết nhanh</h3>
          <ul>
            {FOOTER_QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-links">
          <h3>Dịch vụ trọng tâm</h3>
          <ul>
            {FOOTER_SERVICE_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Thông tin liên hệ</h3>
          <p>
            Hotline:{' '}
            <a href={SITE_CONFIG.hotlineHref}>{SITE_CONFIG.hotline}</a>
          </p>
          <p>
            Zalo:{' '}
            <a
              href={SITE_CONFIG.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {SITE_CONFIG.zalo}
            </a>
          </p>
          <p>
            Email: <a href={SITE_CONFIG.emailHref}>{SITE_CONFIG.email}</a>
          </p>
          <p>Giờ làm việc: {SITE_CONFIG.workingHoursFooter}</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>{SITE_CONFIG.copyright}</p>
          <p>{SITE_CONFIG.vasCompliance}</p>
        </div>
      </div>
    </footer>
  );
}
