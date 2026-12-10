import { useEffect } from 'react';
import CustomSelect from '../../../components/ui/CustomSelect';
import SectionHeader from '../../../components/ui/SectionHeader';
import { useAppContext } from '../../../context/AppContext';
import { PRICING_SELECT_OPTIONS } from '../../../data/pricingData';
import { SITE_CONFIG } from '../../../data/siteConfig';
import { useConsultationForm } from '../../../hooks/useConsultationForm';

const FIELD_BASE_CLASS =
  'min-h-[46px] w-full rounded-sm border bg-bg-paper px-[14px] py-2.5 text-base leading-[1.5] text-text-primary transition-[border-color,background-color] duration-200 ease-out placeholder:text-text-placeholder placeholder:opacity-100 focus-visible:border-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 dark:bg-bg-cream dark:focus-visible:border-brand-lime';

export default function ContactSection({
  values: valuesProp,
  errors: errorsProp,
  refs: refsProp,
  onChange: onChangeProp,
  onSubmit: onSubmitProp,
}) {
  const { showToast, prefilledService, clearPrefilledService } =
    useAppContext();

  const {
    values: hookValues,
    errors: hookErrors,
    refs: hookRefs,
    handleChange,
    prefillService,
    handleSubmit,
  } = useConsultationForm({ onSuccess: showToast });

  const values = valuesProp ?? hookValues;
  const errors = errorsProp ?? hookErrors;
  const refs = refsProp ?? hookRefs;
  const onChange = onChangeProp ?? handleChange;
  const onSubmit = onSubmitProp ?? handleSubmit;

  useEffect(() => {
    if (!prefilledService) return;
    prefillService(prefilledService);
    clearPrefilledService();
  }, [prefilledService, prefillService, clearPrefilledService]);
  return (
    <section
      className="bg-bg-cream-dark py-24 max-[900px]:py-[78px] max-[620px]:py-16"
      id="lien-he"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto grid w-[min(1160px,calc(100%-52px))] grid-cols-[0.95fr_1.05fr] items-start gap-[44px] max-[900px]:w-[min(calc(100%-42px),720px)] max-[900px]:grid-cols-1 max-[900px]:gap-8 max-[620px]:w-[calc(100%-36px)]">
        <div className="reveal">
          <SectionHeader
            eyebrow="Kết nối chuyên gia"
            title="Đăng ký tư vấn giải pháp miễn phí"
            description="Để lại thông tin doanh nghiệp của bạn. Chuyên gia thuế của MK sẽ liên hệ khảo sát nhanh và gửi bảng báo giá chi tiết trong vòng 30 phút làm việc."
            align="left"
            titleId="contact-heading"
            compactBottom
          />

          <div className="grid gap-3 max-[900px]:grid-cols-3 max-[620px]:grid-cols-1">
            <div className="flex items-center gap-[14px] rounded-md border border-border-subtle bg-bg-paper p-4 shadow-sm max-[900px]:items-start max-[620px]:items-center">
              <div
                className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-bg-tint text-brand-primary dark:text-brand-lime"
                aria-hidden="true"
              >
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
                <span className="block text-xs font-semibold leading-[1.4] text-text-muted">
                  Hotline tư vấn trực tiếp
                </span>
                <a
                  href={SITE_CONFIG.hotlineHref}
                  className="mt-0.5 block [overflow-wrap:anywhere] text-sm font-bold leading-[1.45] text-brand-primary dark:text-brand-lime"
                >
                  {SITE_CONFIG.hotline}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-[14px] rounded-md border border-border-subtle bg-bg-paper p-4 shadow-sm max-[900px]:items-start max-[620px]:items-center">
              <div
                className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-bg-tint text-brand-primary dark:text-brand-lime"
                aria-hidden="true"
              >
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
                <span className="block text-xs font-semibold leading-[1.4] text-text-muted">
                  Zalo OA Hỗ trợ hồ sơ
                </span>
                <a
                  href={SITE_CONFIG.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 block [overflow-wrap:anywhere] text-sm font-bold leading-[1.45] text-brand-primary dark:text-brand-lime"
                >
                  {SITE_CONFIG.zaloDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-[14px] rounded-md border border-border-subtle bg-bg-paper p-4 shadow-sm max-[900px]:items-start max-[620px]:items-center">
              <div
                className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-bg-tint text-brand-primary dark:text-brand-lime"
                aria-hidden="true"
              >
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
                <span className="block text-xs font-semibold leading-[1.4] text-text-muted">
                  Giờ làm việc
                </span>
                <strong className="mt-0.5 block [overflow-wrap:anywhere] text-sm font-bold leading-[1.45] text-brand-primary dark:text-text-primary">
                  {SITE_CONFIG.workingHours}
                </strong>
              </div>
            </div>
          </div>
        </div>

        <div className="reveal rounded-lg border border-border-subtle bg-bg-paper p-7 shadow-md max-[620px]:px-4 max-[620px]:py-5">
          <form
            id="consultForm"
            className="grid gap-4"
            onSubmit={onSubmit}
            noValidate
          >
            <h3 className="mt-0 mb-1 font-heading text-xl font-bold leading-[1.35] text-brand-primary dark:text-text-primary">
              Thông tin nhận tư vấn
            </h3>

            <div className="grid gap-1.5">
              <label
                htmlFor="fullName"
                className="text-sm font-semibold leading-[1.4] text-text-primary"
              >
                Họ và tên <span className="text-danger">*</span>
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
                className={`${FIELD_BASE_CLASS} ${
                  errors.fullName ? 'border-danger' : 'border-border-strong'
                }`}
                required
              />
              <span
                className={`text-xs font-medium leading-[1.45] text-danger ${
                  errors.fullName ? 'block' : 'hidden'
                }`}
                id="fullNameError"
                role="alert"
              >
                {errors.fullName || ''}
              </span>
            </div>

            <div className="grid gap-1.5">
              <label
                htmlFor="phone"
                className="text-sm font-semibold leading-[1.4] text-text-primary"
              >
                Số điện thoại <span className="text-danger">*</span>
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
                className={`${FIELD_BASE_CLASS} ${
                  errors.phone ? 'border-danger' : 'border-border-strong'
                }`}
                required
              />
              <span
                className={`text-xs font-medium leading-[1.45] text-danger ${
                  errors.phone ? 'block' : 'hidden'
                }`}
                id="phoneError"
                role="alert"
              >
                {errors.phone || ''}
              </span>
            </div>

            <div className="grid gap-1.5">
              <label
                htmlFor="companyTaxId"
                className="text-sm font-semibold leading-[1.4] text-text-primary"
              >
                Tên công ty / Mã số thuế <span className="text-danger">*</span>
              </label>
              <input
                ref={refs.companyTaxId}
                type="text"
                id="companyTaxId"
                name="companyTaxId"
                placeholder="VD: Công ty ABC - MST 0312345678"
                value={values.companyTaxId}
                onChange={(e) => onChange('companyTaxId', e.target.value)}
                aria-invalid={Boolean(errors.companyTaxId)}
                aria-describedby={
                  errors.companyTaxId ? 'companyTaxIdError' : undefined
                }
                className={`${FIELD_BASE_CLASS} truncate ${
                  errors.companyTaxId ? 'border-danger' : 'border-border-strong'
                }`}
                required
              />
              <span
                className={`text-xs font-medium leading-[1.45] text-danger ${
                  errors.companyTaxId ? 'block' : 'hidden'
                }`}
                id="companyTaxIdError"
                role="alert"
              >
                {errors.companyTaxId || ''}
              </span>
            </div>

            <div className="grid gap-1.5">
              <label
                id="selectedServiceLabel"
                htmlFor="selectedService"
                className="text-sm font-semibold leading-[1.4] text-text-primary"
              >
                Dịch vụ / Gói chi phí quan tâm{' '}
                <span className="text-danger">*</span>
              </label>
              <CustomSelect
                ref={refs.selectedService}
                id="selectedService"
                name="selectedService"
                labelId="selectedServiceLabel"
                value={values.selectedService}
                options={PRICING_SELECT_OPTIONS}
                placeholder="-- Chọn dịch vụ hoặc gói chi phí --"
                onChange={(nextValue) => onChange('selectedService', nextValue)}
                hasError={Boolean(errors.selectedService)}
                ariaInvalid={Boolean(errors.selectedService)}
                ariaDescribedBy={
                  errors.selectedService ? 'selectedServiceError' : undefined
                }
                required
              />
              <span
                className={`text-xs font-medium leading-[1.45] text-danger ${
                  errors.selectedService ? 'block' : 'hidden'
                }`}
                id="selectedServiceError"
                role="alert"
              >
                {errors.selectedService || ''}
              </span>
            </div>

            <button
              type="submit"
              className="mt-1 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-sm border border-brand-primary bg-brand-primary px-[18px] text-base font-bold leading-[1.25] text-text-inverse shadow-[0_8px_20px_rgba(18,59,48,0.14)] transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-soft hover:bg-brand-soft hover:shadow-[0_12px_25px_rgba(18,59,48,0.2)] dark:border-brand-lime dark:bg-brand-lime dark:text-bg-cream dark:hover:border-brand-lime-hover dark:hover:bg-brand-lime-hover"
            >
              Gửi yêu cầu tư vấn ngay
            </button>
            <p className="m-0 text-center text-xs leading-[1.5] text-text-muted">
              Thông tin của Quý khách được bảo mật tuyệt đối và chỉ sử dụng để
              tư vấn nghiệp vụ.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
