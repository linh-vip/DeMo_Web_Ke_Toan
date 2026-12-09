# MK | Dịch vụ Kế toán & Tư vấn Thuế

Dự án Landing Page giới thiệu dịch vụ Kế toán & Tư vấn Thuế MK, xây dựng bằng **React + Vite + CSS thuần** với kiến trúc module hóa, chuẩn truy cập (WCAG AA `>= 4.5:1`) và đồng bộ dữ liệu báo giá.

## Cấu trúc thư mục

```text
9_12/
├── README.md
├── project.log                        # Nhật ký quá trình khởi tạo và phát triển dự án
└── frontend/                          # Ứng dụng React (Vite)
    ├── index.html                     # Điểm vào HTML, tải Google Fonts (Inter & Plus Jakarta Sans)
    ├── package.json
    ├── vite.config.js                 # Cấu hình Vite + React
    └── src/
        ├── App.jsx                    # Component gốc ghép nối 7 section, Toast & FloatingZalo
        ├── main.jsx                   # Điểm khởi chạy React, import tokens/reset/global/animations
        │
        ├── assets/
        │   └── icons/
        │       └── LogoMK.jsx         # Component SVG logo MK dùng chung cho Header & Footer
        │
        ├── styles/
        │   ├── tokens.css             # Biến màu ngữ nghĩa WCAG AA (>= 4.5:1), thang cỡ chữ 12px–44px
        │   ├── reset.css              # CSS reset, smooth-scroll, input 16px, :focus-visible
        │   ├── global.css             # Lớp dùng chung (.container, .section-padding, .btn)
        │   └── animations.css         # Hiệu ứng .reveal / .is-visible & prefers-reduced-motion
        │
        ├── data/
        │   ├── siteConfig.js          # Menu điều hướng, thông tin pháp lý & liên hệ MK
        │   ├── metricsData.js         # 4 chỉ số năng lực (10+, 500+, 100%, 0)
        │   ├── servicesData.js        # 4 dịch vụ kế toán & thuế cốt lõi
        │   ├── pricingData.js         # Nguồn dữ liệu giá duy nhất (Quý / Năm -15% & options Form)
        │   ├── processData.js         # Quy trình làm việc 4 bước chuẩn mực
        │   └── commitmentData.js      # Cam kết bồi thường 100%, 3 trụ cột & 3 đánh giá khách hàng
        │
        ├── hooks/
        │   ├── useScrollReveal.js     # IntersectionObserver kích hoạt animation cuộn trang
        │   └── useConsultationForm.js # State, validate SĐT VN, auto-focus lỗi & prefill dịch vụ
        │
        └── components/
            ├── common/
            │   ├── SkipLink.jsx / .css       # Nút "Bỏ qua điều hướng" focus vào #main
            │   ├── SectionHeader.jsx / .css  # Tiêu đề chung cho các section
            │   ├── Toast.jsx / .css          # Thông báo trạng thái (role="status", bottom-center)
            │   └── FloatingZalo.jsx / .css   # Nút chat Zalo cố định góc dưới phải
            │
            ├── layout/
            │   ├── Header.jsx / .css         # Thanh điều hướng cố định, menu desktop/mobile
            │   └── Footer.jsx / .css         # Chân trang tái sử dụng LogoMK & thông tin pháp lý
            │
            └── sections/
                ├── HeroSection.jsx / .css        # Khối mở đầu & Dashboard Quản trị Thuế
                ├── MetricsSection.jsx / .css     # 4 chỉ số nổi bật & hiệu ứng counter-up
                ├── ServicesSection.jsx / .css    # Lưới 4 dịch vụ cốt lõi
                ├── PricingSection.jsx / .css     # Bảng giá 3 gói & chuyển đổi Quý / Năm (-15%)
                ├── ProcessSection.jsx / .css     # Quy trình làm việc 4 bước
                ├── CommitmentSection.jsx / .css  # Cam kết 100% & đánh giá khách hàng
                └── ContactSection.jsx / .css     # Kênh liên hệ trực tiếp & Form đăng ký tư vấn
```

## Chạy dự án

```powershell
cd frontend
npm install
npm run dev
```

Build production:

```powershell
cd frontend
npm run build
```
