export type Language = 'vi' | 'en';
export type PageId = 'home' | 'about' | 'services' | 'solutions' | 'technology' | 'case-studies' | 'industries' | 'contact';

export interface ServiceTab {
  id: string;
  code: string;
  category: 'oracle-erp' | 'extensions-ops';
  title: string;
  subtitle: string;
  overview: string;
  scopeOfWork: {
    heading: string;
    detail: string;
  }[];
  deliverables: string[];
  engagementModel: string;
}

export interface SolutionTab {
  id: string;
  code: string;
  name: string;
  platform: string;
  overview: string;
  functionalModules: {
    name: string;
    code: string;
    description: string;
  }[];
  technicalSpecs: {
    label: string;
    value: string;
  }[];
  targetEnterprises: string;
}

export interface IndustryRecord {
  id: string;
  code: string;
  name: string;
  englishSub: string;
  platform: string;
  summary: string;
  coreProcesses: string[];
  oracleModulesUsed: string[];
  valueOutcome: string;
}

export interface ProjectRecord {
  id: string;
  sector: string;
  clientProfile: string;
  platform: string;
  goLiveYear: string;
  scope: string;
  operationalOutcome: string;
}

export interface AboutTab {
  id: string;
  title: string;
  heading: string;
  paragraphs: string[];
  structuredItems?: {
    label: string;
    title: string;
    description: string;
  }[];
}

export interface ChallengeTopic {
  id: string;
  question: string;
  advisorySummary: string;
  recommendedCategory: string;
}

export interface ClientGroup {
  category: string;
  clients: string[];
}

export interface CorporateDictionary {
  nav: {
    home: string;
    about: string;
    services: string;
    solutions: string;
    technology: string;
    caseStudies: string;
    industries: string;
    contact: string;
    cta: string;
  };
  breadcrumb: {
    home: string;
  };
  home: {
    heroKicker: string;
    heroHeading: string;
    heroSubheading: string;
    primaryAction: string;
    secondaryAction: string;
    spotlightTitle: string;
    spotlightDesc: string;
    companyHighlights: {
      figure: string;
      unit: string;
      caption: string;
    }[];
    servicesIntroTitle: string;
    servicesIntroDesc: string;
    viewAllServices: string;
    solutionsIntroTitle: string;
    solutionsIntroDesc: string;
    viewAllSolutions: string;
    productsTitle: string;
    productsDesc: string;
    ssgProducts: {
      name: string;
      tag: string;
    }[];
    industriesIntroTitle: string;
    industriesIntroDesc: string;
    viewAllIndustries: string;
    clientsTitle: string;
    clientsDesc: string;
    clientGroups: ClientGroup[];
    interactivePromptTitle: string;
    interactivePromptSub: string;
    interactivePromptCta: string;
    challenges: ChallengeTopic[];
    bottomBannerTitle: string;
    bottomBannerDesc: string;
    bottomBannerBtn: string;
  };
  aboutPage: {
    pageTitle: string;
    pageSubtitle: string;
    tabs: AboutTab[];
  };
  servicesPage: {
    pageTitle: string;
    pageSubtitle: string;
    deliveryChain: string[];
    deliverySectionEyebrow: string;
    deliverySectionTitle: string;
    deliverySectionSubtitle: string;
    deliveryStages: {
      step: string;
      title: string;
      summary: string;
      highlights: string[];
    }[];
    scopeTitle: string;
    deliverablesTitle: string;
    engagementTitle: string;
    inquireBtn: string;
    tabs: ServiceTab[];
  };
  solutionsPage: {
    pageTitle: string;
    pageSubtitle: string;
    modulesHeading: string;
    specsHeading: string;
    suitabilityHeading: string;
    consultBtn: string;
    productsHeading: string;
    vendorsHeading: string;
    techStackHeading: string;
    ssgProducts: string[];
    vendorPlatforms: string[];
    techPlatforms: string[];
    tabs: SolutionTab[];
  };
  industriesPage: {
    pageTitle: string;
    pageSubtitle: string;
    sectorsTabLabel: string;
    projectsTabLabel: string;
    processesLabel: string;
    deployedModulesLabel: string;
    tableHeaders: {
      sector: string;
      profile: string;
      platform: string;
      scope: string;
      outcome: string;
    };
    sectors: IndustryRecord[];
    projects: ProjectRecord[];
    clientGroups: ClientGroup[];
  };
  contactPage: {
    pageTitle: string;
    pageSubtitle: string;
    directoryTitle: string;
    legalProfile: {
      vietnameseName: string;
      englishName: string;
      taxIdLabel: string;
      taxIdValue: string;
      foundedLabel: string;
      foundedValue: string;
    };
    hcmOffice: {
      name: string;
      address: string;
      phone: string;
      hotline: string;
      email: string;
    };
    hnOffice: {
      name: string;
      address: string;
      phone: string;
      hotline: string;
      email: string;
    };
    workingHoursLabel: string;
    workingHoursValue: string;
    quickTopicsHeading: string;
    quickTopicsDesc: string;
    formTitle: string;
    formDesc: string;
    fields: {
      fullName: string;
      titleRole: string;
      companyName: string;
      email: string;
      phone: string;
      inquiryType: string;
      inquiryOptions: string[];
      details: string;
      submit: string;
    };
    confirmation: {
      heading: string;
      body: string;
      newInquiry: string;
    };
  };
  footer: {
    companyFullName: string;
    englishFullName: string;
    taxCode: string;
    summary: string;
    sitemapTitle: string;
    servicesTitle: string;
    solutionsTitle: string;
    contactTitle: string;
    copyright: string;
    companyProfilePdfUrl?: string;
  };
}

