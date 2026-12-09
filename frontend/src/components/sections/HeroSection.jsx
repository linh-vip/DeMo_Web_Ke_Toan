import './HeroSection.css';

const CHART_QUARTERS = [
  { label: 'Q1', revenueHeight: '58%', profitHeight: '36%' },
  { label: 'Q2', revenueHeight: '70%', profitHeight: '46%' },
  { label: 'Q3', revenueHeight: '82%', profitHeight: '58%' },
  { label: 'Q4', revenueHeight: '95%', profitHeight: '72%' },
];

export default function HeroSection() {
  return (
    <section className="hero-section" id="hero">
      <div className="container hero-grid">
        <div className="hero-content reveal">
          <div className="hero-badge">
            <span className="badge-dot" aria-hidden="true" />
            <span>Chuẩn mực Kế toán Việt Nam &amp; Pháp luật Thuế hiện hành</span>
          </div>

          <h1 className="hero-title">
            Giải pháp Kế toán &amp; Thuế trọn gói –
            <span className="text-accent">
              An tâm vận hành, tối ưu chi phí
            </span>
          </h1>

          <p className="hero-subtitle">
            Đồng hành cùng doanh nghiệp vừa và nhỏ (SME) thiết lập hệ thống sổ
            sách minh bạch, kê khai thuế chính xác đúng hạn với bảng phí rõ
            ràng, không phát sinh chi phí ẩn.
          </p>

          <div className="hero-actions">
            <a href="#lien-he" className="btn btn-primary btn-lg">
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
            </a>
            <a href="#bang-gia" className="btn btn-outline btn-lg">
              Xem bảng giá dịch vụ
            </a>
          </div>

          <div className="hero-highlights">
            <div className="highlight-item">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M20 6L9 17L4 12"
                  stroke="#c9e578"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Ký hợp đồng cam kết bồi thường 100%</span>
            </div>
            <div className="highlight-item">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M20 6L9 17L4 12"
                  stroke="#c9e578"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Trọn gói chỉ từ 500.000đ / tháng</span>
            </div>
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="dashboard-card">
            <div className="dash-header">
              <div className="dash-title-group">
                <span className="dash-label">Báo cáo Quản trị &amp; Thuế</span>
                <strong className="dash-period">
                  Kỳ kê khai Quý IV / 2026
                </strong>
              </div>
              <span className="dash-status">
                <span className="status-pulse" aria-hidden="true" />
                Đã đối soát 100%
              </span>
            </div>

            <div className="dash-kpi-row">
              <div className="dash-kpi">
                <span className="kpi-name">Chi phí thuế tối ưu</span>
                <strong className="kpi-val text-green">-18.4%</strong>
                <span className="kpi-note">Hợp lệ theo Thông tư 78</span>
              </div>
              <div className="dash-kpi">
                <span className="kpi-name">Hồ sơ đúng hạn</span>
                <strong className="kpi-val">100%</strong>
                <span className="kpi-note">GTGT, TNCN, TNDN</span>
              </div>
            </div>

            <div className="dash-chart-box">
              <div className="chart-head">
                <span>Cân đối Doanh thu &amp; Chi phí hợp lý</span>
                <span className="chart-legend">
                  <i className="legend-dot forest" aria-hidden="true" />
                  Doanh thu
                  <i className="legend-dot green" aria-hidden="true" />
                  Lợi nhuận ròng
                </span>
              </div>
              <div className="bar-chart" aria-hidden="true">
                {CHART_QUARTERS.map((quarter) => (
                  <div className="bar-group" key={quarter.label}>
                    <div className="bars">
                      <span
                        className="bar bar-forest"
                        style={{ height: quarter.revenueHeight }}
                      />
                      <span
                        className="bar bar-green"
                        style={{ height: quarter.profitHeight }}
                      />
                    </div>
                    <small>{quarter.label}</small>
                  </div>
                ))}
              </div>
            </div>

            <div className="dash-footer-list">
              <div className="dash-check-row">
                <span className="check-badge" aria-hidden="true">
                  ✓
                </span>
                <span>Tờ khai thuế GTGT &amp; Hóa đơn điện tử đã khớp</span>
                <strong className="tag-done">Hoàn tất</strong>
              </div>
              <div className="dash-check-row">
                <span className="check-badge" aria-hidden="true">
                  ✓
                </span>
                <span>Sổ cái, Sổ chi tiết tài khoản 111–911</span>
                <strong className="tag-done">Chuẩn mực</strong>
              </div>
            </div>

            <div className="floating-shield">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 2L4 5V11C4 16.55 7.4 21.74 12 23C16.6 21.74 20 16.55 20 11V5L12 2Z"
                  fill="#22C55E"
                  fillOpacity="0.16"
                  stroke="#16A34A"
                  strokeWidth="2"
                />
                <path
                  d="M9 12L11 14L15 10"
                  stroke="#16A34A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div>
                <strong>0 Rủi ro</strong>
                <small>Kiểm soát hóa đơn rủi ro</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
