import leQuangHuyAvatar from '../assets/images/team/le-quang-huy.jpg';
import nguyenMinhKhangAvatar from '../assets/images/team/nguyen-minh-khang.jpg';
import tranThaoVyAvatar from '../assets/images/team/tran-thao-vy.jpg';
import { SITE_CONFIG } from './siteConfig.js';

export const aboutHeroData = {
  eyebrow: 'Về MK Kế toán & Tư vấn Thuế',
  title: 'Đại lý thuế chuẩn mực đồng hành cùng doanh nghiệp SME Việt Nam',
  description:
    'Chúng tôi giúp doanh nghiệp vừa và nhỏ chuẩn hóa hệ thống sổ sách kế toán theo đúng quy định pháp luật, kiểm soát chặt chẽ rủi ro hóa đơn chứng từ và tối ưu nghĩa vụ thuế hợp pháp.',
  highlights: [
    'Đại lý thuế được cấp phép chính thức',
    'Tuân thủ VAS & Thông tư 133/200',
    'Cam kết bồi thường 100% bằng hợp đồng',
  ],
};

export const storyAndLegalData = {
  storyTitle: 'Kiến tạo nền tảng kế toán – thuế vững chắc cho doanh nghiệp SME',
  paragraphs: [
    'MK được xây dựng từ thực tế nhiều doanh nghiệp vừa và nhỏ tại Việt Nam phải gánh chi phí vận hành bộ máy kế toán nội bộ cao nhưng vẫn thường xuyên đối mặt với rủi ro sai sót hạch toán, chậm nộp tờ khai hoặc thiếu hồ sơ chứng minh khi cơ quan thuế thanh tra.',
    'Thay vì chỉ ghi chép số liệu thụ động cuối kỳ, MK vận hành theo mô hình Đại lý thuế chuẩn mực với quy trình kiểm soát chéo hai tầng giữa Kế toán viên và Kế toán trưởng. Mọi hóa đơn đầu vào – đầu ra và biến động chính sách thuế đều được rà soát định kỳ để phòng ngừa rủi ro từ sớm và tối ưu thuế đúng luật.',
    'Với triết lý minh bạch chi phí ngay từ khâu báo giá và cam kết trách nhiệm bằng văn bản hợp đồng, MK đồng hành giúp ban giám đốc nắm rõ bức tranh tài chính thực tế để an tâm mở rộng kinh doanh.',
  ],
  legalProfile: [
    {
      id: 'legal-name',
      label: 'Tên đầy đủ doanh nghiệp',
      value: SITE_CONFIG.legalName,
    },
    {
      id: 'tax-code',
      label: 'Mã số thuế',
      value: SITE_CONFIG.taxCode,
    },
    {
      id: 'license',
      label: 'Giấy phép hành nghề Đại lý thuế',
      value: SITE_CONFIG.license,
    },
    {
      id: 'address',
      label: 'Trụ sở chính',
      value: SITE_CONFIG.address,
    },
    {
      id: 'standards',
      label: 'Chuẩn mực áp dụng',
      value: 'VAS / TT 200 / TT 133',
    },
  ],
};

export const coreValuesData = [
  {
    id: 'chinh-xac-phap-luat',
    number: '01',
    title: 'Chính xác & Thượng tôn pháp luật',
    description:
      'Mọi nghiệp vụ hạch toán, lập báo cáo tài chính và kê khai thuế đều tuân thủ nghiêm ngặt Chuẩn mực Kế toán Việt Nam (VAS), Thông tư 200/133 và các văn bản thuế hiện hành.',
  },
  {
    id: 'bao-mat-nda',
    number: '02',
    title: 'Bảo mật dữ liệu tuyệt đối (NDA)',
    description:
      'Ký thỏa thuận bảo mật thông tin NDA ngay khi tiếp nhận hồ sơ; phân quyền truy cập chặt chẽ và lưu trữ chứng từ số hóa đa tầng nhằm bảo vệ tuyệt đối bí mật tài chính doanh nghiệp.',
  },
  {
    id: 'minh-bach-chi-phi',
    number: '03',
    title: 'Minh bạch chi phí ngay từ đầu',
    description:
      'Báo giá trọn gói dựa trên quy mô hóa đơn phát sinh thực tế, liệt kê đầy đủ từng hạng mục trong hợp đồng và cam kết không thu phụ phí ngoài thỏa thuận.',
  },
  {
    id: 'dong-hanh-giai-trinh',
    number: '04',
    title: 'Đồng hành giải trình đến cùng',
    description:
      'Không chỉ bàn giao sổ sách, đội ngũ chuyên gia MK trực tiếp chuẩn bị hồ sơ, làm việc và giải trình số liệu cùng doanh nghiệp trong suốt quá trình quyết toán, thanh tra thuế.',
  },
];

export const leadershipTeamData = [
  {
    id: 'giam-doc-dieu-hanh',
    initials: 'MK',
    avatar: nguyenMinhKhangAvatar,
    name: 'Ông Nguyễn Minh Khang',
    role: 'Giám đốc Điều hành / Đại lý thuế',
    credentials: 'Chứng chỉ hành nghề dịch vụ làm thủ tục về thuế',
    experience: 'Trên 12 năm kinh nghiệm quyết toán thuế',
    bio: 'Trực tiếp điều hành hoạt động Đại lý thuế tại MK và phụ trách soát xét rủi ro thuế trọng yếu cho doanh nghiệp thương mại, sản xuất và xây dựng qua nhiều kỳ thanh tra, quyết toán thuế.',
  },
  {
    id: 'giam-doc-chuyen-mon',
    initials: 'TV',
    avatar: tranThaoVyAvatar,
    name: 'Bà Trần Thảo Vy',
    role: 'Giám đốc Chuyên môn Kế toán',
    credentials: 'Chứng chỉ Kiểm toán viên CPA Việt Nam',
    experience: 'Chuyên sâu Thông tư 200 & tái cấu trúc sổ sách',
    bio: 'Phụ trách chuẩn hóa quy trình kiểm soát chéo nội bộ, thiết lập hệ thống tài khoản theo Thông tư 200/TT-BTC và trực tiếp chỉ đạo các dự án dọn dẹp, tái cấu trúc sổ sách nhiều năm.',
  },
  {
    id: 'truong-phong-tu-van-thue',
    initials: 'QH',
    avatar: leQuangHuyAvatar,
    name: 'Ông Lê Quang Huy',
    role: 'Trưởng phòng Tư vấn Pháp lý & Thuế SME',
    credentials: 'Chuyên gia tư vấn hoàn thuế GTGT & thanh tra thuế đa ngành',
    experience: 'Hơn 9 năm tư vấn thuế doanh nghiệp SME & FDI',
    bio: 'Chuyên trách thẩm định hồ sơ hoàn thuế GTGT hàng xuất khẩu, dự án đầu tư và tư vấn giải pháp phòng ngừa rủi ro hóa đơn, chi phí được trừ cho doanh nghiệp SME đa lĩnh vực.',
  },
];

export const aboutCtaData = {
  title: 'Đặt lịch rà soát sổ sách & đánh giá rủi ro thuế miễn phí',
  description:
    'Chuyên gia Đại lý thuế của MK sẽ trực tiếp khảo sát hiện trạng hóa đơn, tờ khai và hệ thống sổ sách doanh nghiệp của bạn, sau đó đề xuất phương án chuẩn hóa minh bạch chi phí.',
  buttonLabel: 'Đặt lịch rà soát sổ sách miễn phí',
  buttonHref: '/#lien-he',
};
