export const BILLING_CYCLES = {
  QUARTERLY: 'quarterly',
  YEARLY: 'yearly',
};

export const YEARLY_DISCOUNT_RATE = 0.15;

export function calculateYearlyMonthlyPrice(quarterlyMonthlyPrice) {
  return Math.round(quarterlyMonthlyPrice * (1 - YEARLY_DISCOUNT_RATE));
}

export function formatVnd(amount) {
  return `${amount.toLocaleString('vi-VN')}đ`;
}

export function getMonthlyPriceByCycle(plan, billingCycle) {
  return billingCycle === BILLING_CYCLES.YEARLY
    ? calculateYearlyMonthlyPrice(plan.quarterlyMonthlyPrice)
    : plan.quarterlyMonthlyPrice;
}

export function getPlanSelectValue(plan, billingCycle) {
  const cycleLabel =
    billingCycle === BILLING_CYCLES.YEARLY ? 'Theo Năm' : 'Theo Quý';
  const price = formatVnd(getMonthlyPriceByCycle(plan, billingCycle));
  return `${plan.name} - ${cycleLabel} (${price}/tháng)`;
}

export const PRICING_HEADER = {
  eyebrow: 'Chi phí rõ ràng – Trọn gói',
  title: 'Bảng giá Dịch vụ Kế toán Thuế',
  subtitle:
    'Báo giá niêm yết theo số lượng hóa đơn chứng từ phát sinh thực tế mỗi tháng. Cam kết ghi rõ từng hạng mục trong hợp đồng, tuyệt đối không thu phụ phí ngoài thỏa thuận.',
  discountPill: 'Tiết kiệm 15% khi đóng theo năm',
  quarterlyLabel: 'Thanh toán theo Quý',
  yearlyLabel: 'Thanh toán theo Năm',
};

export const PRICING_PLANS = [
  {
    id: 'khoi-nghiep',
    name: 'Gói Khởi Nghiệp',
    target:
      'Phù hợp doanh nghiệp mới thành lập, chưa phát sinh hóa đơn mua bán.',
    quarterlyMonthlyPrice: 500000,
    quota: 'Không phát sinh hóa đơn',
    isPopular: false,
    features: [
      {
        text: 'Nộp tờ khai thuế GTGT, TNCN trắng đúng hạn hàng quý',
        highlight: false,
      },
      {
        text: 'Nộp báo cáo tình hình sử dụng hóa đơn định kỳ',
        highlight: false,
      },
      {
        text: 'Tư vấn thủ tục thuế ban đầu, chữ ký số & hóa đơn điện tử',
        highlight: false,
      },
      {
        text: 'Lưu trữ hồ sơ thuế điện tử trên hệ thống đám mây',
        highlight: false,
      },
      {
        text: 'Hỗ trợ giải đáp vướng mắc thuế cơ bản qua Zalo 24/7',
        highlight: false,
      },
    ],
  },
  {
    id: 'tieu-chuan-sme',
    name: 'Gói Tiêu Chuẩn (SME)',
    target:
      'Dành cho doanh nghiệp dịch vụ, thương mại quy mô nhỏ & vừa đang hoạt động.',
    quarterlyMonthlyPrice: 1200000,
    quota: 'Dưới 30 hóa đơn / tháng',
    isPopular: true,
    popularBadge: 'Phổ biến nhất',
    features: [
      {
        text: 'Toàn bộ quyền lợi của Gói Khởi Nghiệp',
        highlight: false,
      },
      {
        text: 'Kiểm tra tính hợp lệ hóa đơn đầu vào – đầu ra hàng tháng',
        highlight: false,
      },
      {
        text: 'Hạch toán sổ sách kế toán, theo dõi công nợ & tồn kho',
        highlight: false,
      },
      {
        text: 'Cân đối doanh thu, chi phí hợp lý và tạm tính thuế TNDN',
        highlight: false,
      },
      {
        strongPrefix: 'Tặng kèm Lập Báo cáo tài chính năm',
        text: ' khi ký từ 12 tháng',
        highlight: true,
      },
    ],
  },
  {
    id: 'toan-dien',
    name: 'Gói Toàn Diện',
    target:
      'Dành cho doanh nghiệp Thương mại, Sản xuất, Xây dựng có phát sinh nhiều.',
    quarterlyMonthlyPrice: 2500000,
    quota: 'Từ 30 – 100 hóa đơn / tháng',
    isPopular: false,
    features: [
      {
        text: 'Kế toán trưởng giàu kinh nghiệm trực tiếp phụ trách 1-1',
        highlight: false,
      },
      {
        text: 'Tính giá thành sản xuất, định mức nguyên vật liệu, công trình',
        highlight: false,
      },
      {
        text: 'Lập bảng lương, hồ sơ BHXH & quyết toán thuế TNCN',
        highlight: false,
      },
      {
        text: 'Báo cáo quản trị lãi/lỗ chi tiết gửi Ban Giám đốc hàng quý',
        highlight: false,
      },
      {
        strongPrefix:
          'Trọn gói BCTC năm & Đại diện giải trình cơ quan thuế',
        text: '',
        highlight: true,
      },
    ],
  },
];

export const PRICING_NOTES = [
  {
    id: 'bctc-le',
    icon: 'i',
    title: 'Báo cáo tài chính lẻ:',
    content: 'Chỉ từ 1.500.000đ/năm nếu doanh nghiệp chỉ cần lập BCTC cuối năm.',
  },
  {
    id: 'don-dep-so-sach',
    icon: 'i',
    title: 'Dọn dẹp sổ sách cũ:',
    content:
      'Khảo sát miễn phí và báo giá trọn gói theo từng năm trước khi thực hiện.',
  },
  {
    id: 'chua-bao-gom-vat',
    icon: '✓',
    title: 'Giá chưa bao gồm VAT:',
    content:
      'Xuất hóa đơn GTGT đầy đủ, hợp lệ để doanh nghiệp hạch toán chi phí.',
  },
];

export const SINGLE_SERVICE_OPTIONS = [
  'Kế toán thuế trọn gói',
  'Lập báo cáo tài chính',
  'Quyết toán & Hoàn thuế',
  'Thành lập doanh nghiệp & Thay đổi GPKD',
];

export const PRICING_SELECT_OPTIONS = [
  ...PRICING_PLANS.flatMap((plan) => [
    getPlanSelectValue(plan, BILLING_CYCLES.QUARTERLY),
    getPlanSelectValue(plan, BILLING_CYCLES.YEARLY),
  ]),
  ...SINGLE_SERVICE_OPTIONS,
];
