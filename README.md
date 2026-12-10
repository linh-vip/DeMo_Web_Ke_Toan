# MK | Dịch vụ Kế toán & Tư vấn Thuế

Ứng dụng web đa trang (Multi-Page) giới thiệu Công ty TNHH Dịch vụ Kế toán & Tư vấn Thuế MK, xây dựng bằng **React + Vite + Tailwind CSS v4 + React Router DOM** theo kiến trúc module hóa, hỗ trợ chế độ Sáng / Tối (Light / Dark Mode), chuẩn truy cập (WCAG AA `>= 4.5:1`) và đồng bộ dữ liệu báo giá.

## Công nghệ sử dụng

- **React 19** (`react`, `react-dom`) & **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`) với biến CSS động (`:root` / `.dark`) và `@custom-variant dark`
- **React Router DOM 7** (`HashRouter` giúp điều hướng đa trang ổn định trên GitHub Pages)
- **Oxlint** (`npm run lint`) kiểm tra chất lượng mã nguồn

## Tính năng chính

- **Kiến trúc đa trang**: Trang chủ (`/`), Trang Về chúng tôi (`/ve-chung-toi`) và Trang 404 (`*`) dùng chung khung `MainLayout` (`Header`, `Footer`, `SkipLink`, `FloatingZalo`, `Toast`).
- **Light / Dark Mode**: Chuyển đổi tức thì trên Header (desktop & menu mobile), lưu lựa chọn vào `localStorage` (`mk-theme`), tự động nhận diện `prefers-color-scheme`, gắn class `.dark` trước khi render trong `index.html` để tránh chớp màn hình sáng, kèm xử lý `<canvas>` chuyển màu chữ logo giữ nguyên sắc vàng đồng gốc.
- **Responsive & Accessibility (WCAG AA >= 4.5:1)**:
  - Cỡ chữ tối thiểu `12px` trên mọi màn hình (`16px` cho ô nhập liệu để tránh tự phóng to trên iOS).
  - `CustomSelect` thay thế `<select>` mặc định với đầy đủ thuộc tính ARIA (`combobox` / `listbox`), đóng khi bấm ra ngoài và điều hướng bàn phím.
  - Hỗ trợ `:focus-visible`, `SkipLink` nhảy tới `#main`, thông báo `Toast` (`role="status"`, `aria-live="polite"`) hiển thị ngay dưới Header, và tôn trọng `prefers-reduced-motion`.
- **Đồng bộ gói giá & Form tư vấn**: Chuyển đổi chu kỳ thanh toán Quý / Năm (`-15%`) từ `pricingData.js`, tự động điền sẵn dịch vụ (`prefillService`) vào Form liên hệ, kiểm tra số điện thoại Việt Nam hợp lệ và auto-focus vào trường lỗi đầu tiên.

## Cấu trúc thư mục

