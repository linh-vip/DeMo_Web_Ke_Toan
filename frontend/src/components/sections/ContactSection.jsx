import { PRICING_SELECT_OPTIONS } from '../../data/pricingData';
import { SITE_CONFIG } from '../../data/siteConfig';
import SectionHeader from '../common/SectionHeader';
import './ContactSection.css';

export default function ContactSection({
  values,
  errors,
  refs,
  onChange,
  onSubmit,
}) {
  return (
    <section
      className="contact-section section-padding"
      id="lien-he"
      aria-labelledby="contact-heading"
    >
      <div className="container contact-grid">
        <div className="contact-info reveal">
          <SectionHeader
            eyebrow="Kết nối chuyên gia"
            title="Đăng ký tư vấn giải pháp miễn phí"
            description="Để lại thông tin doanh nghiệp của bạn. Chuyên gia thuế của MK sẽ liên hệ khảo sát nhanh và gửi bảng báo giá chi tiết trong vòng 30 phút làm việc."
            align="left"
            titleId="contact-heading"
          />

          <div className="quick-contact-cards">
            <div className="quick-card">
              <div className="quick-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M22 16.92V19.92C22 20.47 21.55 20.92 21 20.92C10.51 20.92 2 12.41 2 1.92C2 1.37 2.45 0.92 3 0.92H6C6.55 0.92 7 1.37 7 1.92C7 3.17 7.2 4.38 7.57 5.51C7.68 5.86 7.59 6.24 7.33 6.5L5.5 8.33C7.07 11.42 9.58 13.93 12.67 15.5L14.5 13.67C14.76 13.41 15.14 13.32 15.49 13.43C16.62 13.8 17.83 14 19.08 14C19.63 14 20.08 14.45 20.08 15V16.92H22Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <span className="quick-label">Hotline tư vấn trực tiếp</span>
                <a href={SITE_CONFIG.hotlineHref} className="quick-value">
                  {SITE_CONFIG.hotline}
                </a>
              </div>
            </div>

            <div className="quick-card">
              <div className="quick-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21 11.5C21 16.19 16.97 20 12 20C10.51 20 9.11 19.66 7.88 19.05L3 20.5L4.45 16.25C3.53 14.87 3 13.24 3 11.5C3 6.81 7.03 3 12 3C16.97 3 21 6.81 21 11.5Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <span className="quick-label">Zalo OA Hỗ trợ hồ sơ</span>
                <a
                  href={SITE_CONFIG.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quick-value"
                >
                  {SITE_CONFIG.zaloDisplay}
                </a>
              </div>
            </div>

            <div className="quick-card">
              <div className="quick-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M12 7V12L15 14"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <span className="quick-label">Giờ làm việc</span>
                <strong className="quick-value">
                  {SITE_CONFIG.workingHours}
                </strong>
              </div>
            </div>
          </div>
        </div>

        <div className="lead-form-wrapper reveal">
          <form
            id="consultForm"
            className="lead-form"
            onSubmit={onSubmit}
            noValidate
          >
            <h3 className="form-heading">Thông tin nhận tư vấn</h3>

            <div className={`form-group${errors.fullName ? ' has-error' : ''}`}>
              <label htmlFor="fullName">
                Họ và tên <span className="required">*</span>
              </label>
              <input
                ref={refs.fullName}
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Ví dụ: Nguyễn Văn An"
                autoComplete="name"
                value={values.fullName}
                onChange={(e) => onChange('fullName', e.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? 'fullNameError' : undefined
                }
                required
              />
              <span className="error-msg" id="fullNameError" role="alert">
                {errors.fullName || ''}
              </span>
            </div>

            <div className={`form-group${errors.phone ? ' has-error' : ''}`}>
              <label htmlFor="phone">
                Số điện thoại <span className="required">*</span>
              </label>
              <input
                ref={refs.phone}
                type="tel"
                id="phone"
                name="phone"
                placeholder="Ví dụ: 0908 123 456"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => onChange('phone', e.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'phoneError' : undefined}
                required
              />
              <span className="error-msg" id="phoneError" role="alert">
                {errors.phone || ''}
              </span>
            </div>

            <div
              className={`form-group${errors.companyTaxId ? ' has-error' : ''}`}
            >
              <label htmlFor="companyTaxId">
                Tên công ty / Mã số thuế <span className="required">*</span>
              </label>
              <input
                ref={refs.companyTaxId}
                type="text"
                id="companyTaxId"
                name="companyTaxId"
                placeholder="Ví dụ: Công ty TNHH ABC - MST 0312345678"
                value={values.companyTaxId}
                onChange={(e) => onChange('companyTaxId', e.target.value)}
                aria-invalid={Boolean(errors.companyTaxId)}
                aria-describedby={
                  errors.companyTaxId ? 'companyTaxIdError' : undefined
                }
                required
              />
              <span className="error-msg" id="companyTaxIdError" role="alert">
                {errors.companyTaxId || ''}
              </span>
            </div>

            <div
              className={`form-group${
                errors.selectedService ? ' has-error' : ''
              }`}
            >
              <label htmlFor="selectedService">
                Dịch vụ / Gói chi phí quan tâm{' '}
                <span className="required">*</span>
              </label>
              <select
                ref={refs.selectedService}
                id="selectedService"
                name="selectedService"
                value={values.selectedService}
                onChange={(e) => onChange('selectedService', e.target.value)}
                aria-invalid={Boolean(errors.selectedService)}
                aria-describedby={
                  errors.selectedService ? 'selectedServiceError' : undefined
                }
                required
              >
                <option value="">-- Chọn dịch vụ hoặc gói chi phí --</option>
                {PRICING_SELECT_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <span
                className="error-msg"
                id="selectedServiceError"
                role="alert"
              >
                {errors.selectedService || ''}
              </span>
            </div>

            <button type="submit" className="btn btn-primary btn-submit">
              Gửi yêu cầu tư vấn ngay
            </button>
            <p className="form-privacy">
              Thông tin của Quý khách được bảo mật tuyệt đối và chỉ sử dụng để
              tư vấn nghiệp vụ.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
