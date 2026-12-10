import { Link } from 'react-router-dom';
import { useAppContext } from '../../../context/AppContext';

const CHART_QUARTERS = [
  { label: 'Q1', revenueHeight: '58%', profitHeight: '36%' },
  { label: 'Q2', revenueHeight: '70%', profitHeight: '46%' },
  { label: 'Q3', revenueHeight: '82%', profitHeight: '58%' },
  { label: 'Q4', revenueHeight: '95%', profitHeight: '72%' },
];

export default function HeroSection() {
  const { selectServiceAndGoContact } = useAppContext();

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_76%_45%,rgba(58,113,83,0.34),transparent_36%),linear-gradient(125deg,var(--color-brand-deep),var(--color-brand-primary)_64%,var(--color-brand-surface))] pt-[82px] pb-[100px] text-text-inverse before:pointer-events-none before:absolute before:top-[-280px] before:right-[-130px] before:h-[650px] before:w-[650px] before:rounded-full before:border before:border-bg-tint/13 before:content-[''] after:pointer-events-none after:absolute after:top-[-215px] after:right-[-65px] after:h-[520px] after:w-[520px] after:rounded-full after:border after:border-bg-tint/9 after:content-[''] [&_:focus-visible]:outline-focus-ring-inverse max-[900px]:pt-[68px] max-[900px]:pb-[83px] max-[620px]:pt-[54px] max-[620px]:pb-[70px]"
    >
      <div className="relative z-[1] mx-auto grid w-[min(1160px,calc(100%-52px))] grid-cols-2 items-center gap-[52px] max-[1050px]:gap-8 max-[900px]:w-[min(calc(100%-42px),720px)] max-[900px]:grid-cols-1 max-[900px]:gap-8 max-[620px]:w-[calc(100%-36px)]">
        <div className="reveal max-w-[570px]">
          <div className="mb-[22px] flex w-fit items-center gap-[9px] rounded-pill border border-text-inverse/22 bg-text-inverse/8 px-[14px] py-[7px] text-xs font-semibold leading-[1.4] tracking-[0.02em] text-text-inverse">
            <span
              className="h-[7px] w-[7px] shrink-0 rounded-full bg-brand-lime shadow-[0_0_0_4px_rgba(201,229,120,0.16)]"
              aria-hidden="true"
            />
            <span>Chuẩn mực Kế toán Việt Nam &amp; Pháp luật Thuế hiện hành</span>
          </div>

          <h1 className="mt-0 mb-5 max-w-[650px] font-heading text-[clamp(36px,4.6vw,56px)] font-extrabold leading-[1.14] tracking-[-0.04em] text-text-inverse max-[620px]:text-[clamp(32px,9.5vw,44px)]">
            Giải pháp Kế toán &amp; Thuế trọn gói –
            <span className="mt-2 block font-serif text-[0.82em] font-semibold italic leading-[1.24] tracking-[-0.01em] text-brand-lime">
              An tâm vận hành, tối ưu chi phí
            </span>
          </h1>

          <p className="m-0 max-w-[520px] text-base leading-[1.75] text-text-inverse-muted">
            Đồng hành cùng doanh nghiệp vừa và nhỏ (SME) thiết lập hệ thống sổ
            sách minh bạch, kê khai thuế chính xác đúng hạn với bảng phí rõ
            ràng, không phát sinh chi phí ẩn.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/#lien-he"
              onClick={() => selectServiceAndGoContact('')}
              className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-[10px] rounded-sm border border-brand-lime bg-brand-lime px-[22px] text-base font-bold leading-[1.25] text-brand-deep shadow-[0_8px_22px_rgba(0,0,0,0.14)] transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-lime-hover hover:bg-brand-lime-hover"
            >
              <span>Nhận tư vấn miễn phí</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12H19M19 12L13 6M19 12L13 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link
              to="/#bang-gia"
              className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-[10px] rounded-sm border border-text-inverse/42 bg-transparent px-[22px] text-base font-bold leading-[1.25] text-text-inverse transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-text-inverse hover:bg-text-inverse/12"
            >
              Xem bảng giá dịch vụ
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3">
            <div className="flex items-center gap-2 text-xs font-medium leading-[1.4] text-text-inverse-muted">
              <svg
                className="h-4 w-4 shrink-0 text-brand-lime"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M20 6L9 17L4 12"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Ký hợp đồng cam kết bồi thường 100%</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium leading-[1.4] text-text-inverse-muted">
              <svg
                className="h-4 w-4 shrink-0 text-brand-lime"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M20 6L9 17L4 12"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Trọn gói chỉ từ 500.000đ / tháng</span>
            </div>
          </div>
        </div>

        <div className="reveal relative pt-3 pr-1.5 pb-7 pl-0 max-[620px]:pr-0">
          <div className="relative ml-auto max-w-[520px] rotate-[1deg] rounded-lg border border-text-inverse/72 bg-bg-paper p-[22px] text-text-primary shadow-[0_32px_80px_rgba(0,0,0,0.25)] dark:border-border-strong max-[1050px]:p-[18px] max-[900px]:mx-auto max-[900px]:rotate-0 max-[620px]:w-full max-[620px]:p-4">
            <div className="flex items-center justify-between gap-3 border-b border-border-subtle pb-4 max-[620px]:flex-wrap">
              <div className="flex flex-col">
                <span className="text-xs font-bold uppercase leading-[1.4] tracking-[0.06em] text-text-muted">
                  Báo cáo Quản trị &amp; Thuế
                </span>
                <strong className="mt-1 font-heading text-base font-bold leading-[1.35] text-brand-primary dark:text-text-primary">
                  Kỳ kê khai Quý IV / 2026
                </strong>
              </div>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-pill bg-bg-tint px-2.5 py-1.5 text-xs font-bold leading-[1.2] text-accent-eyebrow">
                <span
                  className="h-[7px] w-[7px] rounded-full bg-brand-green shadow-[0_0_0_3px_rgba(47,117,76,0.16)]"
                  aria-hidden="true"
                />
                Đã đối soát 100%
              </span>
            </div>

            <div className="my-4 grid grid-cols-2 gap-2.5">
              <div className="min-w-0 rounded-sm border border-border-subtle bg-bg-cream p-3">
                <span className="block text-xs leading-[1.4] text-text-muted">
                  Chi phí thuế tối ưu
                </span>
                <strong className="mt-1 mb-0.5 block font-heading text-2xl font-extrabold leading-[1.2] tracking-[-0.04em] tabular-nums text-success">
                  -18.4%
                </strong>
                <span className="block text-xs leading-[1.4] text-text-muted">
                  Hợp lệ theo Thông tư 78
                </span>
              </div>
              <div className="min-w-0 rounded-sm border border-border-subtle bg-bg-cream p-3">
                <span className="block text-xs leading-[1.4] text-text-muted">
                  Hồ sơ đúng hạn
                </span>
                <strong className="mt-1 mb-0.5 block font-heading text-2xl font-extrabold leading-[1.2] tracking-[-0.04em] tabular-nums text-brand-primary dark:text-brand-lime">
                  100%
                </strong>
                <span className="block text-xs leading-[1.4] text-text-muted">
                  GTGT, TNCN, TNDN
                </span>
              </div>
            </div>

            <div className="rounded-md border border-border-subtle bg-bg-paper px-3 pt-[14px] pb-2.5 dark:bg-bg-cream">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold leading-[1.4] text-text-secondary">
                <span>Cân đối Doanh thu &amp; Chi phí hợp lý</span>
                <span className="flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-text-muted">
                  <i
                    className="ml-1 inline-block h-2 w-2 rounded-full bg-brand-primary dark:bg-chart-forest-top"
                    aria-hidden="true"
                  />
                  Doanh thu
                  <i
                    className="ml-1 inline-block h-2 w-2 rounded-full bg-chart-green-dot"
                    aria-hidden="true"
                  />
                  Lợi nhuận ròng
                </span>
              </div>
              <div
                className="relative mt-3 flex h-32 items-end justify-around gap-3 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_30px,var(--color-border-subtle)_31px)] px-2.5"
                aria-hidden="true"
              >
                {CHART_QUARTERS.map((quarter) => (
                  <div
                    className="flex h-full flex-col items-center justify-end gap-1.5"
                    key={quarter.label}
                  >
                    <div className="flex h-[100px] items-end gap-[5px]">
                      <span
                        className="block w-[15px] origin-bottom animate-bar-rise rounded-t-[4px] rounded-b-[1px] bg-[linear-gradient(180deg,var(--color-chart-forest-top),var(--color-chart-forest-bottom))]"
                        style={{ height: quarter.revenueHeight }}
                      />
                      <span
                        className="block w-[15px] origin-bottom animate-bar-rise rounded-t-[4px] rounded-b-[1px] bg-[linear-gradient(180deg,var(--color-chart-green-top),var(--color-chart-green-bottom))] [animation-delay:0.12s]"
                        style={{ height: quarter.profitHeight }}
                      />
                    </div>
                    <small className="text-xs font-semibold leading-[1.2] text-text-muted">
                      {quarter.label}
                    </small>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-[14px] grid gap-2">
              <div className="flex items-center gap-2 text-xs leading-[1.45] text-text-secondary">
                <span
                  className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-bg-tint text-xs font-extrabold text-success"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span>Tờ khai thuế GTGT &amp; Hóa đơn điện tử đã khớp</span>
                <strong className="ml-auto whitespace-nowrap text-xs font-bold text-accent-eyebrow">
                  Hoàn tất
                </strong>
              </div>
              <div className="flex items-center gap-2 text-xs leading-[1.45] text-text-secondary">
                <span
                  className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-bg-tint text-xs font-extrabold text-success"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span>Sổ cái, Sổ chi tiết tài khoản 111–911</span>
                <strong className="ml-auto whitespace-nowrap text-xs font-bold text-accent-eyebrow">
                  Chuẩn mực
                </strong>
              </div>
            </div>

            <div className="absolute right-[-14px] bottom-1 flex items-center gap-2.5 rounded-sm border border-border-subtle bg-bg-paper px-[14px] py-2.5 shadow-md dark:border-border-strong max-[620px]:static max-[620px]:mt-[14px]">
              <svg
                className="h-6 w-6 shrink-0 text-success"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 2L4 5V11C4 16.55 7.4 21.74 12 23C16.6 21.74 20 16.55 20 11V5L12 2Z"
                  fill="currentColor"
                  fillOpacity="0.16"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M9 12L11 14L15 10"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div>
                <strong className="block text-xs font-bold leading-[1.35] text-brand-primary dark:text-text-primary">
                  0 Rủi ro
                </strong>
                <small className="mt-0.5 block text-xs leading-[1.35] text-text-muted">
                  Kiểm soát hóa đơn rủi ro
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