export const corporateContent: Record<Language, CorporateDictionary> = {
  vi: {
    nav: {
      home: 'Trang chủ',
      about: 'Về SSG',
      services: 'Dịch vụ',
      solutions: 'Giải pháp',
      technology: 'Công nghệ',
      caseStudies: 'Case Study',
      industries: 'Ngành nghề & Khách hàng',
      contact: 'Liên hệ',
      cta: 'Tư vấn ngay',
    },
    breadcrumb: {
      home: 'Trang chủ',
    },
    home: {
      heroKicker: 'TRUE LEADER IN IT & MANAGEMENT CONSULTING',
      heroHeading: 'Đối tác Công nghệ Thông tin & Giải pháp Quản trị Tin cậy',
      heroSubheading:
        'DIGITAL TRANSFORMATION · ERP · FSS · CX · SYS & DATA MANAGEMENT · TECHNOLOGY',
      primaryAction: 'Hệ sinh thái Giải pháp',
      secondaryAction: 'Danh mục Dịch vụ',
      spotlightTitle: 'Năng lực Giải pháp & Sản phẩm SSG',
      spotlightDesc:
        'Enterprise Insight & Command Center · Workflow Intelligence & Automation · Operation Excellence · Financial Control & Performance · Growth & Market Response · IT Operation',
      companyHighlights: [
        {
          figure: '2007',
          unit: 'Năm thành lập',
          caption: 'TP.HCM & Hà Nội · Đối tác Oracle từ 2008',
        },
        {
          figure: '50+',
          unit: 'Chuyên gia Tư vấn',
          caption: 'Tư vấn quy trình & giải pháp quản trị',
        },
        {
          figure: '30+',
          unit: 'Kỹ sư Công nghệ',
          caption: 'Phát triển, tích hợp & vận hành 24/7',
        },
        {
          figure: '11+',
          unit: 'Giải pháp Chuyên ngành',
          caption: 'Đóng gói sẵn theo đặc thù lĩnh vực',
        },
      ],
      servicesIntroTitle: '4 Nhóm Dịch vụ Cốt lõi',
      servicesIntroDesc: 'Chuỗi giá trị xuyên suốt: Dịch vụ Tư vấn → Dịch vụ Triển khai → Hỗ trợ Vận hành.',
      viewAllServices: 'Chi tiết dịch vụ',
      solutionsIntroTitle: 'Giải pháp của SSG',
      solutionsIntroDesc: 'ERP · SCM · WMS · CX · HR · MES · PLM · EPM · EAM · RPA · Cybersecurity · AI Robotics',
      viewAllSolutions: 'Chi tiết giải pháp',
      productsTitle: '7 Sản phẩm Đóng gói của SSG',
      productsDesc: 'Các bộ giải pháp chuyên biệt mở rộng quanh Core ERP do SSG nghiên cứu và phát triển.',
      ssgProducts: [
        { name: 'Digital Office & Expense Control', tag: 'Văn phòng số & Kiểm soát chi phí' },
        { name: 'Central Master Data Hub', tag: 'Quản trị Dữ liệu Danh mục Tập trung' },
        { name: 'Payment Hub', tag: 'Cổng Thanh toán & Kết nối Ngân hàng' },
        { name: 'Point-of-Sales (POS)', tag: 'Hệ thống Điểm bán hàng' },
        { name: 'Cash Flow Management', tag: 'Quản trị & Dự báo Dòng tiền' },
        { name: 'Procurement Suite', tag: 'Quản trị Mua sắm & Nhà cung cấp' },
        { name: 'Loan Management', tag: 'Quản lý Tín dụng & Khoản vay' },
      ],
      industriesIntroTitle: '11 Giải pháp Đóng gói theo Ngành nghề',
      industriesIntroDesc: 'Triển khai thực tiễn tại Trụ sở TP.HCM và Văn phòng Hà Nội.',
      viewAllIndustries: 'Xem tất cả ngành nghề & khách hàng',
      clientsTitle: 'Khách hàng Tiêu biểu',
      clientsDesc: 'Đồng hành cùng các Ngân hàng, Tập đoàn Sản xuất, FMCG, Năng lượng và Bán lẻ hàng đầu.',
      clientGroups: [
        {
          category: 'Ngân hàng & Tài chính',
          clients: ['ACB', 'MB', 'VIB', 'HDBank', 'SHB', 'OCB', 'SeABank', 'LPBank', 'ABBank', 'PVcomBank', 'NCB', 'SCB', 'VietCapital Bank', 'Prudential', 'Bảo Minh', 'FE Credit', 'SHB Finance'],
        },
        {
          category: 'Sản xuất & Vật liệu Xây dựng',
          clients: ['Hoa Sen Group', 'Tôn Đông Á', 'Ống thép Minh Phú', 'Xi măng Nghi Sơn', 'Thiên Nam', 'Saigon Paper', 'MXP'],
        },
        {
          category: 'Tiêu dùng Nhanh & Bán lẻ',
          clients: ['Vinamilk', 'Unilever', 'Masan Group', 'Suntory PepsiCo', 'PepsiCo', 'Nutifood', 'AEON', 'ADC', 'Lucky Group'],
        },
        {
          category: 'Năng lượng, Logistics & Giáo dục',
          clients: ['PVOIL', 'PVFCCo', 'Trung Nam Group', 'Thuận Hải', 'Gemadept', 'GHN', 'Vietravel', 'Mai Linh', 'VNG Games', 'RMIT University'],
        },
      ],
      interactivePromptTitle: 'Hãy cho chúng tôi biết bạn quan tâm điều gì',
      interactivePromptSub: 'Chọn bài toán doanh nghiệp để nhận hướng tư vấn từ SSG:',
      interactivePromptCta: 'Nhận tư vấn chủ đề này',
      challenges: [
        {
          id: 'ch-01',
          question: 'Công ty tôi muốn triển khai ERP thì bắt đầu từ đâu?',
          advisorySummary: 'Khảo sát quy trình & Master Data · Thiết kế hệ thống tài khoản (COA) · Lộ trình triển khai Oracle Cloud / EBS.',
          recommendedCategory: 'Giải pháp Quản trị Doanh nghiệp (ERP)',
        },
        {
          id: 'ch-02',
          question: 'Chúng tôi đang dùng Oracle EBS, muốn nâng cấp thì cần gì?',
          advisorySummary: 'Đánh giá Custom Objects · Chuyển đổi dữ liệu lịch sử · Nâng cấp lên EBS R12.2 hoặc Oracle Fusion Cloud.',
          recommendedCategory: 'Nâng cấp & Tối ưu Hệ thống ERP',
        },
        {
          id: 'ch-03',
          question: 'SSG có giải pháp quản trị mua sắm không?',
          advisorySummary: 'Triển khai SSG Procurement Suite · Đấu thầu báo giá & Cổng nhà cung cấp · Kiểm soát ngân sách tự động.',
          recommendedCategory: 'SSG Procurement Suite',
        },
        {
          id: 'ch-04',
          question: 'Công ty cần quản lý quy trình phê duyệt và chi phí nội bộ.',
          advisorySummary: 'Triển khai Digital Office & Expense Control · Ma trận phê duyệt đa cấp · Duyệt nhanh trên Web & Mobile.',
          recommendedCategory: 'Digital Office & Expense Control',
        },
        {
          id: 'ch-05',
          question: 'Muốn làm dashboard quản trị và AI cho dữ liệu doanh nghiệp.',
          advisorySummary: 'Visionary Dashboard Command Center · Enterprise KPI & What-if Analysis · Embedded AI Agents & AI Chatbot.',
          recommendedCategory: 'Enterprise Insight & Workflow AI',
        },
        {
          id: 'ch-06',
          question: 'Cần tích hợp ERP với ngân hàng / e-invoice / core system.',
          advisorySummary: 'SSG Payment Hub & Central Master Data Hub · Enterprise Service Bus (ESB) · Đồng bộ Core System & e-Invoice.',
          recommendedCategory: 'Tích hợp Hệ thống & Payment Hub',
        },
        {
          id: 'ch-07',
          question: 'Gửi hồ sơ mời thầu cho SSG, hoặc nhu cầu hợp tác / ứng tuyển.',
          advisorySummary: 'Tiếp nhận Hồ sơ mời thầu (RFP) dự án ERP & CNTT · Hợp tác giải pháp · Tuyển dụng Tư vấn & Kỹ thuật viên.',
          recommendedCategory: 'Hồ sơ mời thầu (RFP) & Hợp tác',
        },
      ],
      bottomBannerTitle: 'Kết nối với Chuyên gia Tư vấn SSG',
      bottomBannerDesc: 'Trụ sở TP.HCM (Lutaco Tower) & Văn phòng Hà Nội (Savina Building).',
      bottomBannerBtn: 'Liên hệ ngay',
    },
    aboutPage: {
      pageTitle: 'Về Công ty Cổ phần Giải pháp Quản lý SSG',
      pageSubtitle: 'True Leader in IT & Management Consulting · Thành lập: 2007 · MST: 0305400820',
      tabs: [
        {
          id: 'overview',
          title: 'Tổng quan & Định hướng',
          heading: 'Đối tác tư vấn & triển khai CNTT uy tín tại Việt Nam từ năm 2007',
          paragraphs: [
            'Tư vấn và triển khai phần mềm quản trị doanh nghiệp (ERP, SCM, WMS, CX, EPM, MES).',
            'Xây dựng hạ tầng kỹ thuật công nghệ thông tin và quản trị hệ thống & dữ liệu.',
            'Phát triển phần mềm quản lý, phần mềm kỹ thuật và dịch vụ thuê ngoài CNTT.',
          ],
          structuredItems: [
            {
              label: 'Tầm nhìn',
              title: 'Đơn vị tư vấn & triển khai CNTT hàng đầu',
              description: 'Đồng hành cùng doanh nghiệp tối ưu hóa hiệu quả quản lý và vận hành.',
            },
            {
              label: 'Sứ mệnh',
              title: 'Cung cấp giải pháp phù hợp & hiệu quả nhất',
              description: 'Đáp ứng đúng đặc thù quản trị thông qua năng lực chuyên sâu và công nghệ tiên tiến.',
            },
            {
              label: 'Mạng lưới',
              title: 'Trụ sở TP.HCM & Văn phòng Hà Nội',
              description: 'Triển khai và hỗ trợ vận hành dự án cho các tập đoàn trên phạm vi toàn quốc.',
            },
          ],
        },
        {
          id: 'milestones',
          title: 'Hành trình Phát triển',
          heading: 'Các cột mốc phát triển trọng tâm của SSG từ năm 2007 đến nay',
          paragraphs: [
            'Hơn 18 năm phát triển bền vững cùng hệ sinh thái giải pháp Oracle và các nền tảng công nghệ hàng đầu.',
          ],
          structuredItems: [
            {
              label: '2007',
              title: 'Thành lập tại TP.HCM',
              description: 'Thành lập Công ty Cổ phần Giải pháp Quản lý SSG và đặt trụ sở chính tại TP.HCM.',
            },
            {
              label: '2008',
              title: 'Đối tác cao cấp Oracle',
              description: 'Trở thành Đối tác cao cấp của Oracle tại thị trường Việt Nam.',
            },
            {
              label: '2011',
              title: 'Mở rộng Văn phòng Hà Nội',
              description: 'Mở rộng hoạt động ra Hà Nội, triển khai các dự án khu vực phía Bắc.',
            },
            {
              label: '2013',
              title: 'Đối tác ERP ngành Sản xuất',
              description: 'Đối tác tư vấn CNTT & ERP dài hạn của nhiều khách hàng lớn trong lĩnh vực Sản xuất.',
            },
            {
              label: '2022',
              title: 'Số hóa & Tối ưu Nghiệp vụ',
              description: 'Triển khai các dự án Số hóa quy trình & Tối ưu nghiệp vụ trên nền tảng Oracle.',
            },
            {
              label: 'Đến nay',
              title: 'AI Doanh nghiệp & Core ERP',
              description: 'Nghiên cứu, phát triển & đóng gói giải pháp AI doanh nghiệp và sản phẩm mở rộng quanh Core ERP.',
            },
          ],
        },
        {
          id: 'people-culture',
          title: 'Con người & Văn hóa',
          heading: 'Đội ngũ chuyên gia giàu kinh nghiệm & Văn hóa “Cùng thắng”',
          paragraphs: [
            'Phương châm xây dựng văn hóa: “Công ty chúng ta là một ngôi nhà chung” và tinh thần hợp tác “Cùng thắng” (Win-Win).',
          ],
          structuredItems: [
            {
              label: '50+ Chuyên gia',
              title: 'Tư vấn Nghiệp vụ & Giải pháp',
              description: 'Am hiểu sâu quy trình quản trị Tài chính, Sản xuất, Chuỗi cung ứng, Ngân hàng & Bán lẻ.',
            },
            {
              label: '30+ Kỹ thuật viên',
              title: 'Kỹ sư Phát triển & Tích hợp',
              description: 'Chuyên môn cao về Oracle, .NET Core, APEX, Power Platform, Mendix, React, Node.js.',
            },
            {
              label: 'Giá trị Văn hóa',
              title: 'Ngôi nhà chung · Cùng thắng',
              description: 'Đoàn kết nội bộ, tận tâm đồng hành để mang lại giá trị thực tiễn cho khách hàng.',
            },
          ],
        },
      ],
    },
    servicesPage: {
      pageTitle: 'Dịch vụ Tư vấn, Triển khai & Vận hành',
      pageSubtitle: '8 danh mục dịch vụ chuyên sâu từ Triển khai & Hiện đại hóa Oracle ERP đến Tích hợp, Mở rộng và Vận hành 24/7.',
      deliveryChain: ['01. Dịch vụ Tư vấn', '02. Dịch vụ Triển khai', '03. Hỗ trợ Vận hành'],
      deliverySectionEyebrow: 'Quy trình triển khai',
      deliverySectionTitle: 'Chuẩn hóa theo 3 giai đoạn',
      deliverySectionSubtitle: 'Khép kín từ hoạch định kiến trúc đến vận hành bền vững.',
      deliveryStages: [
        {
          step: '01',
          title: 'Tư vấn',
          summary: 'Đánh giá hiện trạng, phân tích Fit-Gap và thiết kế kiến trúc mục tiêu.',
          highlights: [
            'Khảo sát & Fit-Gap',
            'Kiến trúc To-Be',
            'Lộ trình & Rủi ro',
          ],
        },
        {
          step: '02',
          title: 'Triển khai',
          summary: 'Cấu hình lõi, phát triển tích hợp, chuyển đổi dữ liệu và Go-Live.',
          highlights: [
            'Cấu hình & Tích hợp API',
            'Chuyển đổi dữ liệu sạch',
            'Kiểm thử UAT & Go-Live',
          ],
        },
        {
          step: '03',
          title: 'Vận hành',
          summary: 'Ứng trực theo SLA, tối ưu hiệu năng và đồng hành mở rộng dài hạn.',
          highlights: [
            'Hỗ trợ SLA 24/7',
            'Tối ưu hiệu năng',
            'Mở rộng phân hệ',
          ],
        },
      ],
      scopeTitle: 'Hạng mục dịch vụ',
      deliverablesTitle: 'Kết quả bàn giao',
      engagementTitle: 'Mô hình hợp tác',
      inquireBtn: 'Đặt lịch tư vấn dịch vụ',
      tabs: [
        {
          id: 'oracle-erp-implementation',
          code: 'SRV-01',
          category: 'oracle-erp',
          title: 'Triển khai Oracle ERP',
          subtitle: 'Oracle E-Business Suite · Oracle Fusion Cloud ERP',
          overview: 'Tư vấn chuyển đổi số, chuẩn hóa quy trình nghiệp vụ và triển khai trọn gói hệ thống lõi Oracle E-Business Suite & Oracle Fusion Cloud ERP theo thông lệ quốc tế, bản địa hóa đầy đủ chuẩn Kế toán Việt Nam (VAS) và IFRS.',
          scopeOfWork: [
            {
              heading: 'Khảo sát Quy trình & Thiết kế Kiến trúc (Blueprint)',
              detail: 'Đánh giá hiện trạng vận hành (DX Assessment), chuẩn hóa quy trình liên phòng ban, danh mục dữ liệu chủ (Master Data) và hệ thống tài khoản.',
            },
            {
              heading: 'Triển khai Phân hệ Tài chính, Mua sắm & Chuỗi cung ứng',
              detail: 'Cấu hình và triển khai chuẩn hóa Financials, Procurement, Inventory, Order Management, Manufacturing, Costing và Asset Management.',
            },
            {
              heading: 'Bản địa hóa Báo cáo VAS, IFRS & Thuế Việt Nam',
              detail: 'Xây dựng trọn bộ báo cáo tài chính theo Thông tư 200, hợp nhất đa đơn vị, quản trị đa tiền tệ và tích hợp hóa đơn điện tử.',
            },
            {
              heading: 'Kiểm thử Nghiệp vụ (CRP/UAT) & Chuyển đổi Go-Live',
              detail: 'Tổ chức kiểm thử theo kịch bản thực tế từng ngành, chuyển đổi số dư an toàn và đồng hành trực tiếp cùng đội ngũ vận hành giai đoạn Go-Live.',
            },
          ],
          deliverables: [
            'Hồ sơ Khảo sát & Thiết kế Giải pháp chuẩn (Solution Blueprint)',
            'Hệ thống Oracle EBS / Fusion Cloud ERP vận hành thực tế',
            'Bộ báo cáo quản trị & Báo cáo chuẩn VAS / IFRS bản địa hóa',
            'Tài liệu hướng dẫn vận hành & Chuyển giao năng lực đội ngũ nội bộ',
          ],
          engagementModel: 'Triển khai trọn gói theo từng giai đoạn nghiệm thu (Turnkey Milestone-Based)',
        },
        {
          id: 'epm-netsuite',
          code: 'SRV-02',
          category: 'oracle-erp',
          title: 'Giải pháp Tài chính & EPM',
          subtitle: 'Oracle Hyperion EPM · Oracle NetSuite · IFRS Consolidation',
          overview: 'Chuẩn hóa hệ thống lập kế hoạch ngân sách, kiểm soát vượt hạn mức thời gian thực, hợp nhất báo cáo tài chính tập đoàn đa công ty và triển khai Cloud ERP tinh gọn với Oracle NetSuite.',
          scopeOfWork: [
            {
              heading: 'Hoạch định & Kiểm soát Ngân sách (Planning & Budgeting)',
              detail: 'Xây dựng mô hình lập ngân sách đa chiều từ đơn vị đến tập đoàn, phân bổ chi phí tự động và phân tích kịch bản (What-if Analysis).',
            },
            {
              heading: 'Hợp nhất Tài chính Tập đoàn (Financial Consolidation)',
              detail: 'Tự động hóa loại trừ giao dịch nội bộ, quy đổi đa tiền tệ, lập báo cáo hợp nhất chuẩn VAS / IFRS và rút ngắn chu kỳ khóa sổ.',
            },
            {
              heading: 'Phân tích Lợi nhuận & Giá thành (Profitability & Costing)',
              detail: 'Đo lường biên lợi nhuận theo chi nhánh, sản phẩm, kênh phân phối và khách hàng phục vụ quyết định của Ban Điều hành.',
            },
            {
              heading: 'Triển khai Oracle NetSuite Cloud ERP',
              detail: 'Giải pháp Cloud ERP linh hoạt cho doanh nghiệp tăng trưởng nhanh, công ty con hoặc đơn vị thành viên cần triển khai gọn trong 3–5 tháng.',
            },
          ],
          deliverables: [
            'Mô hình Lập ngân sách & Hợp nhất tài chính trên Oracle EPM',
            'Hệ thống kiểm soát hạn mức chi tiêu thời gian thực gắn liền ERP',
            'Bộ Dashboard điều hành CFO & Báo cáo quản trị đa chiều',
            'Hệ thống Oracle NetSuite cấu hình chuẩn hóa theo đặc thù ngành',
          ],
          engagementModel: 'Triển khai trọn gói theo phân hệ hoặc tích hợp đồng bộ với Core ERP',
        },
        {
          id: 'erp-modernization-upgrade',
          code: 'SRV-03',
          category: 'oracle-erp',
          title: 'Nâng cấp ERP & Chuyển đổi Dữ liệu',
          subtitle: 'ERP Modernization · EBS Upgrade · Cloud Migration · Data Cleansing',
          overview: 'Hiện đại hóa hệ thống ERP hiện hữu an toàn, không gián đoạn hoạt động sản xuất kinh doanh — từ nâng cấp phiên bản Oracle EBS, chuyển dịch sang Cloud/Hybrid đến chuẩn hóa, làm sạch và chuyển đổi dữ liệu lịch sử quy mô lớn.',
          scopeOfWork: [
            {
              heading: 'Đánh giá Hiện trạng & Lộ trình Hiện đại hóa ERP',
              detail: 'Rà soát toàn bộ tùy biến cũ (CEMLI/Customizations), đánh giá rủi ro kỹ thuật và lập lộ trình nâng cấp hoặc chuyển dịch Cloud tối ưu chi phí.',
            },
            {
              heading: 'Nâng cấp Phiên bản Oracle EBS & Chuyển dịch Cloud',
              detail: 'Nâng cấp Oracle EBS lên phiên bản mới nhất hoặc chuyển đổi liền mạch sang Oracle Fusion Cloud ERP theo phương pháp giảm thiểu thời gian downtime.',
            },
            {
              heading: 'Chuẩn hóa, Làm sạch & Chuyển đổi Dữ liệu (Data Migration)',
              detail: 'Trích xuất, đối chiếu, làm sạch dữ liệu danh mục và giao dịch lịch sử nhiều năm với cơ chế kiểm soát đối soát tự động 100% độ chính xác.',
            },
            {
              heading: 'Tái kiến trúc Tùy biến bằng Low-Code & Clean Core',
              detail: 'Chuyển các chức năng đặc thù ra lớp mở rộng độc lập (APEX/Mendix) giúp giữ lõi ERP sạch chuẩn, dễ bảo trì và sẵn sàng nâng cấp về sau.',
            },
          ],
          deliverables: [
            'Báo cáo Đánh giá Kiến trúc & Lộ trình Hiện đại hóa ERP',
            'Hệ thống ERP sau nâng cấp / Cloud Migration vận hành ổn định',
            'Bộ công cụ, kịch bản đối soát & Hồ sơ kiểm chứng dữ liệu chuyển đổi',
            'Kế hoạch Cutover & Dự phòng (Rollback) đảm bảo an toàn tuyệt đối',
          ],
          engagementModel: 'Dự án Nâng cấp / Hiện đại hóa chuyên biệt theo cam kết thời gian gián đoạn tối thiểu',
        },
        {
          id: 'oracle-database-oci',
          code: 'SRV-04',
          category: 'oracle-erp',
          title: 'Cơ sở dữ liệu & Tối ưu Hệ thống',
          subtitle: 'Oracle Database · Oracle Cloud Infrastructure (OCI) · Performance Tuning',
          overview: 'Thiết kế kiến trúc, quản trị vận hành, bảo mật và tinh chỉnh hiệu năng chuyên sâu (Fining & Tuning) cho hệ thống Cơ sở dữ liệu Oracle và hạ tầng Oracle Cloud Infrastructure (OCI) có lưu lượng giao dịch lớn.',
          scopeOfWork: [
            {
              heading: 'Thiết kế Kiến trúc High Availability & Disaster Recovery',
              detail: 'Triển khai Oracle RAC, Data Guard, cơ chế sao lưu – phục hồi (RMAN) đảm bảo tính sẵn sàng cao và đáp ứng mục tiêu RPO/RTO khắt khe.',
            },
            {
              heading: 'Tối ưu Hiệu năng Hệ thống (Fining & Performance Tuning)',
              detail: 'Phân tích AWR/ASH, tối ưu truy vấn SQL trọng yếu, cấu trúc chỉ mục, phân vùng dữ liệu (Partitioning) và bộ nhớ giúp tăng tốc xử lý ERP.',
            },
            {
              heading: 'Chuyển dịch & Vận hành Oracle Cloud Infrastructure (OCI)',
              detail: 'Tư vấn định cỡ hạ tầng, chuyển dịch workload ERP/Database lên OCI an toàn và tối ưu chi phí vận hành hạ tầng đám mây.',
            },
            {
              heading: 'Bảo mật Cơ sở dữ liệu, Nâng cấp Patch & Health Check',
              detail: 'Rà soát lỗ hổng, mã hóa dữ liệu (TDE), kiểm soát phân quyền truy cập và cập nhật bản vá bảo mật định kỳ theo chuẩn ngân hàng – tập đoàn.',
            },
          ],
          deliverables: [
            'Báo cáo Health Check & Tối ưu hiệu năng trước/sau tinh chỉnh',
            'Kiến trúc Oracle Database HA/DR hoặc hạ tầng OCI hoàn chỉnh',
            'Quy trình sao lưu, diễn tập phục hồi thảm họa & Giám sát cảnh báo',
            'Bộ khuyến nghị tối ưu bản quyền và năng lực mở rộng dài hạn',
          ],
          engagementModel: 'Dự án tối ưu chuyên đề, chuyển dịch hạ tầng hoặc dịch vụ quản trị DBA định kỳ',
        },
        {
          id: 'system-integration',
          code: 'SRV-05',
          category: 'extensions-ops',
          title: 'Tích hợp Hệ thống & Dữ liệu',
          subtitle: 'ESB & Data Hub · Master Data Hub (MDM) · Payment Hub · AI & RPA',
          overview: 'Xây dựng trục tích hợp dữ liệu tập trung kết nối liền mạch Core ERP với Core Banking, Hóa đơn điện tử, POS, Kho vận và các hệ thống vệ tinh theo thời gian thực, kết hợp tự động hóa quy trình & AI.',
          scopeOfWork: [
            {
              heading: 'Trục Tích hợp Doanh nghiệp (ESB) & API Gateway',
              detail: 'Thiết kế kiến trúc tích hợp chuẩn hóa, xử lý giao dịch lưu lượng lớn (hàng triệu vận đơn/hóa đơn) với cơ chế hàng đợi và đối soát tự động.',
            },
            {
              heading: 'Quản trị Dữ liệu Chủ Tập trung (Central Master Data Hub)',
              detail: 'Đồng bộ hóa danh mục khách hàng, nhà cung cấp, vật tư, sản phẩm xuyên suốt toàn bộ hệ sinh thái ứng dụng tránh sai lệch dữ liệu.',
            },
            {
              heading: 'Tích hợp Ngân hàng (Payment Hub) & Hóa đơn Điện tử',
              detail: 'Kết nối Host-to-Host trực tiếp với các ngân hàng thương mại cho thanh toán/thu hộ tự động và đồng bộ phát hành hóa đơn điện tử 2 chiều.',
            },
            {
              heading: 'Tự động hóa Quy trình & Embedded AI Agents',
              detail: 'Tự động hóa tác vụ lặp lại bằng n8n, RPA và nhúng AI Agents hỗ trợ kiểm tra chứng từ, trích xuất hóa đơn và cảnh báo bất thường.',
            },
          ],
          deliverables: [
            'Kiến trúc trục tích hợp ESB / API Gateway & Giám sát tập trung',
            'Các luồng đồng bộ thời gian thực ERP – Ngân hàng – POS – e-Invoice',
            'Hệ thống đối soát tự động & Cảnh báo lỗi giao dịch tức thời',
            'Tài liệu đặc tả API, quy chuẩn dữ liệu chủ (MDM) & Vận hành',
          ],
          engagementModel: 'Dự án tích hợp chuyên đề hoặc triển khai song song cùng hệ thống Core ERP',
        },
        {
          id: 'custom-development',
          code: 'SRV-06',
          category: 'extensions-ops',
          title: 'Phát triển Ứng dụng & Mở rộng ERP',
          subtitle: 'Oracle APEX · Mendix · Power Platform · .NET Core · React · Node.js',
          overview: 'Thiết kế và phát triển các ứng dụng đặc thù, cổng nghiệp vụ Web/Mobile và bộ sản phẩm mở rộng quanh Core ERP trên nền tảng Low-Code hiện đại giúp đáp ứng nhanh nhu cầu kinh doanh mà vẫn giữ lõi ERP tinh gọn.',
          scopeOfWork: [
            {
              heading: 'Ứng dụng Mở rộng quanh Core ERP (SSG Suites)',
              detail: 'Triển khai và tinh chỉnh Digital Office, Expense Control, Procurement Portal, POS, Loan Management và Cash Flow đồng bộ trực tiếp với ERP.',
            },
            {
              heading: 'Phát triển Nhanh trên Nền tảng Low-Code Doanh nghiệp',
              detail: 'Xây dựng ứng dụng phê duyệt, báo cáo, cổng nhà cung cấp/đại lý tốc độ cao trên Oracle APEX, Mendix và Microsoft Power Platform.',
            },
            {
              heading: 'Phát triển Phần mềm Chuyên biệt (Full-Stack Custom Dev)',
              detail: 'Thiết kế kiến trúc Microservices, ứng dụng Web & Mobile theo đặc thù nghiệp vụ bằng .NET Core, Node.js, React với tiêu chuẩn bảo mật cao.',
            },
            {
              heading: 'Cổng Thông tin Khách hàng, Đại lý & Điều hành Di động',
              detail: 'Số hóa trải nghiệm đặt hàng đa kênh, tra cứu công nợ, duyệt chứng từ trên di động cho lãnh đạo và đội ngũ kinh doanh hiện trường.',
            },
          ],
          deliverables: [
            'Ứng dụng Web / Mobile hoàn chỉnh tích hợp đồng bộ với Core ERP',
            'Mã nguồn chuẩn hóa, tài liệu kiến trúc kỹ thuật & Thiết kế UI/UX',
            'Bộ kịch bản kiểm thử tự động, bảo mật và hiệu năng chịu tải',
            'Chuyển giao vận hành, bảo hành kỹ thuật và đào tạo quản trị viên',
          ],
          engagementModel: 'Phát triển trọn gói theo phạm vi (Fixed-Scope) hoặc đội ngũ Agile theo sprint',
        },
        {
          id: 'maintenance-training',
          code: 'SRV-07',
          category: 'extensions-ops',
          title: 'Bảo trì Vận hành & Đào tạo',
          subtitle: 'AMS · 24/7 SLA Support · System Health Check · User Training',
          overview: 'Đồng hành vận hành ổn định sau Go-Live với dịch vụ quản trị ứng dụng (AMS), hỗ trợ xử lý sự cố theo cam kết SLA toàn quốc và các chương trình đào tạo chuyên sâu giúp đội ngũ doanh nghiệp làm chủ hoàn toàn hệ thống.',
          scopeOfWork: [
            {
              heading: 'Hỗ trợ Vận hành Ứng dụng (Application Management - AMS)',
              detail: 'Tiếp nhận, phân loại và xử lý sự cố nghiệp vụ lẫn kỹ thuật (L1/L2/L3) cho Oracle ERP, EPM và các ứng dụng vệ tinh theo cam kết SLA.',
            },
            {
              heading: 'Giám sát Chủ động & Bảo trì Phòng ngừa Định kỳ',
              detail: 'Theo dõi hiệu năng, xử lý nhanh các điểm nghẽn cuối tháng/kỳ khóa sổ, cập nhật bản vá và kiểm tra sức khỏe hệ thống định kỳ.',
            },
            {
              heading: 'Cải tiến Liên tục & Bổ sung Báo cáo Nghiệp vụ',
              detail: 'Điều chỉnh quy trình, bổ sung báo cáo quản trị mới và tinh chỉnh phân quyền khi doanh nghiệp mở rộng chi nhánh hoặc thay đổi chính sách.',
            },
            {
              heading: 'Đào tạo Chuyển giao (Key Users, End Users & IT Admin)',
              detail: 'Tổ chức đào tạo thực hành theo vai trò cho bộ phận tài chính, vận hành, quản trị hệ thống và xây dựng thư viện tài liệu hướng dẫn chuẩn.',
            },
          ],
          deliverables: [
            'Kênh tiếp nhận & Giám sát xử lý yêu cầu (Helpdesk / SLA Tracking)',
            'Báo cáo tình trạng vận hành, SLA và khuyến nghị cải tiến định kỳ',
            'Hồ sơ xử lý sự cố (Knowledge Base) & Tài liệu vận hành cập nhật',
            'Chương trình & Giáo trình đào tạo thực hành cho đội ngũ nội bộ',
          ],
          engagementModel: 'Hợp đồng Bảo trì & Hỗ trợ Vận hành hàng năm (AMC / SLA Retainer)',
        },
        {
          id: 'it-outsourcing',
          code: 'SRV-08',
          category: 'extensions-ops',
          title: 'Thuê ngoài CNTT & Offshore (ODC)',
          subtitle: 'Dedicated ERP Consultants · Oracle DBA · Software Engineers · ODC',
          overview: 'Cung cấp nhanh nguồn lực chuyên gia ERP, DBA và kỹ sư phần mềm giàu kinh nghiệm thực chiến tại ngân hàng – tập đoàn lớn, hoặc vận hành Trung tâm Phát triển Phần mềm chuyên trách (ODC) tối ưu chi phí cho doanh nghiệp.',
          scopeOfWork: [
            {
              heading: 'Cung cấp Chuyên gia Tư vấn & Kỹ thuật ERP (Onsite / Hybrid)',
              detail: 'Bổ sung nhanh Functional Consultant, Technical Consultant (PL/SQL, OAF, APEX, Fusion) và Solution Architect đồng hành trực tiếp cùng dự án.',
            },
            {
              heading: 'Trung tâm Phát triển Phần mềm Chuyên trách (ODC)',
              detail: 'Thiết lập đội ngũ phát triển và kiểm thử (BA, Dev, QA, PM) dành riêng cho lộ trình sản phẩm số dài hạn theo quy trình Agile/Scrum.',
            },
            {
              heading: 'Chuyên gia Quản trị Cơ sở dữ liệu & Hạ tầng (Managed DBA)',
              detail: 'Đội ngũ Oracle DBA và kỹ sư hệ thống giàu kinh nghiệm đảm trách giám sát, vận hành và tối ưu hóa hạ tầng CNTT doanh nghiệp.',
            },
            {
              heading: 'Kiểm soát Chất lượng, Bảo mật & Quản trị Năng suất',
              detail: 'Cam kết tiêu chuẩn bảo mật thông tin NDA, đánh giá KPI năng suất định kỳ và cơ chế nhân sự dự phòng đảm bảo tiến độ liên tục.',
            },
          ],
          deliverables: [
            'Đội ngũ chuyên gia đúng chuẩn năng lực, sẵn sàng tham gia dự án nhanh',
            'Báo cáo tiến độ, năng suất (Timesheet / Velocity) minh bạch hàng tháng',
            'Cam kết bảo mật dữ liệu doanh nghiệp & Sở hữu trí tuệ tuyệt đối',
            'Cơ chế mở rộng quy mô linh hoạt theo từng giai đoạn dự án',
          ],
          engagementModel: 'Hợp đồng cung cấp nhân sự chuyên trách (Time & Material) hoặc Trung tâm ODC dài hạn',
        },
      ],
    },
    solutionsPage: {
      pageTitle: 'Hệ sinh thái Giải pháp & Sản phẩm SSG',
      pageSubtitle: '6 nhóm giải pháp chuỗi giá trị, 7 sản phẩm đóng gói SSG và nền tảng công nghệ đối tác.',
      modulesHeading: 'Các phân hệ trong nhóm giải pháp',
      specsHeading: 'Nền tảng & Công nghệ',
      suitabilityHeading: 'Vai trò trong doanh nghiệp',
      consultBtn: 'Yêu cầu Tư vấn Giải pháp',
      productsHeading: '7 Sản phẩm Đóng gói của SSG',
      vendorsHeading: 'Đối tác & Nền tảng Giải pháp',
      techStackHeading: 'Công nghệ Phát triển & Tự động hóa',
      ssgProducts: [
        'Digital Office & Expense Control',
        'Central Master Data Hub',
        'Payment Hub',
        'Point-of-Sales (POS)',
        'Cash Flow Management',
        'Procurement Suite',
        'Loan Management',
      ],
      vendorPlatforms: [
        'Oracle E-Business Suite',
        'Oracle Fusion Applications',
        'Oracle Hyperion',
        'NetSuite',
        'Microsoft',
        'Siemens',
        'Kinaxis',
        'ManageEngine',
        'SAS',
        'iDempiere',
        'HwaCom Systems',
        'dbiz',
      ],
      techPlatforms: [
        'Oracle APEX',
        'Power Platform',
        'Mendix',
        '.NET Core',
        'n8n',
        'Node.js',
        'React',
      ],
      tabs: [
        {
          id: 'insight-command',
          code: 'SOL-01',
          name: '1. Enterprise Insight & Command Center',
          platform: 'Decision · Quản trị Điều hành & Phân tích',
          overview: 'Trung tâm chỉ huy dữ liệu, phân tích kịch bản và trợ lý AI hỗ trợ ra quyết định.',
          functionalModules: [
            {
              name: 'Enterprise KPI',
              code: 'KPI',
              description: 'Hệ thống chỉ số hiệu suất toàn doanh nghiệp',
            },
            {
              name: 'Scenario / What-if Analysis',
              code: 'WIA',
              description: 'Phân tích kịch bản & Dự báo điều hành',
            },
            {
              name: 'Risk & Compliance Monitoring',
              code: 'RCM',
              description: 'Giám sát rủi ro & Tuân thủ quy định',
            },
            {
              name: 'Visionary Dashboard Command Center',
              code: 'VDC',
              description: 'Bảng điều khiển trực quan thời gian thực',
            },
            {
              name: 'Intranet & AI Chatbot',
              code: 'AIC',
              description: 'Cổng thông tin nội bộ & Trợ lý AI doanh nghiệp',
            },
          ],
          technicalSpecs: [
            { label: 'Chức năng cốt lõi', value: 'Ra quyết định điều hành dựa trên dữ liệu thời gian thực (Decision)' },
            { label: 'Nền tảng', value: 'Oracle BI, Hyperion, SAS, AI Agents & Data Warehouse' },
          ],
          targetEnterprises: 'Ban điều hành (C-Level) cần trung tâm chỉ huy KPI, dự báo kịch bản và trợ lý AI.',
        },
        {
          id: 'workflow-intelligence',
          code: 'SOL-02',
          name: '2. Workflow Intelligence & Automation',
          platform: 'Orchestration · Tự động hóa & Điều phối Quy trình',
          overview: 'Số hóa luồng công việc, tích hợp AI Agents và quản trị dữ liệu chủ tập trung.',
          functionalModules: [
            {
              name: 'Business Process Automation',
              code: 'BPA',
              description: 'Tự động hóa quy trình nghiệp vụ nội bộ',
            },
            {
              name: 'Embedded AI Agents',
              code: 'AIA',
              description: 'Tác nhân AI nhúng trực tiếp vào quy trình',
            },
            {
              name: 'Enterprise Service Bus & Data Hub',
              code: 'ESB',
              description: 'Trục tích hợp hệ thống & Trung tâm dữ liệu',
            },
            {
              name: 'Data Governance & Master Data Management',
              code: 'MDM',
              description: 'Quản trị dữ liệu & Danh mục dùng chung (Central Master Data Hub)',
            },
            {
              name: 'Identity Access Management',
              code: 'IAM',
              description: 'Quản lý định danh & Phân quyền truy cập',
            },
            {
              name: 'Process Orchestration',
              code: 'PRO',
              description: 'Điều phối quy trình liên hệ thống',
            },
          ],
          technicalSpecs: [
            { label: 'Chức năng cốt lõi', value: 'Điều phối tự động và kết nối xuyên suốt toàn hệ thống (Orchestration)' },
            { label: 'Công nghệ', value: 'Oracle APEX, Power Platform, Mendix, n8n, RPA, ESB' },
          ],
          targetEnterprises: 'Doanh nghiệp chuẩn hóa Master Data, tích hợp đa hệ thống và tự động hóa quy trình.',
        },
        {
          id: 'operation-excellence',
          code: 'SOL-03',
          name: '3. Operation Excellence',
          platform: 'Value Chain · Tối ưu Sản xuất, Kho vận & Mua sắm',
          overview: 'Quản trị toàn diện chuỗi cung ứng, sản xuất, kho bãi, tài sản và mua sắm.',
          functionalModules: [
            {
              name: 'Planning & Scheduling Optimization',
              code: 'PSO',
              description: 'Tối ưu hoạch định & Lập lịch sản xuất',
            },
            {
              name: 'Manufacturing Execution & Quality Control',
              code: 'MES',
              description: 'Điều hành sản xuất (MES) & Kiểm soát chất lượng',
            },
            {
              name: 'Inventory & Warehouse Optimization',
              code: 'WMS',
              description: 'Tối ưu tồn kho & Quản trị kho thông minh (WMS)',
            },
            {
              name: 'Logistics & Delivery Performance',
              code: 'LOG',
              description: 'Quản trị vận tải & Hiệu suất giao nhận',
            },
            {
              name: 'Asset & Maintenance Reliability',
              code: 'EAM',
              description: 'Quản lý tài sản & Bảo trì thiết bị (EAM)',
            },
            {
              name: 'Procurement Suite & Supplier Collaboration',
              code: 'PRC',
              description: 'Bộ giải pháp Mua sắm & Cổng cộng tác nhà cung cấp',
            },
            {
              name: 'eDocument & Process Management',
              code: 'EDC',
              description: 'Chứng từ điện tử & Văn phòng số (Digital Office)',
            },
          ],
          technicalSpecs: [
            { label: 'Chức năng cốt lõi', value: 'Vận hành chuỗi cung ứng và nhà máy tinh gọn (Value Chain)' },
            { label: 'Nền tảng', value: 'Oracle ERP/SCM/WMS, Siemens, Kinaxis, SSG Procurement Suite' },
          ],
          targetEnterprises: 'Tập đoàn sản xuất, vật liệu xây dựng, FMCG, dược phẩm, năng lượng và logistics.',
        },
        {
          id: 'financial-control',
          code: 'SOL-04',
          name: '4. Financial Control & Performance',
          platform: 'Value Chain · Kiểm soát Tài chính & Hiệu suất',
          overview: 'Quản trị kế toán, ngân sách, dòng tiền, hợp nhất báo cáo và chuẩn hóa IFRS/ESG.',
          functionalModules: [
            {
              name: 'Accounting Management',
              code: 'ACC',
              description: 'Quản trị kế toán tổng hợp & chi tiết',
            },
            {
              name: 'Vendor Invoice & iExpense Management',
              code: 'EXP',
              description: 'Quản lý hóa đơn nhà cung cấp & Chi phí nội bộ',
            },
            {
              name: 'Planning and Budgeting',
              code: 'PBG',
              description: 'Lập kế hoạch & Kiểm soát ngân sách (EPM)',
            },
            {
              name: 'Financial Consolidation',
              code: 'FCS',
              description: 'Hợp nhất báo cáo tài chính tập đoàn',
            },
            {
              name: 'Profitability & Cost Management',
              code: 'PCM',
              description: 'Quản trị giá thành & Phân tích lợi nhuận',
            },
            {
              name: 'Cash Flow Management & Payment Hub',
              code: 'CFM',
              description: 'Quản trị dòng tiền & Cổng thanh toán ngân hàng',
            },
            {
              name: 'Loan & Treasury Management',
              code: 'LTM',
              description: 'Quản lý tín dụng, khoản vay & Nguồn vốn',
            },
            {
              name: 'IFRS, GAAP, ESG Transformation',
              code: 'IFS',
              description: 'Chuyển đổi chuẩn báo cáo VAS, IFRS, GAAP & ESG',
            },
          ],
          technicalSpecs: [
            { label: 'Chức năng cốt lõi', value: 'Kiểm soát tài chính, ngân sách và nguồn vốn minh bạch (Value Chain)' },
            { label: 'Nền tảng', value: 'Oracle Financials, Oracle Hyperion EPM, SSG Payment Hub & Loan Management' },
          ],
          targetEnterprises: 'Ngân hàng, định chế tài chính, tập đoàn đa công ty thành viên và doanh nghiệp lớn.',
        },
        {
          id: 'growth-market',
          code: 'SOL-05',
          name: '5. Growth & Market Response',
          platform: 'Value Chain · Tăng trưởng Thị trường & Trải nghiệm Khách hàng',
          overview: 'Dự báo nhu cầu, bán hàng đa kênh, quản trị khuyến mãi và dữ liệu khách hàng.',
          functionalModules: [
            {
              name: 'Demand Forecast & Market Insight',
              code: 'DFM',
              description: 'Dự báo nhu cầu & Phân tích thị trường',
            },
            {
              name: 'Omni-channel Ordering & DOM',
              code: 'OMO',
              description: 'Đặt hàng đa kênh & Điều phối đơn hàng phân tán',
            },
            {
              name: 'Trade Promotion & Pricing Management',
              code: 'TPM',
              description: 'Quản trị khuyến mãi thương mại & Chính sách giá',
            },
            {
              name: 'Retailer Applications & Point-of-Sales',
              code: 'POS',
              description: 'Ứng dụng bán lẻ & Hệ thống POS',
            },
            {
              name: 'Customer Data Platform & Scoring',
              code: 'CDP',
              description: 'Nền tảng dữ liệu & Chấm điểm khách hàng',
            },
            {
              name: 'Customer Service Portal',
              code: 'CSP',
              description: 'Cổng dịch vụ & Chăm sóc khách hàng',
            },
            {
              name: 'ATP / CTP & Product Lifecycle (PLM)',
              code: 'PLM',
              description: 'Cam kết giao hàng & Quản lý vòng đời sản phẩm',
            },
          ],
          technicalSpecs: [
            { label: 'Chức năng cốt lõi', value: 'Thúc đẩy doanh số và tốc độ đáp ứng thị trường (Value Chain)' },
            { label: 'Nền tảng', value: 'Oracle CX, Order Management, SSG Point-of-Sales (POS), PLM' },
          ],
          targetEnterprises: 'Doanh nghiệp FMCG, bán buôn & bán lẻ, phân phối và dịch vụ thương mại.',
        },
        {
          id: 'it-operation',
          code: 'SOL-06',
          name: '6. IT Operation',
          platform: 'Stability & Scale · Vận hành & Mở rộng Hệ thống CNTT',
          overview: 'Bảo trì hệ thống, thuê ngoài công nghệ, tư vấn chuyển đổi số và tối ưu hiệu năng.',
          functionalModules: [
            {
              name: 'System Maintenance',
              code: 'MNT',
              description: 'Bảo trì & Hỗ trợ vận hành hệ thống định kỳ',
            },
            {
              name: 'Technology Outsourcing',
              code: 'OUT',
              description: 'Cho thuê nguồn lực chuyên gia công nghệ',
            },
            {
              name: 'Offshore Development',
              code: 'ODC',
              description: 'Phát triển & Gia công phần mềm chuyên biệt',
            },
            {
              name: 'DX Assessment & Consulting Services',
              code: 'DXA',
              description: 'Đánh giá mức độ trưởng thành & Tư vấn chuyển đổi số',
            },
            {
              name: 'Fining and Tuning Systems',
              code: 'FTS',
              description: 'Tinh chỉnh & Tối ưu hiệu năng cơ sở dữ liệu / ứng dụng',
            },
          ],
          technicalSpecs: [
            { label: 'Chức năng cốt lõi', value: 'Đảm bảo tính ổn định, bảo mật và khả năng mở rộng (Stability & Scale)' },
            { label: 'Nền tảng', value: 'Oracle Database, ManageEngine, HwaCom Systems, Cybersecurity' },
          ],
          targetEnterprises: 'Doanh nghiệp cần đội ngũ chuyên gia vận hành, bảo trì và tối ưu hệ thống 24/7.',
        },
      ],
    },
    industriesPage: {
      pageTitle: '11 Ngành nghề Đóng gói & Khách hàng Tiêu biểu',
      pageSubtitle: 'Hơn 10 bộ giải pháp theo ngành nghề đã được đóng gói và triển khai tại TP.HCM & Hà Nội.',
      sectorsTabLabel: '11 Ngành nghề đóng gói',
      projectsTabLabel: 'Khách hàng & Dự án tiêu biểu',
      processesLabel: 'Giải pháp trọng tâm theo ngành',
      deployedModulesLabel: 'Phân hệ & Sản phẩm áp dụng',
      tableHeaders: {
        sector: 'Ngành nghề',
        profile: 'Khách hàng tiêu biểu',
        platform: 'Nền tảng',
        scope: 'Phạm vi giải pháp',
        outcome: 'Giá trị mang lại',
      },
      sectors: [
        {
          id: 'banking-finance',
          code: 'IND-01',
          name: 'Ngân hàng & Tổ chức Tài chính',
          englishSub: 'Banking & Financial Institutions',
          platform: 'Oracle ERP · Hyperion EPM · SSG Suites',
          summary: 'ACB, MB, VIB, HDBank, SHB, OCB, SeABank, LPBank, ABBank, PVcomBank, NCB, SCB, VietCapital Bank, Prudential, Bảo Minh, FE Credit, SHB Finance.',
          coreProcesses: [
            'Quản trị Tài chính – Kế toán, Ngân sách (EPM) & Hợp nhất báo cáo',
            'Kiểm soát chi phí nội bộ (iExpense / Digital Office) & Mua sắm tập trung',
            'Tích hợp Core Banking, Payment Hub, Loan Management & Báo cáo IFRS',
          ],
          oracleModulesUsed: ['Oracle ERP Financials', 'Oracle Hyperion EPM', 'Procurement Suite', 'Digital Office & Expense Control', 'Payment Hub'],
          valueOutcome: 'Chuẩn hóa quản trị tài chính, kiểm soát ngân sách tức thời và tự động hóa quy trình mua sắm – phê duyệt chi phí trên toàn hệ thống chi nhánh.',
        },
        {
          id: 'construction-materials',
          code: 'IND-02',
          name: 'Vật liệu Xây dựng',
          englishSub: 'Construction Materials',
          platform: 'Oracle EBS / Fusion · MES · WMS',
          summary: 'Hoa Sen Group, Tôn Đông Á, Ống thép Minh Phú, Xi măng Nghi Sơn, Thiên Nam.',
          coreProcesses: [
            'Quản trị sản xuất đa nhà máy, định mức BOM & Tính giá thành thực tế',
            'Quản lý tồn kho theo cuộn/lô, quy cách kỹ thuật & Điều phối vận tải',
            'Quản trị chuỗi phân phối, chính sách giá & Công nợ đại lý',
          ],
          oracleModulesUsed: ['Oracle EBS / Cloud ERP', 'Manufacturing & Costing', 'SCM & WMS', 'Order Management'],
          valueOutcome: 'Kiểm soát chặt chẽ định mức nguyên vật liệu đa nhà máy, tối ưu tồn kho theo quy cách kỹ thuật và tính giá thành thực tế chính xác theo từng công đoạn.',
        },
        {
          id: 'fmcg',
          code: 'IND-03',
          name: 'Tiêu dùng Nhanh (FMCG)',
          englishSub: 'Fast-Moving Consumer Goods',
          platform: 'Oracle ERP · SCM · CX · WMS',
          summary: 'Vinamilk, Unilever, Masan Group, Suntory PepsiCo, PepsiCo, Nutifood.',
          coreProcesses: [
            'Dự báo nhu cầu, hoạch định cung ứng & Điều độ sản xuất',
            'Quản trị khuyến mãi thương mại (Trade Promotion) & Đặt hàng đa kênh',
            'Kiểm soát tồn kho theo Lô & Hạn sử dụng (FEFO) trên toàn chuỗi',
          ],
          oracleModulesUsed: ['ERP & SCM', 'Trade Promotion Management', 'WMS', 'Enterprise KPI & BI'],
          valueOutcome: 'Đồng bộ chuỗi cung ứng từ nhà máy đến hệ thống nhà phân phối, kiểm soát chính xác hạn dùng (FEFO) và hiệu quả chương trình khuyến mãi thương mại.',
        },
        {
          id: 'petroleum',
          code: 'IND-04',
          name: 'Xăng dầu',
          englishSub: 'Petroleum & Oil Distribution',
          platform: 'Oracle ERP · Payment Hub · POS',
          summary: 'PVOIL, PVFCCo (Petrovietnam) và hệ thống tổng kho, cửa hàng xăng dầu.',
          coreProcesses: [
            'Quản lý nhập xuất tồn kho xăng dầu, hao hụt & Giá vốn nhập khẩu',
            'Tích hợp tự động dữ liệu bán lẻ tại hệ thống cửa hàng & Hóa đơn điện tử',
            'Quản trị dòng tiền tập trung, công nợ & Hợp nhất báo cáo toàn tổng công ty',
          ],
          oracleModulesUsed: ['Oracle ERP', 'Cash Flow Management', 'Payment Hub', 'POS & e-Invoice Integration'],
          valueOutcome: 'Quản trị tập trung nguồn vốn, kiểm soát hao hụt tổng kho và kết nối dữ liệu bán lẻ – hóa đơn điện tử thời gian thực trên toàn mạng lưới cửa hàng.',
        },
        {
          id: 'wholesale-retail',
          code: 'IND-05',
          name: 'Bán buôn & Bán lẻ',
          englishSub: 'Wholesale & Retail',
          platform: 'Oracle ERP · Retail · CX · POS',
          summary: 'AEON, Lucky Group và các chuỗi siêu thị, hệ thống phân phối toàn quốc.',
          coreProcesses: [
            'Quản trị mua sắm tập trung, hợp đồng nhà cung cấp & Tồn kho đa điểm',
            'Kết nối đồng bộ Point-of-Sales (POS), Omni-channel Ordering & ERP',
            'Đối soát tự động thanh toán đa phương thức & Quản trị khách hàng (CDP)',
          ],
          oracleModulesUsed: ['ERP & Retail Apps', 'Point-of-Sales (POS)', 'Procurement Suite', 'Customer Data Platform'],
          valueOutcome: 'Đồng bộ dữ liệu bán hàng đa kênh (Omni-channel & POS) về lõi tài chính ERP, tối ưu luân chuyển tồn kho và tự động hóa đối soát thanh toán.',
        },
        {
          id: 'pharma-chemicals',
          code: 'IND-06',
          name: 'Dược và Hóa chất',
          englishSub: 'Pharmaceuticals & Chemicals',
          platform: 'Oracle Process Manufacturing · WMS · QC',
          summary: 'ADC, Saigon Paper và các doanh nghiệp sản xuất dược phẩm, nông dược, hóa chất.',
          coreProcesses: [
            'Sản xuất theo công thức (Process Manufacturing) & Kiểm soát chất lượng (QC)',
            'Truy xuất nguồn gốc Lô sản xuất, hạn dùng & Tuân thủ tiêu chuẩn ngành',
            'Tính giá thành chi tiết theo lô & Quản lý kênh phân phối',
          ],
          oracleModulesUsed: ['Oracle Process Manufacturing', 'Quality Control', 'WMS Lot Control', 'Financials'],
          valueOutcome: 'Đảm bảo truy xuất nguồn gốc toàn vòng đời theo lô – công thức, tuân thủ nghiêm ngặt tiêu chuẩn chất lượng và kiểm soát giá thành chi tiết.',
        },
        {
          id: 'garment-outsourcing',
          code: 'IND-07',
          name: 'May mặc & Gia công',
          englishSub: 'Garment & Manufacturing Outsourcing',
          platform: 'Oracle ERP · MES · Planning',
          summary: 'MXP và các doanh nghiệp dệt may, gia công xuất khẩu quy mô lớn.',
          coreProcesses: [
            'Quản lý đơn hàng gia công xuất khẩu, định mức nguyên phụ liệu & Hao hụt',
            'Theo dõi tiến độ chuyền may (MES) & Kiểm soát chất lượng thành phẩm',
            'Tập hợp chi phí và tính giá thành theo từng đơn hàng (SO/Job Costing)',
          ],
          oracleModulesUsed: ['ERP & MES', 'Planning & Scheduling', 'Procurement', 'Profitability & Cost Management'],
          valueOutcome: 'Kiểm soát sát tiến độ sản xuất theo đơn hàng xuất khẩu, tối ưu định mức nguyên phụ liệu và phân tích chính xác biên lợi nhuận từng mã hàng.',
        },
        {
          id: 'logistics',
          code: 'IND-08',
          name: 'Logistics',
          englishSub: 'Logistics & Supply Chain Services',
          platform: 'Oracle ERP · WMS · EAM · Payment Hub',
          summary: 'Gemadept, Mai Linh và các doanh nghiệp khai thác cảng, kho bãi 3PL.',
          coreProcesses: [
            'Tối ưu vận hành kho bãi (WMS) & Quản trị hiệu suất đội xe vận tải',
            'Quản lý tài sản, phương tiện & Lập lịch bảo trì định kỳ (EAM)',
            'Hạch toán doanh thu, chi phí trực tiếp theo chuyến/hợp đồng dịch vụ',
          ],
          oracleModulesUsed: ['WMS & Logistics', 'Asset & Maintenance (EAM)', 'Oracle Financials', 'Payment Hub'],
          valueOutcome: 'Nâng cao độ sẵn sàng của đội xe và thiết bị cảng, minh bạch lãi lỗ theo từng hợp đồng dịch vụ và tối ưu hiệu suất khai thác kho bãi 3PL.',
        },
        {
          id: 'freight-forwarding',
          code: 'IND-09',
          name: 'Giao nhận',
          englishSub: 'Express & Freight Forwarding',
          platform: 'Oracle ERP · ESB Data Hub · AI & BI',
          summary: 'GHN (Giao Hàng Nhanh) và các đơn vị giao nhận, chuyển phát lưu lượng lớn.',
          coreProcesses: [
            'Tích hợp dữ liệu vận đơn sản lượng lớn từ Core System về tài chính ERP',
            'Tự động đối soát thu hộ (COD), công nợ khách hàng & Thanh toán ngân hàng',
            'Kiểm soát chi phí vận hành trạm trung chuyển & Báo cáo P&L theo vùng',
          ],
          oracleModulesUsed: ['ESB & Data Hub', 'Payment Hub', 'Cash Flow Management', 'Oracle Financials'],
          valueOutcome: 'Xử lý và tích hợp mượt mà hàng triệu giao dịch vận đơn mỗi ngày, tự động hóa đối soát COD và cung cấp báo cáo P&L điều hành thời gian thực.',
        },
        {
          id: 'energy',
          code: 'IND-10',
          name: 'Năng lượng',
          englishSub: 'Energy & Power Infrastructure',
          platform: 'Oracle ERP · EAM · Treasury · EPM',
          summary: 'Trung Nam Group, Thuận Hải và các dự án năng lượng tái tạo, hạ tầng công nghiệp.',
          coreProcesses: [
            'Quản lý ngân sách đầu tư xây dựng cơ bản & Danh mục tài sản cố định',
            'Quản trị bảo trì nhà máy, thiết bị (EAM) & Mua sắm vật tư kỹ thuật',
            'Quản lý nguồn vốn vay (Loan & Treasury) & Hợp nhất tài chính tập đoàn',
          ],
          oracleModulesUsed: ['Oracle ERP', 'EAM', 'Loan & Treasury Management', 'Financial Consolidation'],
          valueOutcome: 'Quản trị tập trung nguồn vốn đầu tư dự án, tối ưu độ tin cậy vận hành tài sản hạ tầng nhà máy và hợp nhất báo cáo tài chính nhanh chóng toàn tập đoàn.',
        },
        {
          id: 'education',
          code: 'IND-11',
          name: 'Giáo dục',
          englishSub: 'Education & Training',
          platform: 'Oracle ERP · EPM · Digital Office · BI',
          summary: 'RMIT University và các tổ chức giáo dục, đào tạo chuẩn quốc tế.',
          coreProcesses: [
            'Quản trị ngân sách hoạt động, mua sắm tập trung & Phê duyệt chi phí số',
            'Tích hợp hệ thống quản lý học vụ với kế toán thu học phí & Hóa đơn điện tử',
            'Báo cáo quản trị tài chính chuẩn quốc tế (IFRS / GAAP)',
          ],
          oracleModulesUsed: ['Financial Control & EPM', 'Procurement Suite', 'Digital Office & Expense Control', 'IFRS Reporting'],
          valueOutcome: 'Minh bạch hóa quản trị ngân sách và mua sắm học thuật, tự động hóa quy trình thu học phí – hóa đơn điện tử và đáp ứng chuẩn báo cáo quốc tế IFRS.',
        },
      ],
      projects: [
        {
          id: 'PRJ-01',
          sector: 'Khối Ngân hàng, Bảo hiểm & Tài chính',
          clientProfile: 'ACB · MB · VIB · HDBank · SHB · OCB · SeABank · LPBank · ABBank · PVcomBank · Prudential · Bảo Minh · FE Credit',
          platform: 'Oracle ERP · Hyperion EPM · SSG Suites',
          goLiveYear: 'Vận hành toàn hệ thống',
          scope: 'Financial Control · Planning & Budgeting · Procurement Suite · Digital Office & Expense Control.',
          operationalOutcome: 'Chuẩn hóa quản trị tài chính, ngân sách và tự động hóa quy trình mua sắm – chi phí.',
        },
        {
          id: 'PRJ-02',
          sector: 'Khối Sản xuất & Vật liệu Xây dựng',
          clientProfile: 'Hoa Sen Group · Tôn Đông Á · Ống thép Minh Phú · Xi măng Nghi Sơn · Thiên Nam · Saigon Paper · MXP',
          platform: 'Oracle EBS / Fusion · MES · WMS',
          goLiveYear: 'Vận hành đa nhà máy',
          scope: 'Operation Excellence · Manufacturing & Costing · Inventory & WMS · Sales & Distribution.',
          operationalOutcome: 'Kiểm soát định mức sản xuất, tối ưu tồn kho và tính giá thành thực tế chính xác.',
        },
        {
          id: 'PRJ-03',
          sector: 'Khối Tiêu dùng Nhanh (FMCG) & Bán lẻ',
          clientProfile: 'Vinamilk · Unilever · Masan Group · Suntory PepsiCo · Nutifood · AEON · ADC · Lucky Group',
          platform: 'Oracle ERP · SCM · CX · POS',
          goLiveYear: 'Vận hành toàn quốc',
          scope: 'Growth & Market Response · Omni-channel Ordering · Trade Promotion · Point-of-Sales (POS).',
          operationalOutcome: 'Đồng bộ chuỗi cung ứng từ nhà máy đến hệ thống phân phối và điểm bán lẻ.',
        },
        {
          id: 'PRJ-04',
          sector: 'Khối Xăng dầu, Năng lượng & Hạ tầng',
          clientProfile: 'PVOIL · PVFCCo · Trung Nam Group · Thuận Hải',
          platform: 'Oracle ERP · EAM · Payment Hub',
          goLiveYear: 'Vận hành quy mô lớn',
          scope: 'Financial Consolidation · Cash Flow & Loan Management · Asset Maintenance (EAM) · Payment Hub.',
          operationalOutcome: 'Quản trị tập trung nguồn vốn, tài sản hạ tầng và mạng lưới kinh doanh toàn quốc.',
        },
        {
          id: 'PRJ-05',
          sector: 'Khối Logistics, Giao nhận, Công nghệ & Giáo dục',
          clientProfile: 'Gemadept · GHN · Vietravel · Mai Linh · VNG Games · RMIT University',
          platform: 'Oracle ERP · ESB Data Hub · AI & BI',
          goLiveYear: 'Vận hành & Mở rộng',
          scope: 'Enterprise Service Bus & MDM · Payment Hub · Enterprise Insight & Command Center.',
          operationalOutcome: 'Tích hợp dữ liệu giao dịch lưu lượng lớn và cung cấp Dashboard điều hành thời gian thực.',
        },
      ],
      clientGroups: [
        {
          category: 'Ngân hàng & Tài chính',
          clients: ['ACB', 'MB', 'VIB', 'HDBank', 'SHB', 'OCB', 'SeABank', 'LPBank', 'ABBank', 'PVcomBank', 'NCB', 'SCB', 'VietCapital Bank', 'Prudential', 'Bảo Minh', 'FE Credit', 'SHB Finance'],
        },
        {
          category: 'Sản xuất & Vật liệu Xây dựng',
          clients: ['Hoa Sen Group', 'Tôn Đông Á', 'Ống thép Minh Phú', 'Xi măng Nghi Sơn', 'Thiên Nam', 'Saigon Paper', 'MXP'],
        },
        {
          category: 'Tiêu dùng Nhanh & Bán lẻ',
          clients: ['Vinamilk', 'Unilever', 'Masan Group', 'Suntory PepsiCo', 'PepsiCo', 'Nutifood', 'AEON', 'ADC', 'Lucky Group'],
        },
        {
          category: 'Năng lượng, Logistics & Giáo dục',
          clients: ['PVOIL', 'PVFCCo', 'Trung Nam Group', 'Thuận Hải', 'Gemadept', 'GHN', 'Vietravel', 'Mai Linh', 'VNG Games', 'S-Fone', 'RMIT University'],
        },
      ],
    },
    contactPage: {
      pageTitle: 'Liên hệ Công ty Cổ phần Giải pháp Quản lý SSG',
      pageSubtitle: 'Trụ sở TP. Hồ Chí Minh (Lutaco Tower) & Văn phòng Hà Nội (Savina Building).',
      directoryTitle: 'Thông tin Pháp lý & Văn phòng',
      legalProfile: {
        vietnameseName: 'CÔNG TY CỔ PHẦN GIẢI PHÁP QUẢN LÝ SSG',
        englishName: 'SSG MANAGEMENT SOLUTION JOINT STOCK COMPANY (SSG JSC)',
        taxIdLabel: 'Mã số thuế',
        taxIdValue: '0305400820',
        foundedLabel: 'Thành lập',
        foundedValue: '2007 (TP. Hồ Chí Minh & Hà Nội)',
      },
      hcmOffice: {
        name: 'Trụ sở chính (TP. Hồ Chí Minh)',
        address: 'Tầng 2, Tòa nhà Lutaco, 173A Nguyễn Văn Trỗi, Phường 11, Quận Phú Nhuận, TP.HCM',
        phone: '(84-28) 3547 2425',
        hotline: '(84-28) 3547 2425',
        email: 'contact@ssg.vn',
      },
      hnOffice: {
        name: 'Văn phòng Hà Nội',
        address: 'Phòng 401, Tầng 4, Tòa nhà Savina, Số 1 Đinh Lễ, Phường Tràng Tiền, Quận Hoàn Kiếm, Hà Nội',
        phone: '(84-28) 3547 2425',
        hotline: 'contact@ssg.vn',
        email: 'contact@ssg.vn',
      },
      workingHoursLabel: 'Giờ làm việc',
      workingHoursValue: 'Thứ Hai – Thứ Sáu: 08:30 – 17:30 · Website: https://ssg.vn',
      quickTopicsHeading: 'Chọn nhanh chủ đề tư vấn',
      quickTopicsDesc: 'Bấm vào chủ đề để chọn nhanh trong biểu mẫu:',
      formTitle: 'Gửi Yêu cầu Tư vấn / Hồ sơ Mời thầu',
      formDesc: 'Tiếp nhận trực tiếp qua kênh chính thức contact@ssg.vn.',
      fields: {
        fullName: 'Họ và tên',
        titleRole: 'Chức vụ / Phòng ban',
        companyName: 'Tên Doanh nghiệp',
        email: 'Email công vụ',
        phone: 'Số điện thoại',
        inquiryType: 'Chủ đề quan tâm',
        inquiryOptions: [
          'Công ty tôi muốn triển khai ERP thì bắt đầu từ đâu?',
          'Chúng tôi đang dùng Oracle EBS, muốn nâng cấp thì cần gì?',
          'SSG có giải pháp quản trị mua sắm không?',
          'Công ty cần quản lý quy trình phê duyệt và chi phí nội bộ.',
          'Muốn làm dashboard quản trị và AI cho dữ liệu doanh nghiệp.',
          'Cần tích hợp ERP với ngân hàng / e-invoice / core system.',
          'Gửi hồ sơ mời thầu cho SSG, hoặc nhu cầu hợp tác / ứng tuyển.',
        ],
        details: 'Ghi chú thêm về quy mô hoặc yêu cầu (không bắt buộc)',
        submit: 'Gửi yêu cầu',
      },
      confirmation: {
        heading: 'Đã tiếp nhận yêu cầu tư vấn',
        body: 'Cảm ơn Quý doanh nghiệp. Chuyên gia SSG sẽ liên hệ phản hồi trong vòng 01 ngày làm việc.',
        newInquiry: 'Gửi yêu cầu khác',
      },
    },
    footer: {
      companyFullName: 'CÔNG TY CỔ PHẦN GIẢI PHÁP QUẢN LÝ SSG',
      englishFullName: 'SSG MANAGEMENT SOLUTION JOINT STOCK COMPANY (SSG JSC)',
      taxCode: 'MST: 0305400820 · Thành lập: 2007',
      summary: 'True Leader in IT & Management Consulting · DIGITAL TRANSFORMATION · ERP · FSS · CX · SYS & DATA MANAGEMENT · TECHNOLOGY.',
      sitemapTitle: 'Sơ đồ trang',
      servicesTitle: '4 Dịch vụ Cốt lõi',
      solutionsTitle: '6 Nhóm Giải pháp',
      contactTitle: 'Văn phòng',
      copyright: '© 2007 – 2026 Công ty Cổ phần Giải pháp Quản lý SSG (ssg.vn).',
      companyProfilePdfUrl: '/assets/aistudio/SSG_Profile_9694e57a.pdf',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About SSG',
      services: 'Services',
      solutions: 'Solutions',
      technology: 'Technology',
      caseStudies: 'Case Studies',
      industries: 'Industries & Clients',
      contact: 'Contact',
      cta: 'Consult Now',
    },
    breadcrumb: {
      home: 'Home',
    },
    home: {
      heroKicker: 'TRUE LEADER IN IT & MANAGEMENT CONSULTING',
      heroHeading: 'Trusted Enterprise IT & Management Consulting Partner',
      heroSubheading:
        'DIGITAL TRANSFORMATION · ERP · FSS · CX · SYS & DATA MANAGEMENT · TECHNOLOGY',
      primaryAction: 'Solution Ecosystem',
      secondaryAction: 'Service Portfolio',
      spotlightTitle: 'SSG Solution & Product Capabilities',
      spotlightDesc:
        'Enterprise Insight & Command Center · Workflow Intelligence & Automation · Operation Excellence · Financial Control & Performance · Growth & Market Response · IT Operation',
      companyHighlights: [
        {
          figure: '2007',
          unit: 'Year Established',
          caption: 'HCMC & Hanoi · Oracle Partner since 2008',
        },
        {
          figure: '50+',
          unit: 'Domain Consultants',
          caption: 'Business process & solution advisory',
        },
        {
          figure: '30+',
          unit: 'Software Engineers',
          caption: 'Development, integration & 24/7 operations',
        },
        {
          figure: '11+',
          unit: 'Vertical Industry Suites',
          caption: 'Pre-packaged domain-specific solutions',
        },
      ],
      servicesIntroTitle: '4 Core Service Domains',
      servicesIntroDesc: 'End-to-end delivery chain: Consulting Services → Implementation Services → Operations Support.',
      viewAllServices: 'Service details',
      solutionsIntroTitle: 'SSG Solutions',
      solutionsIntroDesc: 'ERP · SCM · WMS · CX · HR · MES · PLM · EPM · EAM · RPA · Cybersecurity · AI Robotics',
      viewAllSolutions: 'Solution details',
      productsTitle: '7 SSG Packaged Products',
      productsDesc: 'Specialized enterprise products extending Core ERP engineered by SSG.',
      ssgProducts: [
        { name: 'Digital Office & Expense Control', tag: 'Digital Workflows & Expense Governance' },
        { name: 'Central Master Data Hub', tag: 'Enterprise Master Data Management' },
        { name: 'Payment Hub', tag: 'Host-to-Host Banking & Payment Gateway' },
        { name: 'Point-of-Sales (POS)', tag: 'Retail Store & Chain Operations' },
        { name: 'Cash Flow Management', tag: 'Treasury & Liquidity Forecasting' },
        { name: 'Procurement Suite', tag: 'Strategic Sourcing & Supplier Portal' },
        { name: 'Loan Management', tag: 'Corporate Credit & Loan Lifecycle' },
      ],
      industriesIntroTitle: '11 Packaged Industry Verticals',
      industriesIntroDesc: 'Delivered across Ho Chi Minh City Headquarters and Hanoi Office.',
      viewAllIndustries: 'All industries & clients',
      clientsTitle: 'Featured Clients',
      clientsDesc: 'Trusted by leading Banks, Manufacturers, FMCG Groups, Energy Utilities, and Retailers.',
      clientGroups: [
        {
          category: 'Banking & Financial Institutions',
          clients: ['ACB', 'MB', 'VIB', 'HDBank', 'SHB', 'OCB', 'SeABank', 'LPBank', 'ABBank', 'PVcomBank', 'NCB', 'SCB', 'VietCapital Bank', 'Prudential', 'Bảo Minh', 'FE Credit', 'SHB Finance'],
        },
        {
          category: 'Manufacturing & Construction Materials',
          clients: ['Hoa Sen Group', 'Tôn Đông Á', 'MinhPhu Steel Pipe', 'Nghi Son Cement', 'Thiên Nam', 'Saigon Paper', 'MXP'],
        },
        {
          category: 'FMCG & Retail',
          clients: ['Vinamilk', 'Unilever', 'Masan Group', 'Suntory PepsiCo', 'PepsiCo', 'Nutifood', 'AEON', 'ADC', 'Lucky Group'],
        },
        {
          category: 'Energy, Logistics & Education',
          clients: ['PVOIL', 'PVFCCo', 'Trung Nam Group', 'Thuận Hải', 'Gemadept', 'GHN', 'Vietravel', 'Mai Linh', 'VNG Games', 'RMIT University'],
        },
      ],
      interactivePromptTitle: 'Tell us what you are interested in',
      interactivePromptSub: 'Select your business priority to view SSG’s recommended approach:',
      interactivePromptCta: 'Consult on this topic',
      challenges: [
        {
          id: 'ch-01',
          question: 'Our company wants to implement ERP — where do we start?',
          advisorySummary: 'Process survey & Master Data · Chart of Accounts (COA) design · Oracle Cloud / EBS roadmap.',
          recommendedCategory: 'Enterprise Management Solutions (ERP)',
        },
        {
          id: 'ch-02',
          question: 'We are currently running Oracle EBS and want to upgrade — what is required?',
          advisorySummary: 'Custom Objects audit · Historical data migration · Upgrade to EBS R12.2 or Oracle Fusion Cloud.',
          recommendedCategory: 'ERP Upgrade & System Tuning',
        },
        {
          id: 'ch-03',
          question: 'Does SSG offer an enterprise procurement management solution?',
          advisorySummary: 'SSG Procurement Suite · RFQ bidding & Supplier Collaboration · Automated budget enforcement.',
          recommendedCategory: 'SSG Procurement Suite',
        },
        {
          id: 'ch-04',
          question: 'Our company needs to manage internal approval and expense workflows.',
          advisorySummary: 'Digital Office & Expense Control · Multi-level approval matrix · Web & Mobile approvals.',
          recommendedCategory: 'Digital Office & Expense Control',
        },
        {
          id: 'ch-05',
          question: 'We want executive dashboards and AI capabilities for our corporate data.',
          advisorySummary: 'Visionary Dashboard Command Center · Enterprise KPI & What-if Analysis · Embedded AI Agents.',
          recommendedCategory: 'Enterprise Insight & Workflow AI',
        },
        {
          id: 'ch-06',
          question: 'We need to integrate ERP with banking / e-invoice / core systems.',
          advisorySummary: 'SSG Payment Hub & Central Master Data Hub · Enterprise Service Bus (ESB) · Core & e-Invoice sync.',
          recommendedCategory: 'System Integration & Payment Hub',
        },
        {
          id: 'ch-07',
          question: 'Submit an RFP/tender to SSG, or inquire about partnership / career opportunities.',
          advisorySummary: 'Direct submission of ERP & IT Requests for Proposal (RFP) · Solution partnerships · Careers.',
          recommendedCategory: 'RFP Submission & Strategic Partnership',
        },
      ],
      bottomBannerTitle: 'Connect Directly with SSG Consultants',
      bottomBannerDesc: 'Ho Chi Minh City HQ (Lutaco Tower) & Hanoi Office (Savina Building).',
      bottomBannerBtn: 'Contact Us',
    },
    aboutPage: {
      pageTitle: 'About SSG Management Solution JSC',
      pageSubtitle: 'True Leader in IT & Management Consulting · Founded: 2007 · Tax ID: 0305400820',
      tabs: [
        {
          id: 'overview',
          title: 'Overview & Vision',
          heading: 'Trusted IT & Enterprise Management Consulting Partner since 2007',
          paragraphs: [
            'Consulting and implementing enterprise management solutions (ERP, SCM, WMS, CX, EPM, MES).',
            'Building enterprise IT infrastructure and system & data management platforms.',
            'Developing custom management & technical software and delivering IT outsourcing.',
          ],
          structuredItems: [
            {
              label: 'Vision',
              title: 'Leading IT & Management Consulting Firm',
              description: 'Partnering with enterprises to optimize management efficiency and operational excellence.',
            },
            {
              label: 'Mission',
              title: 'Delivering Fit-for-Purpose Solutions',
              description: 'Addressing specialized business requirements through deep domain expertise and technology.',
            },
            {
              label: 'Presence',
              title: 'HCMC Headquarters & Hanoi Office',
              description: 'Delivering nationwide implementation and ongoing operational support.',
            },
          ],
        },
        {
          id: 'milestones',
          title: 'Development Journey',
          heading: 'Key Milestones of SSG from 2007 to Present',
          paragraphs: [
            'Over 18 years of continuous growth alongside Oracle and global enterprise technology ecosystems.',
          ],
          structuredItems: [
            {
              label: '2007',
              title: 'Founded in Ho Chi Minh City',
              description: 'Established SSG Management Solution JSC with headquarters in Ho Chi Minh City.',
            },
            {
              label: '2008',
              title: 'Senior Oracle Partner',
              description: 'Became a senior partner of Oracle in the Vietnam market.',
            },
            {
              label: '2011',
              title: 'Hanoi Office Expansion',
              description: 'Opened the Hanoi branch office to deliver projects across Northern Vietnam.',
            },
            {
              label: '2013',
              title: 'Long-term Manufacturing ERP Partner',
              description: 'Trusted long-term IT & ERP consulting partner for major manufacturing corporations.',
            },
            {
              label: '2022',
              title: 'Process Digitization & Optimization',
              description: 'Delivered digital workflow and business process optimization projects on Oracle platforms.',
            },
            {
              label: 'Present',
              title: 'Enterprise AI & Core ERP Suites',
              description: 'Researching, developing, and packaging Enterprise AI solutions and Core ERP extensions.',
            },
          ],
        },
        {
          id: 'people-culture',
          title: 'People & Culture',
          heading: 'Experienced Consulting Team & “Win-Win” Corporate Culture',
          paragraphs: [
            'Guided by the cultural philosophy “Our company is a shared home” and a “Win-Win” partnership spirit.',
          ],
          structuredItems: [
            {
              label: '50+ Consultants',
              title: 'Business & Solution Advisors',
              description: 'Deep domain expertise across Banking, Manufacturing, Supply Chain, FMCG & Retail.',
            },
            {
              label: '30+ Engineers',
              title: 'Software & Integration Specialists',
              description: 'Certified specialists in Oracle, .NET Core, APEX, Power Platform, Mendix, React, Node.js.',
            },
            {
              label: 'Core Values',
              title: 'Shared Home · Win-Win Spirit',
              description: 'Strong internal cohesion dedicated to delivering measurable business outcomes.',
            },
          ],
        },
      ],
    },
    servicesPage: {
      pageTitle: 'Consulting, Implementation & Operations Services',
      pageSubtitle: '8 specialized enterprise service lines spanning Oracle ERP implementation & modernization, integration, custom extensions, and 24/7 operations.',
      deliveryChain: ['01. Consulting Services', '02. Implementation Services', '03. Operations Support'],
      deliverySectionEyebrow: 'Delivery Workflow',
      deliverySectionTitle: 'Standardized 3-Stage Lifecycle',
      deliverySectionSubtitle: 'End-to-end execution from target architecture to resilient operations.',
      deliveryStages: [
        {
          step: '01',
          title: 'Consulting',
          summary: 'As-Is assessment, Fit-Gap analysis, and target To-Be architecture.',
          highlights: [
            'As-Is & Fit-Gap',
            'To-Be Blueprint',
            'Roadmap & Governance',
          ],
        },
        {
          step: '02',
          title: 'Implementation',
          summary: 'Core configuration, API integration, data migration, and Go-Live.',
          highlights: [
            'Core & API Integration',
            'Clean Data Migration',
            'UAT & Go-Live Cutover',
          ],
        },
        {
          step: '03',
          title: 'Operations',
          summary: 'SLA-backed support, performance tuning, and continuous platform scaling.',
          highlights: [
            '24/7 SLA Support',
            'Performance Tuning',
            'Module Expansion',
          ],
        },
      ],
      scopeTitle: 'Service Scope',
      deliverablesTitle: 'Key Deliverables',
      engagementTitle: 'Engagement Model',
      inquireBtn: 'Request service consultation',
      tabs: [
        {
          id: 'oracle-erp-implementation',
          code: 'SRV-01',
          category: 'oracle-erp',
          title: 'Oracle ERP Implementation',
          subtitle: 'Oracle E-Business Suite · Oracle Fusion Cloud ERP',
          overview: 'End-to-end digital transformation consulting, process standardization, and turnkey implementation of Oracle E-Business Suite and Oracle Fusion Cloud ERP localized for Vietnamese Accounting Standards (VAS) and IFRS.',
          scopeOfWork: [
            {
              heading: 'Business Assessment & Solution Blueprint',
              detail: 'Digital readiness evaluation, cross-departmental process harmonization, chart of accounts design, and master data governance.',
            },
            {
              heading: 'Core Financials, Procurement & Supply Chain Rollout',
              detail: 'End-to-end configuration of Financials, Procurement, Inventory, Order Management, Manufacturing, Costing, and Asset Management.',
            },
            {
              heading: 'Vietnam VAS, IFRS & Tax Localization',
              detail: 'Complete Circular 200 statutory reporting, multi-entity consolidation, multi-currency accounting, and automated e-Invoice integration.',
            },
            {
              heading: 'CRP/UAT Verification & Controlled Go-Live',
              detail: 'Industry-specific scenario testing, reconciled opening balance cutover, and dedicated hypercare during production transition.',
            },
          ],
          deliverables: [
            'Executive Solution Blueprint & Architecture Specification',
            'Production Oracle EBS / Fusion Cloud ERP Environment',
            'Localized VAS & IFRS Financial Reporting Suites',
            'Operations Manuals & Internal Capability Transfer',
          ],
          engagementModel: 'Turnkey Milestone-Based Project Delivery',
        },
        {
          id: 'epm-netsuite',
          code: 'SRV-02',
          category: 'oracle-erp',
          title: 'Financial Management & EPM',
          subtitle: 'Oracle Hyperion EPM · Oracle NetSuite · IFRS Consolidation',
          overview: 'Standardize enterprise budgeting, real-time budget control, multi-entity group financial consolidation on Oracle Hyperion EPM, and agile Cloud ERP rollouts on Oracle NetSuite.',
          scopeOfWork: [
            {
              heading: 'Enterprise Planning & Budgeting (EPM)',
              detail: 'Multi-dimensional budgeting across subsidiaries and cost centers with automated cost allocation and what-if scenario modeling.',
            },
            {
              heading: 'Group Financial Consolidation',
              detail: 'Automated intercompany eliminations, currency translation, VAS/IFRS consolidated reporting, and accelerated month-end close cycles.',
            },
            {
              heading: 'Profitability & Cost Management',
              detail: 'Granular margin analytics by branch, product line, sales channel, and customer segment for executive decision-making.',
            },
            {
              heading: 'Oracle NetSuite Cloud ERP Deployment',
              detail: 'Rapid 3–5 month Cloud ERP rollout tailored for fast-growing enterprises, subsidiaries, and distributed commercial networks.',
            },
          ],
          deliverables: [
            'Production Oracle EPM Planning & Consolidation Platform',
            'Real-Time Budget Control Integrated with Core ERP',
            'Executive CFO Dashboards & Multi-Dimensional Analytics',
            'Industry-Configured Oracle NetSuite Cloud Environment',
          ],
          engagementModel: 'Modular Turnkey Delivery or Integrated Core ERP Add-On',
        },
        {
          id: 'erp-modernization-upgrade',
          code: 'SRV-03',
          category: 'oracle-erp',
          title: 'ERP Upgrade & Data Migration',
          subtitle: 'ERP Modernization · EBS Upgrade · Cloud Migration · Data Cleansing',
          overview: 'Safely modernize legacy ERP systems without disrupting daily operations — spanning Oracle EBS upgrades, Cloud/Hybrid migration, legacy data cleansing, and clean-core re-architecture.',
          scopeOfWork: [
            {
              heading: 'Legacy Assessment & Modernization Roadmap',
              detail: 'Comprehensive audit of legacy CEMLI customizations, technical risk analysis, and phased upgrade or Cloud transition planning.',
            },
            {
              heading: 'Oracle EBS Version Upgrade & Cloud Migration',
              detail: 'Seamless upgrade to the latest Oracle EBS release or structured migration to Oracle Fusion Cloud ERP with minimized downtime.',
            },
            {
              heading: 'Data Cleansing, Reconciliation & Migration',
              detail: 'Extraction, cleansing, and multi-year historical data migration backed by automated 100% balance reconciliation checkpoints.',
            },
            {
              heading: 'Clean-Core Re-Architecture with Low-Code',
              detail: 'Decouple bespoke workflows onto modular Low-Code layers (APEX/Mendix) to keep Core ERP clean and future-upgrade ready.',
            },
          ],
          deliverables: [
            'ERP Architecture Audit & Modernization Roadmap',
            'Upgraded or Cloud-Migrated Production ERP System',
            'Automated Data Migration Scripts & Reconciliation Sign-Off',
            'Zero-Surprise Cutover Plan & Verified Rollback Strategy',
          ],
          engagementModel: 'Specialized Modernization Program with Strict Downtime SLAs',
        },
        {
          id: 'oracle-database-oci',
          code: 'SRV-04',
          category: 'oracle-erp',
          title: 'Oracle Database & Infrastructure Tuning',
          subtitle: 'Oracle Database · Oracle Cloud Infrastructure (OCI) · Performance Tuning',
          overview: 'Enterprise architecture design, high-availability administration, security hardening, and deep performance tuning (Fining & Tuning) for mission-critical Oracle Databases and OCI workloads.',
          scopeOfWork: [
            {
              heading: 'High Availability (HA) & Disaster Recovery Architecture',
              detail: 'Oracle RAC, Active Data Guard, and automated RMAN backup architectures engineered for strict banking and enterprise RPO/RTO targets.',
            },
            {
              heading: 'Deep Database & ERP Performance Tuning',
              detail: 'AWR/ASH diagnostics, critical SQL optimization, indexing, table partitioning, and memory tuning to accelerate batch and closing jobs.',
            },
            {
              heading: 'Oracle Cloud Infrastructure (OCI) Migration',
              detail: 'Infrastructure sizing, secure lift-and-shift or re-platforming of ERP/Database workloads to OCI, and ongoing cloud cost governance.',
            },
            {
              heading: 'Database Security Hardening & Health Checks',
              detail: 'Transparent Data Encryption (TDE), access control audits, quarterly security patching, and comprehensive system health assessments.',
            },
          ],
          deliverables: [
            'Before/After Performance Benchmark & Health Check Report',
            'Production Oracle Database HA/DR or OCI Infrastructure',
            'Automated Backup, DR Drill & Proactive Alerting Playbooks',
            'Long-Term Capacity Planning & License Optimization Guide',
          ],
          engagementModel: 'Focused Tuning Engagement, Cloud Migration, or Managed DBA Retainer',
        },
        {
          id: 'system-integration',
          code: 'SRV-05',
          category: 'extensions-ops',
          title: 'System & Data Integration',
          subtitle: 'ESB & Data Hub · Master Data Hub (MDM) · Payment Hub · AI & RPA',
          overview: 'Build centralized real-time integration connecting Core ERP seamlessly with Core Banking, e-Invoicing, POS, WMS, and satellite platforms — powered by automated workflows and embedded AI.',
          scopeOfWork: [
            {
              heading: 'Enterprise Service Bus (ESB) & API Gateway',
              detail: 'Scalable, fault-tolerant integration middleware engineered for millions of daily transactions with queuing and automated retry handling.',
            },
            {
              heading: 'Central Master Data Management (MDM)',
              detail: 'Single source of truth synchronizing customer, vendor, item, and chart-of-account master data across every enterprise application.',
            },
            {
              heading: 'Banking Payment Hub & e-Invoice Connectivity',
              detail: 'Direct host-to-host commercial banking connectivity for automated disbursements/collections and bi-directional e-Invoice synchronization.',
            },
            {
              heading: 'Workflow Automation & Embedded AI Agents',
              detail: 'Automate repetitive operational tasks via n8n, RPA, and embedded AI agents for document parsing, validation, and anomaly alerts.',
            },
          ],
          deliverables: [
            'Centralized ESB / API Integration Platform & Monitoring Console',
            'Real-Time Bi-Directional ERP – Bank – POS – e-Invoice Flows',
            'Automated Transaction Reconciliation & Exception Alerts',
            'API Specifications, MDM Governance Standards & Runbooks',
          ],
          engagementModel: 'Dedicated Integration Program or Core ERP Implementation Add-On',
        },
        {
          id: 'custom-development',
          code: 'SRV-06',
          category: 'extensions-ops',
          title: 'ERP Extensions & App Development',
          subtitle: 'Oracle APEX · Mendix · Power Platform · .NET Core · React · Node.js',
          overview: 'Design and build tailored enterprise applications, Web/Mobile portals, and specialized extensions around Core ERP using modern Low-Code and full-stack platforms without compromising core stability.',
          scopeOfWork: [
            {
              heading: 'Packaged Core ERP Extensions (SSG Suites)',
              detail: 'Deployment and tailoring of Digital Office, Expense Control, Procurement Portal, POS, Loan Management, and Cash Flow natively synced to ERP.',
            },
            {
              heading: 'Enterprise Low-Code Rapid Delivery',
              detail: 'Fast delivery of approval apps, executive reports, and vendor/distributor portals on Oracle APEX, Mendix, and Microsoft Power Platform.',
            },
            {
              heading: 'Full-Stack Bespoke Application Engineering',
              detail: 'Secure, scalable custom Web & Mobile software built on .NET Core, Node.js, React, and Microservices tailored to unique workflows.',
            },
            {
              heading: 'Omnichannel Customer, Dealer & Mobile Portals',
              detail: 'Digitized self-service ordering, real-time credit/balance lookup, and mobile approval apps for executives and field sales teams.',
            },
          ],
          deliverables: [
            'Production Web & Mobile Applications Synced with Core ERP',
            'Clean Source Code, Architecture Docs & UI/UX Specifications',
            'Automated QA, Security & Load-Testing Verification Reports',
            'Production Handover, Warranty & Admin Training',
          ],
          engagementModel: 'Fixed-Scope Custom Build or Agile Sprint Delivery',
        },
        {
          id: 'maintenance-training',
          code: 'SRV-07',
          category: 'extensions-ops',
          title: 'Maintenance, AMS & Training',
          subtitle: 'AMS · 24/7 SLA Support · System Health Check · User Training',
          overview: 'Ensure uninterrupted post-Go-Live excellence through structured Application Management Services (AMS), nationwide 24/7 SLA incident support, and role-based training that empowers your internal teams.',
          scopeOfWork: [
            {
              heading: 'Application Management Services (L1/L2/L3 Support)',
              detail: 'Dedicated functional and technical ticket resolution across Oracle ERP, EPM, and custom extensions governed by clear response SLAs.',
            },
            {
              heading: 'Proactive Monitoring & Preventive Maintenance',
              detail: 'Continuous system health monitoring, month-end and year-end close support, scheduled patching, and bottleneck remediation.',
            },
            {
              heading: 'Continuous Enhancements & New Reporting',
              detail: 'Agile enhancements, new management reports, and workflow adjustments as your business adds branches or updates policies.',
            },
            {
              heading: 'Structured Training for Users & IT Administrators',
              detail: 'Hands-on role-based training for finance, supply chain, key users, and IT admins supported by updated operational handbooks.',
            },
          ],
          deliverables: [
            'Structured Helpdesk Portal & Transparent SLA Tracking',
            'Monthly Operations Health, Incident & Optimization Reports',
            'Up-to-Date Resolution Knowledge Base & SOP Documentation',
            'Role-Based Training Curriculum & Certification Workshops',
          ],
          engagementModel: 'Annual Maintenance Contract (AMC) / SLA Support Retainer',
        },
        {
          id: 'it-outsourcing',
          code: 'SRV-08',
          category: 'extensions-ops',
          title: 'IT Outsourcing & Offshore (ODC)',
          subtitle: 'Dedicated ERP Consultants · Oracle DBA · Software Engineers · ODC',
          overview: 'Scale your technology capacity rapidly with senior ERP consultants, Oracle DBAs, and software engineers experienced in tier-1 Vietnamese banks and enterprises, or launch a dedicated Offshore Development Center (ODC).',
          scopeOfWork: [
            {
              heading: 'Dedicated ERP Functional & Technical Specialists',
              detail: 'Rapid onboarding of vetted Functional Consultants, PL/SQL/OAF/APEX/Fusion developers, and Solution Architects (onsite or hybrid).',
            },
            {
              heading: 'Managed Offshore Development Center (ODC)',
              detail: 'Dedicated cross-functional engineering squads (BA, Dev, QA, PM) aligned with your long-term digital roadmap under Agile delivery.',
            },
            {
              heading: 'Managed Oracle DBA & Infrastructure Engineers',
              detail: 'Experienced database and cloud operations specialists maintaining mission-critical uptime, backups, and security compliance.',
            },
            {
              heading: 'Strict Security Governance & Continuity Assurance',
              detail: 'Enterprise NDA compliance, transparent productivity metrics, and built-in bench backup to guarantee uninterrupted project velocity.',
            },
          ],
          deliverables: [
            'Vetted Senior Specialists Ready for Rapid Project Onboarding',
            'Transparent Monthly Velocity, SLA & Timesheet Reporting',
            'Strict Enterprise Data Security, NDA & Full IP Ownership',
            'Flexible Team Scaling Aligned to Project Milestones',
          ],
          engagementModel: 'Dedicated Specialists (Time & Material) or Long-Term Managed ODC',
        },
      ],
    },
    solutionsPage: {
      pageTitle: 'SSG Solution & Product Ecosystem',
      pageSubtitle: '6 enterprise value-chain solution groups, 7 SSG packaged products, and global partner platforms.',
      modulesHeading: 'Solution Modules',
      specsHeading: 'Platform & Technology',
      suitabilityHeading: 'Enterprise Role',
      consultBtn: 'Request Solution Consultation',
      productsHeading: '7 SSG Packaged Products',
      vendorsHeading: 'Enterprise Partner Platforms',
      techStackHeading: 'Development & Automation Technologies',
      ssgProducts: [
        'Digital Office & Expense Control',
        'Central Master Data Hub',
        'Payment Hub',
        'Point-of-Sales (POS)',
        'Cash Flow Management',
        'Procurement Suite',
        'Loan Management',
      ],
      vendorPlatforms: [
        'Oracle E-Business Suite',
        'Oracle Fusion Applications',
        'Oracle Hyperion',
        'NetSuite',
        'Microsoft',
        'Siemens',
        'Kinaxis',
        'ManageEngine',
        'SAS',
        'iDempiere',
        'HwaCom Systems',
        'dbiz',
      ],
      techPlatforms: [
        'Oracle APEX',
        'Power Platform',
        'Mendix',
        '.NET Core',
        'n8n',
        'Node.js',
        'React',
      ],
      tabs: [
        {
          id: 'insight-command',
          code: 'SOL-01',
          name: '1. Enterprise Insight & Command Center',
          platform: 'Decision · Executive Analytics & AI Command Center',
          overview: 'Executive KPI command center, scenario analysis, risk monitoring, and enterprise AI chatbot.',
          functionalModules: [
            {
              name: 'Enterprise KPI',
              code: 'KPI',
              description: 'Corporate-wide performance indicators',
            },
            {
              name: 'Scenario / What-if Analysis',
              code: 'WIA',
              description: 'Predictive scenario modeling & forecasting',
            },
            {
              name: 'Risk & Compliance Monitoring',
              code: 'RCM',
              description: 'Continuous risk & regulatory tracking',
            },
            {
              name: 'Visionary Dashboard Command Center',
              code: 'VDC',
              description: 'Real-time executive visual command center',
            },
            {
              name: 'Intranet & AI Chatbot',
              code: 'AIC',
              description: 'Corporate intranet portal & enterprise AI assistant',
            },
          ],
          technicalSpecs: [
            { label: 'Core Role', value: 'Data-driven executive decision making (Decision)' },
            { label: 'Platforms', value: 'Oracle BI, Hyperion, SAS, AI Agents & Data Warehouse' },
          ],
          targetEnterprises: 'C-Level executives requiring real-time KPI visibility, scenario simulation, and AI insights.',
        },
        {
          id: 'workflow-intelligence',
          code: 'SOL-02',
          name: '2. Workflow Intelligence & Automation',
          platform: 'Orchestration · Process Automation & Data Governance',
          overview: 'End-to-end process orchestration, embedded AI agents, ESB integration, and Master Data Hub.',
          functionalModules: [
            {
              name: 'Business Process Automation',
              code: 'BPA',
              description: 'Automated cross-departmental workflows',
            },
            {
              name: 'Embedded AI Agents',
              code: 'AIA',
              description: 'Intelligent AI agents embedded in operations',
            },
            {
              name: 'Enterprise Service Bus & Data Hub',
              code: 'ESB',
              description: 'Centralized integration bus & data hub',
            },
            {
              name: 'Data Governance & Master Data Management',
              code: 'MDM',
              description: 'Central Master Data Hub & governance',
            },
            {
              name: 'Identity Access Management',
              code: 'IAM',
              description: 'Unified user identity & access security',
            },
            {
              name: 'Process Orchestration',
              code: 'PRO',
              description: 'Multi-system workflow coordination',
            },
          ],
          technicalSpecs: [
            { label: 'Core Role', value: 'Enterprise workflow & data orchestration (Orchestration)' },
            { label: 'Technologies', value: 'Oracle APEX, Power Platform, Mendix, n8n, RPA, ESB' },
          ],
          targetEnterprises: 'Enterprises unifying Master Data, multi-system integration, and intelligent automation.',
        },
        {
          id: 'operation-excellence',
          code: 'SOL-03',
          name: '3. Operation Excellence',
          platform: 'Value Chain · Manufacturing, Supply Chain & Procurement',
          overview: 'Integrated planning, MES manufacturing, warehouse optimization, EAM, and procurement.',
          functionalModules: [
            {
              name: 'Planning & Scheduling Optimization',
              code: 'PSO',
              description: 'Production & supply planning optimization',
            },
            {
              name: 'Manufacturing Execution & Quality Control',
              code: 'MES',
              description: 'Shop-floor execution (MES) & QC',
            },
            {
              name: 'Inventory & Warehouse Optimization',
              code: 'WMS',
              description: 'Multi-warehouse inventory & WMS',
            },
            {
              name: 'Logistics & Delivery Performance',
              code: 'LOG',
              description: 'Fleet & delivery performance tracking',
            },
            {
              name: 'Asset & Maintenance Reliability',
              code: 'EAM',
              description: 'Enterprise Asset Management (EAM)',
            },
            {
              name: 'Procurement Suite & Supplier Collaboration',
              code: 'PRC',
              description: 'End-to-end sourcing & supplier portal',
            },
            {
              name: 'eDocument & Process Management',
              code: 'EDC',
              description: 'Digital Office & electronic approvals',
            },
          ],
          technicalSpecs: [
            { label: 'Core Role', value: 'Lean manufacturing & supply chain execution (Value Chain)' },
            { label: 'Platforms', value: 'Oracle ERP/SCM/WMS, Siemens, Kinaxis, SSG Procurement Suite' },
          ],
          targetEnterprises: 'Manufacturing, construction materials, FMCG, pharma, energy, and logistics leaders.',
        },
        {
          id: 'financial-control',
          code: 'SOL-04',
          name: '4. Financial Control & Performance',
          platform: 'Value Chain · Financial Governance, EPM & Treasury',
          overview: 'Comprehensive accounting, budgeting, consolidation, costing, cash flow, and IFRS/ESG.',
          functionalModules: [
            {
              name: 'Accounting Management',
              code: 'ACC',
              description: 'General Ledger, AP, AR & Fixed Assets',
            },
            {
              name: 'Vendor Invoice & iExpense Management',
              code: 'EXP',
              description: 'Automated vendor payables & expense control',
            },
            {
              name: 'Planning and Budgeting',
              code: 'PBG',
              description: 'Corporate planning & budget control (EPM)',
            },
            {
              name: 'Financial Consolidation',
              code: 'FCS',
              description: 'Multi-company group financial consolidation',
            },
            {
              name: 'Profitability & Cost Management',
              code: 'PCM',
              description: 'Granular product costing & profitability',
            },
            {
              name: 'Cash Flow Management & Payment Hub',
              code: 'CFM',
              description: 'Liquidity management & banking Payment Hub',
            },
            {
              name: 'Loan & Treasury Management',
              code: 'LTM',
              description: 'Corporate loan & treasury administration',
            },
            {
              name: 'IFRS, GAAP, ESG Transformation',
              code: 'IFS',
              description: 'VAS, IFRS, GAAP & ESG reporting compliance',
            },
          ],
          technicalSpecs: [
            { label: 'Core Role', value: 'Transparent financial control & corporate performance (Value Chain)' },
            { label: 'Platforms', value: 'Oracle Financials, Oracle Hyperion EPM, SSG Payment Hub & Loan Suite' },
          ],
          targetEnterprises: 'Banks, financial institutions, multi-subsidiary holding groups, and large enterprises.',
        },
        {
          id: 'growth-market',
          code: 'SOL-05',
          name: '5. Growth & Market Response',
          platform: 'Value Chain · Omnichannel Sales, Retail & CX',
          overview: 'Demand forecasting, omnichannel ordering, trade promotions, POS, and customer data platforms.',
          functionalModules: [
            {
              name: 'Demand Forecast & Market Insight',
              code: 'DFM',
              description: 'Demand planning & market intelligence',
            },
            {
              name: 'Omni-channel Ordering & DOM',
              code: 'OMO',
              description: 'Omnichannel & distributed order management',
            },
            {
              name: 'Trade Promotion & Pricing Management',
              code: 'TPM',
              description: 'Commercial promotions & dynamic pricing',
            },
            {
              name: 'Retailer Applications & Point-of-Sales',
              code: 'POS',
              description: 'Retail execution & SSG POS system',
            },
            {
              name: 'Customer Data Platform & Scoring',
              code: 'CDP',
              description: 'Unified customer profiles & scoring (CDP)',
            },
            {
              name: 'Customer Service Portal',
              code: 'CSP',
              description: 'Self-service customer support portal',
            },
            {
              name: 'ATP / CTP & Product Lifecycle (PLM)',
              code: 'PLM',
              description: 'Order promising & product lifecycle management',
            },
          ],
          technicalSpecs: [
            { label: 'Core Role', value: 'Commercial growth & customer responsiveness (Value Chain)' },
            { label: 'Platforms', value: 'Oracle CX, Order Management, SSG Point-of-Sales (POS), PLM' },
          ],
          targetEnterprises: 'FMCG, wholesale & retail chains, nationwide distributors, and service companies.',
        },
        {
          id: 'it-operation',
          code: 'SOL-06',
          name: '6. IT Operation',
          platform: 'Stability & Scale · Managed Services, DX & System Tuning',
          overview: 'System maintenance, technology outsourcing, offshore development, DX consulting, and tuning.',
          functionalModules: [
            {
              name: 'System Maintenance',
              code: 'MNT',
              description: 'Preventive & SLA application maintenance',
            },
            {
              name: 'Technology Outsourcing',
              code: 'OUT',
              description: 'Dedicated technical & functional staffing',
            },
            {
              name: 'Offshore Development',
              code: 'ODC',
              description: 'Offshore software engineering teams',
            },
            {
              name: 'DX Assessment & Consulting Services',
              code: 'DXA',
              description: 'Digital maturity assessment & advisory',
            },
            {
              name: 'Fining and Tuning Systems',
              code: 'FTS',
              description: 'Database & system performance optimization',
            },
          ],
          technicalSpecs: [
            { label: 'Core Role', value: 'Enterprise system stability, security & scale (Stability & Scale)' },
            { label: 'Platforms', value: 'Oracle Database, ManageEngine, HwaCom Systems, Cybersecurity' },
          ],
          targetEnterprises: 'Organizations requiring reliable 24/7 IT operations, system tuning, and engineering scale.',
        },
      ],
    },
    industriesPage: {
      pageTitle: '11 Packaged Industry Verticals & Enterprise Clients',
      pageSubtitle: 'Over 10 pre-packaged industry solutions delivered across Ho Chi Minh City & Hanoi.',
      sectorsTabLabel: '11 Packaged Industries',
      projectsTabLabel: 'Featured Clients & Projects',
      processesLabel: 'Core Vertical Capabilities',
      deployedModulesLabel: 'Applied Solutions & Suites',
      tableHeaders: {
        sector: 'Industry Sector',
        profile: 'Representative Clients',
        platform: 'Platforms',
        scope: 'Solution Scope',
        outcome: 'Key Value Delivered',
      },
      sectors: [
        {
          id: 'banking-finance',
          code: 'IND-01',
          name: 'Banking & Financial Institutions',
          englishSub: 'Ngân hàng & Tổ chức Tài chính',
          platform: 'Oracle ERP · Hyperion EPM · SSG Suites',
          summary: 'ACB, MB, VIB, HDBank, SHB, OCB, SeABank, LPBank, ABBank, PVcomBank, NCB, SCB, VietCapital Bank, Prudential, Bảo Minh, FE Credit, SHB Finance.',
          coreProcesses: [
            'Financial Accounting, Corporate Budgeting (EPM) & Consolidation',
            'Digital Office, Internal Expense Control (iExpense) & Centralized Procurement',
            'Core Banking Integration, Payment Hub, Loan Management & IFRS Reporting',
          ],
          oracleModulesUsed: ['Oracle ERP Financials', 'Oracle Hyperion EPM', 'Procurement Suite', 'Digital Office & Expense Control', 'Payment Hub'],
          valueOutcome: 'Standardized financial governance, real-time budget control, and automated procurement & expense approvals across nationwide branch networks.',
        },
        {
          id: 'construction-materials',
          code: 'IND-02',
          name: 'Construction Materials',
          englishSub: 'Vật liệu Xây dựng',
          platform: 'Oracle EBS / Fusion · MES · WMS',
          summary: 'Hoa Sen Group, Tôn Đông Á, MinhPhu Steel Pipe, Nghi Son Cement, Thiên Nam.',
          coreProcesses: [
            'Multi-plant manufacturing execution, BOM & actual product costing',
            'Coil/Lot inventory management, technical attributes & logistics',
            'Distributor network pricing, credit control & order management',
          ],
          oracleModulesUsed: ['Oracle EBS / Cloud ERP', 'Manufacturing & Costing', 'SCM & WMS', 'Order Management'],
          valueOutcome: 'Controlled multi-plant production BOMs, optimized technical-attribute inventory, and accurate multi-stage actual costing.',
        },
        {
          id: 'fmcg',
          code: 'IND-03',
          name: 'Fast-Moving Consumer Goods (FMCG)',
          englishSub: 'Tiêu dùng Nhanh',
          platform: 'Oracle ERP · SCM · CX · WMS',
          summary: 'Vinamilk, Unilever, Masan Group, Suntory PepsiCo, PepsiCo, Nutifood.',
          coreProcesses: [
            'Demand forecasting, supply planning & production scheduling',
            'Trade Promotion Management & omnichannel order fulfillment',
            'Batch/Lot & Expiry Date (FEFO) warehouse optimization',
          ],
          oracleModulesUsed: ['ERP & SCM', 'Trade Promotion Management', 'WMS', 'Enterprise KPI & BI'],
          valueOutcome: 'Connected end-to-end supply chain from plants to distributors with strict FEFO expiry control and measurable trade promotion ROI.',
        },
        {
          id: 'petroleum',
          code: 'IND-04',
          name: 'Petroleum & Oil Distribution',
          englishSub: 'Xăng dầu',
          platform: 'Oracle ERP · Payment Hub · POS',
          summary: 'PVOIL, PVFCCo (Petrovietnam) and nationwide depot & retail station networks.',
          coreProcesses: [
            'Depot inventory tracking, loss norms & landed cost management',
            'Automated retail station POS & e-Invoice synchronization into ERP',
            'Centralized treasury cash flow & multi-branch financial consolidation',
          ],
          oracleModulesUsed: ['Oracle ERP', 'Cash Flow Management', 'Payment Hub', 'POS & e-Invoice Integration'],
          valueOutcome: 'Centralized corporate treasury, tight depot loss control, and real-time POS & e-Invoice synchronization across nationwide retail stations.',
        },
        {
          id: 'wholesale-retail',
          code: 'IND-05',
          name: 'Wholesale & Retail',
          englishSub: 'Bán buôn & Bán lẻ',
          platform: 'Oracle ERP · Retail · CX · POS',
          summary: 'AEON, Lucky Group and nationwide supermarket & distribution chains.',
          coreProcesses: [
            'Centralized merchandising, supplier contracts & multi-store inventory',
            'Real-time Point-of-Sales (POS) & omnichannel order integration',
            'Automated multi-tender payment reconciliation & Customer Data Platform',
          ],
          oracleModulesUsed: ['ERP & Retail Apps', 'Point-of-Sales (POS)', 'Procurement Suite', 'Customer Data Platform'],
          valueOutcome: 'Unified omnichannel & POS sales data into Core ERP finance, accelerating inventory turnover and automating multi-tender reconciliation.',
        },
        {
          id: 'pharma-chemicals',
          code: 'IND-06',
          name: 'Pharmaceuticals & Chemicals',
          englishSub: 'Dược và Hóa chất',
          platform: 'Oracle Process Manufacturing · WMS · QC',
          summary: 'ADC, Saigon Paper and pharmaceutical, agrochemical & chemical manufacturers.',
          coreProcesses: [
            'Formula-based Process Manufacturing & strict Quality Control (QC)',
            'End-to-end Lot traceability, shelf-life control & regulatory compliance',
            'Batch-level actual costing & nationwide distribution management',
          ],
          oracleModulesUsed: ['Oracle Process Manufacturing', 'Quality Control', 'WMS Lot Control', 'Financials'],
          valueOutcome: 'End-to-end batch and formula traceability, strict quality compliance, and granular lot-level actual cost visibility.',
        },
        {
          id: 'garment-outsourcing',
          code: 'IND-07',
          name: 'Garment & Manufacturing Outsourcing',
          englishSub: 'May mặc & Gia công',
          platform: 'Oracle ERP · MES · Planning',
          summary: 'MXP and large-scale export garment & manufacturing enterprises.',
          coreProcesses: [
            'Export order management, fabric/trim consumption norms & scrap control',
            'Shop-floor production tracking (MES) & finished goods quality inspection',
            'Order-level profitability & actual job costing',
          ],
          oracleModulesUsed: ['ERP & MES', 'Planning & Scheduling', 'Procurement', 'Profitability & Cost Management'],
          valueOutcome: 'Real-time export order tracking across production lines, optimized material norms, and accurate margin visibility per style/order.',
        },
        {
          id: 'logistics',
          code: 'IND-08',
          name: 'Logistics',
          englishSub: 'Logistics & 3PL Operations',
          platform: 'Oracle ERP · WMS · EAM · Payment Hub',
          summary: 'Gemadept, Mai Linh and port, warehouse & fleet operators.',
          coreProcesses: [
            'Warehouse optimization (WMS) & fleet delivery performance',
            'Enterprise Asset Management (EAM) & preventive fleet maintenance',
            'Trip-level revenue and direct cost accounting',
          ],
          oracleModulesUsed: ['WMS & Logistics', 'Asset & Maintenance (EAM)', 'Oracle Financials', 'Payment Hub'],
          valueOutcome: 'Higher fleet and port asset availability, transparent P&L per service contract, and optimized 3PL warehouse throughput.',
        },
        {
          id: 'freight-forwarding',
          code: 'IND-09',
          name: 'Freight Forwarding & Express',
          englishSub: 'Giao nhận',
          platform: 'Oracle ERP · ESB Data Hub · AI & BI',
          summary: 'GHN (Giao Hàng Nhanh) and high-volume express delivery networks.',
          coreProcesses: [
            'High-volume waybill data integration from Core Systems into ERP Finance',
            'Automated COD reconciliation, customer billing & banking Payment Hub',
            'Hub operational expense control & regional P&L reporting',
          ],
          oracleModulesUsed: ['ESB & Data Hub', 'Payment Hub', 'Cash Flow Management', 'Oracle Financials'],
          valueOutcome: 'Seamless high-volume waybill integration into ERP finance, automated COD settlement, and real-time regional P&L command centers.',
        },
        {
          id: 'energy',
          code: 'IND-10',
          name: 'Energy',
          englishSub: 'Năng lượng',
          platform: 'Oracle ERP · EAM · Treasury · EPM',
          summary: 'Trung Nam Group, Thuận Hải and renewable energy & utility plants.',
          coreProcesses: [
            'Capital project budgeting, CIP tracking & fixed asset capitalization',
            'Plant equipment maintenance reliability (EAM) & spare parts procurement',
            'Corporate Loan & Treasury Management & group financial consolidation',
          ],
          oracleModulesUsed: ['Oracle ERP', 'EAM', 'Loan & Treasury Management', 'Financial Consolidation'],
          valueOutcome: 'Centralized capital project & treasury governance, improved plant asset reliability, and accelerated group financial consolidation.',
        },
        {
          id: 'education',
          code: 'IND-11',
          name: 'Education',
          englishSub: 'Giáo dục',
          platform: 'Oracle ERP · EPM · Digital Office · BI',
          summary: 'RMIT University and international education institutions.',
          coreProcesses: [
            'Campus budgeting, centralized procurement & digital expense approvals',
            'Student billing integration, automated e-Invoice & receivables',
            'International financial reporting compliance (IFRS / GAAP)',
          ],
          oracleModulesUsed: ['Financial Control & EPM', 'Procurement Suite', 'Digital Office & Expense Control', 'IFRS Reporting'],
          valueOutcome: 'Transparent institutional budgeting and procurement, automated student billing & e-invoicing, and full IFRS/GAAP reporting compliance.',
        },
      ],
      projects: [
        {
          id: 'PRJ-01',
          sector: 'Banking, Insurance & Financial Institutions',
          clientProfile: 'ACB · MB · VIB · HDBank · SHB · OCB · SeABank · LPBank · ABBank · PVcomBank · Prudential · Bảo Minh · FE Credit',
          platform: 'Oracle ERP · Hyperion EPM · SSG Suites',
          goLiveYear: 'Enterprise Production',
          scope: 'Financial Control · Planning & Budgeting · Procurement Suite · Digital Office & Expense Control.',
          operationalOutcome: 'Standardized financial governance, budgeting, and automated procurement & expense workflows.',
        },
        {
          id: 'PRJ-02',
          sector: 'Manufacturing & Construction Materials',
          clientProfile: 'Hoa Sen Group · Tôn Đông Á · MinhPhu Steel Pipe · Nghi Son Cement · Thiên Nam · Saigon Paper · MXP',
          platform: 'Oracle EBS / Fusion · MES · WMS',
          goLiveYear: 'Multi-Plant Operations',
          scope: 'Operation Excellence · Manufacturing & Costing · Inventory & WMS · Sales & Distribution.',
          operationalOutcome: 'Controlled production BOMs, optimized inventory, and accurate multi-stage actual costing.',
        },
        {
          id: 'PRJ-03',
          sector: 'FMCG & Retail Chains',
          clientProfile: 'Vinamilk · Unilever · Masan Group · Suntory PepsiCo · Nutifood · AEON · ADC · Lucky Group',
          platform: 'Oracle ERP · SCM · CX · POS',
          goLiveYear: 'Nationwide Rollout',
          scope: 'Growth & Market Response · Omni-channel Ordering · Trade Promotion · Point-of-Sales (POS).',
          operationalOutcome: 'Connected supply chain from manufacturing plants to distributors and retail stores.',
        },
        {
          id: 'PRJ-04',
          sector: 'Petroleum, Energy & Infrastructure',
          clientProfile: 'PVOIL · PVFCCo · Trung Nam Group · Thuận Hải',
          platform: 'Oracle ERP · EAM · Payment Hub',
          goLiveYear: 'Enterprise Scale',
          scope: 'Financial Consolidation · Cash Flow & Loan Management · Asset Maintenance (EAM) · Payment Hub.',
          operationalOutcome: 'Centralized treasury, capital asset reliability, and nationwide retail/depot integration.',
        },
        {
          id: 'PRJ-05',
          sector: 'Logistics, Express, Technology & Education',
          clientProfile: 'Gemadept · GHN · Vietravel · Mai Linh · VNG Games · RMIT University',
          platform: 'Oracle ERP · ESB Data Hub · AI & BI',
          goLiveYear: 'Continuous Operations',
          scope: 'Enterprise Service Bus & MDM · Payment Hub · Enterprise Insight & Command Center.',
          operationalOutcome: 'High-volume transaction integration and real-time executive KPI command centers.',
        },
      ],
      clientGroups: [
        {
          category: 'Banking & Financial Institutions',
          clients: ['ACB', 'MB', 'VIB', 'HDBank', 'SHB', 'OCB', 'SeABank', 'LPBank', 'ABBank', 'PVcomBank', 'NCB', 'SCB', 'VietCapital Bank', 'Prudential', 'Bảo Minh', 'FE Credit', 'SHB Finance'],
        },
        {
          category: 'Manufacturing & Construction Materials',
          clients: ['Hoa Sen Group', 'Tôn Đông Á', 'MinhPhu Steel Pipe', 'Nghi Son Cement', 'Thiên Nam', 'Saigon Paper', 'MXP'],
        },
        {
          category: 'FMCG & Retail',
          clients: ['Vinamilk', 'Unilever', 'Masan Group', 'Suntory PepsiCo', 'PepsiCo', 'Nutifood', 'AEON', 'ADC', 'Lucky Group'],
        },
        {
          category: 'Energy, Logistics & Education',
          clients: ['PVOIL', 'PVFCCo', 'Trung Nam Group', 'Thuận Hải', 'Gemadept', 'GHN', 'Vietravel', 'Mai Linh', 'VNG Games', 'S-Fone', 'RMIT University'],
        },
      ],
    },
    contactPage: {
      pageTitle: 'Contact SSG Management Solution JSC',
      pageSubtitle: 'Ho Chi Minh City HQ (Lutaco Tower) & Hanoi Office (Savina Building).',
      directoryTitle: 'Legal Profile & Offices',
      legalProfile: {
        vietnameseName: 'CÔNG TY CỔ PHẦN GIẢI PHÁP QUẢN LÝ SSG',
        englishName: 'SSG MANAGEMENT SOLUTION JOINT STOCK COMPANY (SSG JSC)',
        taxIdLabel: 'Tax ID',
        taxIdValue: '0305400820',
        foundedLabel: 'Founded',
        foundedValue: '2007 (Ho Chi Minh City & Hanoi)',
      },
      hcmOffice: {
        name: 'Headquarters (Ho Chi Minh City)',
        address: '2nd Floor, Lutaco Tower, 173A Nguyen Van Troi St, Ward 11, Phu Nhuan Dist, HCMC',
        phone: '(84-28) 3547 2425',
        hotline: '(84-28) 3547 2425',
        email: 'contact@ssg.vn',
      },
      hnOffice: {
        name: 'Hanoi Office',
        address: 'Room 401, 4th Floor, Savina Building, 1 Dinh Le St, Trang Tien Ward, Hoan Kiem Dist, Hanoi',
        phone: '(84-28) 3547 2425',
        hotline: 'contact@ssg.vn',
        email: 'contact@ssg.vn',
      },
      workingHoursLabel: 'Business Hours',
      workingHoursValue: 'Mon – Fri: 08:30 – 17:30 · Website: https://ssg.vn',
      quickTopicsHeading: 'Quick Topic Selection',
      quickTopicsDesc: 'Click a topic to pre-fill the form:',
      formTitle: 'Consultation & RFP Inquiry Form',
      formDesc: 'Routed directly to SSG Advisory via contact@ssg.vn.',
      fields: {
        fullName: 'Full Name',
        titleRole: 'Title / Department',
        companyName: 'Company Name',
        email: 'Corporate Email',
        phone: 'Phone Number',
        inquiryType: 'Topic of Interest',
        inquiryOptions: [
          'Our company wants to implement ERP — where do we start?',
          'We are currently running Oracle EBS and want to upgrade — what is required?',
          'Does SSG offer an enterprise procurement management solution?',
          'Our company needs to manage internal approval and expense workflows.',
          'We want executive dashboards and AI capabilities for our corporate data.',
          'We need to integrate ERP with banking / e-invoice / core systems.',
          'Submit an RFP/tender to SSG, or inquire about partnership / career opportunities.',
        ],
        details: 'Additional notes on scope or requirements (optional)',
        submit: 'Submit Inquiry',
      },
      confirmation: {
        heading: 'Inquiry Received',
        body: 'Thank you. An SSG consultant will respond within 1 business day.',
        newInquiry: 'Submit another inquiry',
      },
    },
    footer: {
      companyFullName: 'CÔNG TY CỔ PHẦN GIẢI PHÁP QUẢN LÝ SSG',
      englishFullName: 'SSG MANAGEMENT SOLUTION JOINT STOCK COMPANY (SSG JSC)',
      taxCode: 'Tax ID: 0305400820 · Founded: 2007',
      summary: 'True Leader in IT & Management Consulting · DIGITAL TRANSFORMATION · ERP · FSS · CX · SYS & DATA MANAGEMENT · TECHNOLOGY.',
      sitemapTitle: 'Sitemap',
      servicesTitle: '4 Core Services',
      solutionsTitle: '6 Solution Groups',
      contactTitle: 'Offices',
      copyright: '© 2007 – 2026 SSG Management Solution JSC (ssg.vn).',
      companyProfilePdfUrl: '/assets/aistudio/SSG_Profile_9694e57a.pdf',
    },
  },
};
