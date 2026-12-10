import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section
      className="bg-bg-cream py-24 max-[900px]:py-[78px] max-[620px]:py-16"
      aria-labelledby="not-found-heading"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-52px))] max-[900px]:w-[min(calc(100%-42px),720px)] max-[620px]:w-[calc(100%-36px)]">
        <div className="mx-auto max-w-[640px] rounded-lg border border-border-subtle bg-bg-paper px-8 py-12 text-center shadow-md max-[620px]:px-5 max-[620px]:py-9">
          <span className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase leading-[1.4] tracking-[0.14em] text-accent-eyebrow before:h-[2px] before:w-[18px] before:bg-brand-gold before:content-['']">
            Lỗi 404 • Không tìm thấy trang
          </span>

          <h1
            id="not-found-heading"
            className="mt-0 mb-3 font-heading text-[clamp(28px,3.2vw,38px)] font-bold leading-[1.2] tracking-[-0.04em] text-brand-primary dark:text-text-primary"
          >
            Đường dẫn không tồn tại hoặc đã được di chuyển
          </h1>

          <p className="mx-auto mt-0 mb-7 max-w-[480px] text-base leading-[1.7] text-text-secondary">
            Quý khách vui lòng kiểm tra lại địa chỉ truy cập hoặc quay về Trang
            chủ để xem thông tin dịch vụ kế toán và bảng phí của MK.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-brand-primary bg-brand-primary px-[22px] text-base font-bold leading-[1.25] text-text-inverse shadow-[0_8px_20px_rgba(18,59,48,0.14)] transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-soft hover:bg-brand-soft hover:shadow-[0_12px_25px_rgba(18,59,48,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 dark:border-brand-lime dark:bg-brand-lime dark:text-bg-cream dark:hover:border-brand-lime-hover dark:hover:bg-brand-lime-hover"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M19 12H5M5 12L11 6M5 12L11 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Quay về Trang chủ</span>
            </Link>

            <Link
              to="/#lien-he"
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-sm border border-border-strong bg-transparent px-[22px] text-base font-bold leading-[1.25] text-brand-primary transition-[transform,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-primary hover:bg-brand-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 dark:text-brand-lime dark:hover:border-brand-lime dark:hover:bg-brand-lime/10"
            >
              Liên hệ tư vấn
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