```text
9_12/
├── .github/
│   └── workflows/
│       └── deploy.yml                         # Workflow CI/CD build và deploy lên GitHub Pages
├── .gitignore
├── README.md
├── project.log                                # Nhật ký quá trình khởi tạo và phát triển dự án
└── frontend/                                  # Ứng dụng React (Vite)
    ├── index.html                             # Khởi tạo theme sớm, tối ưu tải trang với font Times New Roman
    ├── package.json
    ├── vite.config.js                         # Cấu hình Vite + React + Tailwind CSS v4
    ├── .oxlintrc.json                         # Cấu hình linter (Oxlint)
    └── src/
        ├── App.jsx                            # Bọc AppProvider và AppRouter
        ├── main.jsx                           # Điểm khởi chạy React, nạp index.css
        ├── index.css                          # Design tokens (:root / .dark), @theme inline (Times New Roman), base & utilities (.reveal)
        │
        ├── assets/
        │   └── images/
        │       ├── logo-mk.png                # Logo thương hiệu MK
        │       └── team/                      # Ảnh chân dung đội ngũ chuyên gia
        │           ├── nguyen-minh-khang.jpg
        │           ├── tran-thao-vy.jpg
        │           └── le-quang-huy.jpg
        │
        ├── components/
        │   └── ui/
        │       ├── BrandLogo.jsx              # Logo MK dùng chung cho Header & Footer (xử lý canvas cho Dark Mode)
        │       ├── CustomSelect.jsx           # Custom Dropdown Tailwind + ARIA thay thế <select> mặc định
        │       ├── FloatingZalo.jsx           # Nút chat Zalo cố định góc dưới phải
        │       ├── SectionHeader.jsx          # Tiêu đề chuẩn dùng chung cho các section
        │       ├── SkipLink.jsx               # Nút "Bỏ qua điều hướng" focus vào #main
        │       └── Toast.jsx                  # Thông báo trạng thái cố định phía trên dưới Header (role="status")
        │
        ├── context/
        │   └── AppContext.jsx                 # Quản lý state Theme Sáng/Tối, Toast và prefill dịch vụ
        │
        ├── data/
        │   ├── aboutData.js                   # Nội dung Hero, Câu chuyện & Pháp lý, Giá trị cốt lõi, Đội ngũ, CTA
        │   ├── commitmentData.js              # Cam kết bồi thường 100%, 3 trụ cột & 3 đánh giá khách hàng
        │   ├── metricsData.js                 # 4 chỉ số năng lực (10+, 500+, 100%, 0)
        │   ├── pricingData.js                 # Nguồn dữ liệu giá duy nhất (Quý / Năm -15% & danh sách chọn dịch vụ)
        │   ├── processData.js                 # Quy trình làm việc 4 bước chuẩn mực
        │   ├── servicesData.js                # 4 dịch vụ kế toán & thuế cốt lõi
        │   └── siteConfig.js                  # Menu điều hướng, thông tin pháp lý & kênh liên hệ MK
        │
        ├── hooks/
        │   ├── useConsultationForm.js         # State, validate SĐT VN, auto-focus lỗi & reset form
        │   └── useScrollReveal.js             # IntersectionObserver kích hoạt hiệu ứng .reveal khi cuộn
        │
        ├── layouts/
        │   ├── MainLayout.jsx                 # Khung trang chung gồm SkipLink, Header, <Outlet />, Footer, FloatingZalo, Toast
        │   ├── Header.jsx                     # Thanh điều hướng cố định, nút chuyển Sáng/Tối & menu mobile
        │   └── Footer.jsx                     # Chân trang tái sử dụng BrandLogo & thông tin pháp lý
        │
        ├── pages/
        │   ├── Home/
        │   │   ├── HomePage.jsx               # Trang chủ kích hoạt useScrollReveal() & ghép 7 section
        │   │   └── sections/
        │   │       ├── HeroSection.jsx        # Khối mở đầu & Dashboard Quản trị Thuế Quý IV
        │   │       ├── MetricsSection.jsx     # 4 chỉ số nổi bật & hiệu ứng counter-up
        │   │       ├── ServicesSection.jsx    # Lưới 4 dịch vụ cốt lõi
        │   │       ├── PricingSection.jsx     # Bảng giá 3 gói & chuyển đổi Quý / Năm (-15%)
        │   │       ├── ProcessSection.jsx     # Quy trình làm việc 4 bước
        │   │       ├── CommitmentSection.jsx  # Cam kết 100% & đánh giá khách hàng
        │   │       └── ContactSection.jsx     # Kênh liên hệ trực tiếp & Form đăng ký tư vấn (CustomSelect)
        │   ├── About/
        │   │   ├── AboutPage.jsx              # Trang Về chúng tôi kích hoạt useScrollReveal() & ghép 5 section
        │   │   └── sections/
        │   │       ├── AboutHeroSection.jsx   # Tiêu đề sứ mệnh & 3 thẻ điểm nhấn
        │   │       ├── StoryAndLegalSection.jsx # Câu chuyện MK & Hồ sơ pháp lý (nút sao chép nhanh MST)
        │   │       ├── CoreValuesSection.jsx  # Lưới 2x2 hiển thị 4 giá trị cốt lõi
        │   │       ├── LeadershipTeamSection.jsx # Lưới 3 chuyên gia chủ chốt (ảnh chân dung + fallback initials)
        │   │       └── AboutCtaSection.jsx    # Banner đặt lịch rà soát sổ sách miễn phí & gọi Hotline
        │   └── NotFound/
        │       └── NotFoundPage.jsx           # Trang thông báo lỗi 404 điều hướng về Trang chủ / Liên hệ
        │
        └── routes/
            └── AppRouter.jsx                  # HashRouter, ScrollManager và định tuyến /, /ve-chung-toi, *
```

## Hướng dẫn chạy local

```powershell
cd frontend
npm install
npm run dev
```

Kiểm tra lint và build production:

```powershell
cd frontend
npm run lint
npm run build
```

## Triển khai GitHub Pages (GitHub Actions)

Quy trình triển khai tự động được cấu hình tại `.github/workflows/deploy.yml`:

- Tự động kích hoạt khi `push` lên nhánh `main` hoặc chạy thủ công qua `workflow_dispatch`.
- Cài đặt dependencies (`npm ci`) trên **Node.js 24** và build production trong `frontend/` với `--base=/${{ github.event.repository.name }}/`.
- Đóng gói thư mục `frontend/dist` và triển khai lên GitHub Pages qua `actions/upload-pages-artifact` và `actions/deploy-pages`.
