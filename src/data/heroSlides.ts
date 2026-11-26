import { PageId } from './translations';

export interface HeroSlideConfig {
  id: string;
  shortLabel: string;
  kicker: string;
  heading: string;
  highlights?: string[];
  useInteractiveCapabilities?: boolean;
  primaryAction: {
    label: string;
    page: PageId;
    subTabId?: string;
  };
  secondaryAction: {
    label: string;
    page: PageId;
    subTabId?: string;
  };
  /** Optional custom background path per slide (defaults to Hero base background when omitted) */
  backgroundImage?: string;
}

export function getHeroSlides(
  isVi: boolean,
  defaultKicker: string,
  defaultHeading: string,
  defaultPrimaryLabel: string,
  defaultSecondaryLabel: string
): HeroSlideConfig[] {
  if (isVi) {
    return [
      {
        id: 'positioning',
        shortLabel: 'Định vị Thương hiệu SSG',
        kicker: defaultKicker,
        heading: defaultHeading,
        useInteractiveCapabilities: true,
        primaryAction: {
          label: defaultPrimaryLabel,
          page: 'solutions',
        },
        secondaryAction: {
          label: defaultSecondaryLabel,
          page: 'services',
        },
      },
      {
        id: 'erp-modernization',
        shortLabel: 'Hiện đại hóa Hệ thống ERP',
        kicker: 'ENTERPRISE ERP MODERNIZATION PARTNER',
        heading: 'Hiện đại hóa Hệ thống ERP cho Tăng trưởng Bền vững',
        highlights: [
          'CORE ERP UPGRADE',
          'CLOUD & HYBRID',
          'LOW-CODE & ESB',
          'DATA HUB & AI',
        ],
        primaryAction: {
          label: 'Giải pháp Hiện đại hóa',
          page: 'solutions',
        },
        secondaryAction: {
          label: 'Tư vấn Lộ trình',
          page: 'about',
          subTabId: 'contact',
        },
      },
      {
        id: 'case-study-banking',
        shortLabel: 'Case Study · Ngân hàng & Tài chính',
        kicker: 'CASE STUDY · NGÂN HÀNG & TÀI CHÍNH',
        heading: 'Chuẩn hóa Tài chính, Ngân sách & Mua sắm Toàn hàng',
        highlights: [
          '-55% THỜI GIAN LẬP NGÂN SÁCH',
          '100% KIỂM SOÁT HẠN MỨC',
          '300+ CHI NHÁNH ĐỒNG BỘ',
        ],
        primaryAction: {
          label: 'Xem Case Study',
          page: 'case-studies',
          subTabId: 'banking-erp-epm',
        },
        secondaryAction: {
          label: 'Tất cả Dự án',
          page: 'case-studies',
        },
      },
      {
        id: 'technology-oracle-ai',
        shortLabel: 'Công nghệ Oracle, Low-Code & AI',
        kicker: 'ORACLE PARTNER SINCE 2007 · AI & LOW-CODE',
        heading: 'Nền tảng Lõi Oracle ERP kết hợp Low-Code & AI',
        highlights: [
          'ORACLE EBS & FUSION CLOUD',
          'HYPERION EPM',
          'ORACLE APEX & MENDIX',
          'EMBEDDED AI',
        ],
        primaryAction: {
          label: 'Khám phá Công nghệ',
          page: 'technology',
          subTabId: 'platforms',
        },
        secondaryAction: {
          label: 'Hệ sinh thái Giải pháp',
          page: 'solutions',
        },
      },
      {
        id: 'services-end-to-end',
        shortLabel: 'Dịch vụ Tư vấn & Triển khai',
        kicker: 'TƯ VẤN · TRIỂN KHAI · HỖ TRỢ VẬN HÀNH',
        heading: 'Đồng hành Từ Lộ trình Số hóa đến Vận hành 24/7',
        highlights: [
          '50+ CHUYÊN GIA TƯ VẤN',
          '30+ KỸ THUẬT VIÊN',
          'CAM KẾT SLA TOÀN QUỐC',
          'HỖ TRỢ 24/7',
        ],
        primaryAction: {
          label: 'Danh mục Dịch vụ',
          page: 'services',
        },
        secondaryAction: {
          label: 'Liên hệ Tư vấn',
          page: 'about',
          subTabId: 'contact',
        },
      },
    ];
  }

  return [
    {
      id: 'positioning',
      shortLabel: 'SSG Corporate Positioning',
      kicker: defaultKicker,
      heading: defaultHeading,
      useInteractiveCapabilities: true,
      primaryAction: {
        label: defaultPrimaryLabel,
        page: 'solutions',
      },
      secondaryAction: {
        label: defaultSecondaryLabel,
        page: 'services',
      },
    },
    {
      id: 'erp-modernization',
      shortLabel: 'Enterprise ERP Modernization',
      kicker: 'ENTERPRISE ERP MODERNIZATION PARTNER',
      heading: 'Modernizing Enterprise ERP for Sustainable Growth',
      highlights: [
        'CORE ERP UPGRADE',
        'CLOUD & HYBRID',
        'LOW-CODE & ESB',
        'DATA HUB & AI',
      ],
      primaryAction: {
        label: 'Modernization Solutions',
        page: 'solutions',
      },
      secondaryAction: {
        label: 'Plan Your Roadmap',
        page: 'about',
        subTabId: 'contact',
      },
    },
    {
      id: 'case-study-banking',
      shortLabel: 'Case Study · Banking & Finance',
      kicker: 'CASE STUDY · BANKING & FINANCE',
      heading: 'Unified Financial Control & Procurement for Banking',
      highlights: [
        '-55% BUDGETING CYCLE',
        '100% REAL-TIME CONTROL',
        '300+ UNIFIED BRANCHES',
      ],
      primaryAction: {
        label: 'View Case Study',
        page: 'case-studies',
        subTabId: 'banking-erp-epm',
      },
      secondaryAction: {
        label: 'All Case Studies',
        page: 'case-studies',
      },
    },
    {
      id: 'technology-oracle-ai',
      shortLabel: 'Oracle ERP, Low-Code & AI',
      kicker: 'ORACLE PARTNER SINCE 2007 · AI & LOW-CODE',
      heading: 'Core Oracle ERP Powered by Low-Code & AI',
      highlights: [
        'ORACLE EBS & FUSION CLOUD',
        'HYPERION EPM',
        'ORACLE APEX & MENDIX',
        'EMBEDDED AI',
      ],
      primaryAction: {
        label: 'Explore Technology',
        page: 'technology',
        subTabId: 'platforms',
      },
      secondaryAction: {
        label: 'Solution Ecosystem',
        page: 'solutions',
      },
    },
    {
      id: 'services-end-to-end',
      shortLabel: 'Consulting & Delivery Services',
      kicker: 'CONSULTING · IMPLEMENTATION · OPERATIONS',
      heading: 'From Digital Roadmap to 24/7 Operations Support',
      highlights: [
        '50+ SOLUTION CONSULTANTS',
        '30+ ENGINEERS',
        'NATIONWIDE SLA',
        '24/7 SUPPORT',
      ],
      primaryAction: {
        label: 'Service Portfolio',
        page: 'services',
      },
      secondaryAction: {
        label: 'Consult With Us',
        page: 'about',
        subTabId: 'contact',
      },
    },
  ];
}
