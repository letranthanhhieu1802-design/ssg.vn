import { Language } from './translations';
import caseBankingImg from '../assets/images/case_banking_hq_1795420319398.jpg';
import caseSteelImg from '../assets/images/case_steel_manufacturing_1795420319154.jpg';
import caseFmcgImg from '../assets/images/case_fmcg_supply_1795420319668.jpg';
import casePortImg from '../assets/images/case_energy_port_1795420319241.jpg';

export type CaseStudySectorId =
  | 'all'
  | 'banking'
  | 'manufacturing'
  | 'fmcg'
  | 'energy'
  | 'logistics';

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyItem {
  id: string;
  sectorId: Exclude<CaseStudySectorId, 'all'>;
  sectorLabel: string;
  clientProfile: string;
  clientReference: string;
  platform: string;
  deploymentScale: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  metrics: CaseStudyMetric[];
  challenge: string[];
  solution: string[];
  architectureModules: string[];
  outcomes: string[];
}

export interface CaseStudySectorTab {
  id: CaseStudySectorId;
  label: string;
}

export interface CaseStudiesDictionary {
  pageTitle: string;
  pageSubtitle: string;
  featuredLabel: string;
  readDetailLabel: string;
  backToListLabel: string;
  challengeHeading: string;
  solutionHeading: string;
  scopeHeading: string;
  outcomesHeading: string;
  impactHeading: string;
  clientProfileLabel: string;
  platformLabel: string;
  scaleLabel: string;
  relatedHeading: string;
  ctaHeading: string;
  ctaBody: string;
  ctaButton: string;
  sectors: CaseStudySectorTab[];
  items: CaseStudyItem[];
}

export const caseStudiesContent: Record<Language, CaseStudiesDictionary> = {
  vi: {
    pageTitle: 'Case Study',
    pageSubtitle:
      'Các bài toán chuyển đổi số, chuẩn hóa ERP, quản trị tài chính và tích hợp hệ thống mà SSG đã triển khai thực tế tại các ngân hàng và tập đoàn lớn tại Việt Nam.',
    featuredLabel: 'Dự án Tiêu biểu',
    readDetailLabel: 'Xem chi tiết dự án',
    backToListLabel: 'Quay lại danh sách Case Study',
    challengeHeading: 'Bối cảnh & Thách thức',
    solutionHeading: 'Kiến trúc Giải pháp SSG Triển khai',
    scopeHeading: 'Phạm vi & Hệ thống Tích hợp',
    outcomesHeading: 'Giá trị Vận hành Thực tế',
    impactHeading: 'Chỉ số Tác động Đo lường',
    clientProfileLabel: 'Nhóm khách hàng',
    platformLabel: 'Nền tảng công nghệ',
    scaleLabel: 'Quy mô triển khai',
    relatedHeading: 'Các dự án cùng hệ sinh thái',
    ctaHeading: 'Doanh nghiệp đang giải bài toán tương tự?',
    ctaBody:
      'Đội ngũ 50+ chuyên gia tư vấn giải pháp và 30+ kỹ thuật viên của SSG sẵn sàng rà soát hiện trạng và đề xuất lộ trình triển khai phù hợp.',
    ctaButton: 'Trao đổi với Chuyên gia SSG',
    sectors: [
      { id: 'all', label: 'Tất cả dự án' },
      { id: 'banking', label: 'Ngân hàng & Tài chính' },
      { id: 'manufacturing', label: 'Sản xuất & VLXD' },
      { id: 'fmcg', label: 'FMCG & Bán lẻ' },
      { id: 'energy', label: 'Năng lượng & Hạ tầng' },
      { id: 'logistics', label: 'Logistics & Dịch vụ' },
    ],
    items: [
      {
        id: 'banking-erp-epm',
        sectorId: 'banking',
        sectorLabel: 'Ngân hàng & Tài chính',
        clientProfile: 'Ngân hàng Thương mại Cổ phần Top đầu tại Việt Nam',
        clientReference: 'Tiêu biểu khối Ngân hàng (ACB · MB · VIB · HDBank · SHB)',
        platform: 'Oracle ERP · Hyperion EPM · SSG Procurement Suite',
        deploymentScale: 'Hội sở & 300+ Chi nhánh toàn quốc',
        title:
          'Chuẩn hóa Quản trị Tài chính, Lập Ngân sách & Mua sắm Tập trung Toàn hàng',
        summary:
          'Xây dựng trục quản trị chi phí nội bộ, lập kế hoạch ngân sách đa chiều và số hóa toàn bộ vòng đời mua sắm từ đề xuất, đấu thầu nhà cung cấp đến thanh toán đối soát tự động với Core Banking.',
        image: caseBankingImg,
        imageAlt: 'Trụ sở ngân hàng thương mại hiện đại tại TP. Hồ Chí Minh',
        metrics: [
          { value: '-55%', label: 'Thời gian lập & duyệt ngân sách năm' },
          { value: '100%', label: 'Kiểm soát vượt ngân sách theo thời gian thực' },
          { value: '300+', label: 'Đơn vị & chi nhánh vận hành đồng bộ' },
        ],
        challenge: [
          'Quy trình lập và phân bổ ngân sách giữa Hội sở và hàng trăm chi nhánh trước đây dựa trên hàng trăm file bảng tính rời rạc, mất nhiều tuần tổng hợp và khó truy vết phiên bản.',
          'Hoạt động mua sắm tài sản cố định, công cụ dụng cụ và chi phí vận hành (OPEX/CAPEX) thiếu một cổng tập trung để đánh giá nhà cung cấp, theo dõi hạn mức và phê duyệt đa tầng.',
          'Cần tích hợp hai chiều an toàn, độ trễ thấp giữa hệ thống kế toán quản trị nội bộ, hóa đơn điện tử và hạ tầng Core Banking hiện hữu.',
        ],
        solution: [
          'Triển khai nền tảng Oracle ERP làm lõi hạch toán tài chính nội bộ kết hợp Oracle Hyperion EPM chuẩn hóa mô hình lập kế hoạch ngân sách đa chiều theo Khối, Chi nhánh và Trung tâm chi phí.',
          'Tích hợp trọn bộ SSG Procurement Suite & Digital Office giúp tự động hóa luồng yêu cầu mua sắm, mời thầu trực tuyến (e-Bidding), so sánh báo giá và kiểm tra ngân sách tự động ngay tại bước khởi tạo.',
          'Thiết kế lớp tích hợp chuẩn hóa kết nối trực tiếp Core Banking, hệ thống ngân hàng thanh toán và cổng Hóa đơn điện tử theo chuẩn bảo mật ngành tài chính.',
        ],
        architectureModules: [
          'Oracle ERP Financials (GL / AP / FA)',
          'Oracle Hyperion Planning & Budgeting (EPM)',
          'SSG Procurement Suite & Vendor Portal',
          'SSG Digital Office & Expense Control',
          'Core Banking & E-Invoice Real-time Integration',
        ],
        outcomes: [
          'Rút ngắn hơn 55% chu kỳ tổng hợp và rà soát ngân sách toàn hàng, cho phép Ban Điều hành mô phỏng kịch bản chi phí tức thời.',
          'Loại bỏ hoàn toàn chứng từ giấy trong luồng trình ký chi phí và mua sắm tập trung, minh bạch toàn bộ lịch sử phê duyệt phục vụ kiểm toán nội bộ.',
          'Chuẩn hóa danh mục tài sản cố định và nhà cung cấp trên một nguồn dữ liệu chuẩn duy nhất (Single Source of Truth).',
        ],
      },
      {
        id: 'steel-multiplant-erp',
        sectorId: 'manufacturing',
        sectorLabel: 'Sản xuất & VLXD',
        clientProfile: 'Tập đoàn Sản xuất Thép & Tôn mạ Quy mô Khu vực',
        clientReference: 'Tiêu biểu khối Sản xuất (Hoa Sen Group · Tôn Đông Á · Nghi Sơn)',
        platform: 'Oracle E-Business Suite / Fusion · MES · WMS',
        deploymentScale: 'Đa nhà máy & Hệ thống phân phối toàn quốc',
        title:
          'Số hóa Chuỗi Sản xuất Đa nhà máy, Quản trị Tồn kho & Kế toán Giá thành Thực tế',
        summary:
          'Liên kết chặt chẽ từ kế hoạch sản xuất, định mức cuộn thép (BOM), xuất nhập kho theo mã cuộn/lô đến tính giá thành thực tế từng lệnh sản xuất và điều phối đơn hàng liên chi nhánh.',
        image: caseSteelImg,
        imageAlt: 'Nhà máy sản xuất tôn thép hiện đại với dây chuyền cuộn thép tự động',
        metrics: [
          { value: 'T+2', label: 'Chốt sổ & tính giá thành toàn tập đoàn' },
          { value: '-28%', label: 'Sai lệch tồn kho & hao hụt định mức' },
          { value: '99.4%', label: 'Độ chính xác truy xuất theo từng mã cuộn' },
        ],
        challenge: [
          'Đặc thù ngành thép và tôn mạ có biến động liên tục về quy cách (độ dày, khổ rộng, trọng lượng thực tế so với lý thuyết) khiến bài toán quản lý tồn kho theo cuộn và quy đổi đơn vị tính rất phức tạp.',
          'Dữ liệu sản xuất tại các nhà máy tách biệt với hệ thống bán hàng và kế toán tại trụ sở chính, gây chậm trễ trong việc tính giá thành sản phẩm và xác định biên lợi nhuận theo từng đơn hàng.',
          'Cần quản trị tồn kho chặt chẽ giữa kho nguyên liệu, bán thành phẩm tại xưởng cán/mạ và mạng lưới kho phân phối ở cả ba miền.',
        ],
        solution: [
          'Triển khai Oracle ERP (Manufacturing, Costing, Inventory, Order Management, Financials) được cấu hình chuyên sâu cho bài toán đa thuộc tính sản phẩm (Lot/Coil Attributes & Dual UOM).',
          'Kết nối trực tiếp dữ liệu cân điện tử, dây chuyền sản xuất (MES) và thiết bị quét mã vạch kho (WMS) vào lõi ERP để ghi nhận sản lượng và tiêu hao nguyên vật liệu theo ca sản xuất.',
          'Xây dựng bộ báo cáo điều hành giá thành và phân tích chênh lệch định mức (Standard vs. Actual Costing) theo từng dây chuyền và từng nhà máy.',
        ],
        architectureModules: [
          'Oracle Discrete / Process Manufacturing & Costing',
          'Oracle Inventory & Warehouse Management (WMS)',
          'Dual UOM & Coil-Level Lot Traceability',
          'MES & Industrial Weighbridge Integration',
          'Multi-Org Sales Distribution & Consolidated Financials',
        ],
        outcomes: [
          'Rút ngắn thời gian chốt sổ kế toán và tính giá thành toàn tập đoàn xuống còn T+2 sau kỳ khóa sổ.',
          'Kiểm soát tức thời tồn kho thực tế theo từng cuộn thép, giảm mạnh lượng hàng chậm luân chuyển và chênh lệch kiểm kê.',
          'Cung cấp dữ liệu biên lợi nhuận chính xác theo từng dòng sản phẩm và khu vực để Ban Lãnh đạo ra quyết định điều hành giá bán linh hoạt.',
        ],
      },
      {
        id: 'fmcg-national-supply',
        sectorId: 'fmcg',
        sectorLabel: 'FMCG & Bán lẻ',
        clientProfile: 'Tập đoàn Tiêu dùng Nhanh & Mạng lưới Bán lẻ Toàn quốc',
        clientReference: 'Tiêu biểu khối FMCG (Vinamilk · Masan · Unilever · AEON)',
        platform: 'Oracle ERP · SCM · CX · SSG POS',
        deploymentScale: 'Hàng trăm nhà phân phối & Hàng nghìn điểm bán',
        title:
          'Đồng bộ Chuỗi Cung ứng Đầu-Cuối, Quản trị Khuyến mãi & Mạng lưới Điểm bán',
        summary:
          'Kết nối liền mạch dữ liệu đặt hàng từ điểm bán (POS/DMS) đến kế hoạch cung ứng, quản trị chương trình Trade Promotion và đối soát công nợ tự động trên nền tảng Oracle ERP & SCM.',
        image: caseFmcgImg,
        imageAlt: 'Trung tâm kho vận và phân phối FMCG tự động quy mô lớn',
        metrics: [
          { value: '98.8%', label: 'Tỷ lệ giao hàng đúng hạn & đủ số lượng (OTIF)' },
          { value: '-40%', label: 'Thời gian xử lý & đối soát khuyến mãi thương mại' },
          { value: 'Real-time', label: 'Cập nhật tồn kho & doanh số toàn hệ thống' },
        ],
        challenge: [
          'Lưu lượng đơn hàng mỗi ngày cực lớn với hàng nghìn SKU, hạn sử dụng ngắn (FEFO) và chính sách chiết khấu/khuyến mãi thay đổi liên tục theo từng kênh bán hàng (GT, MT, Horeca).',
          'Dữ liệu giữa hệ thống DMS/POS tại điểm bán và lõi ERP bị trễ nhịp dẫn đến tình trạng nơi thiếu hàng, nơi tồn kho cận date.',
          'Việc đối soát ngân sách Trade Promotion và trả thưởng nhà phân phối tốn nhiều nhân lực thủ công và dễ phát sinh sai sót.',
        ],
        solution: [
          'Chuẩn hóa toàn bộ quy trình Order-to-Cash và Supply Chain Planning trên Oracle ERP/SCM, áp dụng chặt quy tắc quản lý lô và hạn sử dụng (FEFO) xuyên suốt các trung tâm phân phối.',
          'Triển khai lớp tích hợp API tốc độ cao đồng bộ đơn hàng, bảng giá, chính sách khuyến mãi và tồn kho thời gian thực giữa lõi ERP, DMS và hệ thống SSG Point-of-Sales (POS).',
          'Tự động hóa cơ chế tính toán chiết khấu, đối chiếu sản lượng đạt chuẩn và trích lập dự phòng chi phí Trade Promotion ngay trên sổ kế toán.',
        ],
        architectureModules: [
          'Oracle Order Management & Advanced Pricing',
          'Oracle Supply Chain & FEFO Inventory Control',
          'SSG Point-of-Sales (POS) & Omni-Channel Sync',
          'Trade Promotion & Distributor Rebate Engine',
          'Enterprise Insight Sales & Margin Command Center',
        ],
        outcomes: [
          'Nâng tỷ lệ giao hàng đúng hẹn – đủ hàng (OTIF) lên 98.8% và giảm rõ rệt tỷ lệ hàng cận date trên toàn hệ thống kho vùng.',
          'Giảm 40% thời gian quyết toán khuyến mãi thương mại với nhà phân phối, kiểm soát chặt chẽ tỷ lệ chi phí bán hàng trên doanh thu.',
          'Ban Lãnh đạo theo dõi doanh số, tồn kho kênh phân phối và độ phủ từng nhóm hàng theo thời gian thực.',
        ],
      },
      {
        id: 'energy-payment-consolidation',
        sectorId: 'energy',
        sectorLabel: 'Năng lượng & Hạ tầng',
        clientProfile: 'Tổng Công ty Xăng dầu & Tập đoàn Năng lượng Quốc gia',
        clientReference: 'Tiêu biểu khối Năng lượng (PVOIL · PVFCCo · Trung Nam Group)',
        platform: 'Oracle ERP · EAM · SSG Payment Hub · Cash Flow',
        deploymentScale: '40+ Công ty thành viên & Mạng lưới kho/cửa hàng',
        title:
          'Hợp nhất Tài chính Đa đơn vị, Quản trị Dòng tiền & Trung tâm Thanh toán Tập trung',
        summary:
          'Tập trung hóa báo cáo tài chính hợp nhất từ hàng chục đơn vị thành viên, tự động hóa kết nối thanh toán đa ngân hàng qua SSG Payment Hub và kiểm soát bảo trì tài sản hạ tầng (EAM).',
        image: casePortImg,
        imageAlt: 'Hạ tầng cảng năng lượng và logistics hiện đại vào lúc hoàng hôn',
        metrics: [
          { value: '40+', label: 'Đơn vị thành viên hợp nhất tự động' },
          { value: '85%', label: 'Giao dịch chi hộ & đối soát ngân hàng tự động' },
          { value: '-60%', label: 'Thời gian lập báo cáo hợp nhất quý/năm' },
        ],
        challenge: [
          'Mô hình Tập đoàn gồm hàng chục công ty con, liên doanh và chi nhánh có giao dịch nội bộ lớn, việc đối chiếu loại trừ giao dịch nội bộ và lập báo cáo hợp nhất mất rất nhiều thời gian.',
          'Lệnh thanh toán nhà cung cấp và quản lý dòng tiền phân tán trên nhiều tài khoản ngân hàng khác nhau, khó nhìn tổng thể thanh khoản hằng ngày.',
          'Hệ thống bồn bể, trạm bơm, nhà máy năng lượng đòi hỏi kế hoạch bảo trì định kỳ chặt chẽ để đảm bảo an toàn vận hành liên tục.',
        ],
        solution: [
          'Triển khai kiến trúc tài chính hợp nhất tập trung kết hợp SSG Cash Flow & Loan Management giúp Ban Tài chính theo dõi vị thế tiền mặt, hạn mức vay và lịch đáo hạn trên toàn tập đoàn.',
          'Tích hợp SSG Payment Hub kết nối trực tiếp Host-to-Host với các ngân hàng thương mại lớn, tự động hóa luồng đẩy lệnh thanh toán đã phê duyệt và tự động đối soát sổ phụ (Auto Reconciliation).',
          'Áp dụng Oracle Enterprise Asset Management (EAM) số hóa hồ sơ thiết bị, lịch bảo trì phòng ngừa và vật tư thay thế.',
        ],
        architectureModules: [
          'Oracle Financial Consolidation & Intercompany',
          'SSG Payment Hub (Multi-Bank Host-to-Host)',
          'SSG Cash Flow & Loan Management',
          'Oracle Enterprise Asset Management (EAM)',
          'Central Master Data Hub (MDM)',
        ],
        outcomes: [
          'Cắt giảm 60% thời gian lập báo cáo tài chính hợp nhất và loại trừ giao dịch nội bộ giữa hơn 40 đơn vị thành viên.',
          'Tự động hóa 85% quy trình thanh toán ngân hàng và đối chiếu sổ phụ, giảm thiểu rủi ro nhập liệu thủ công.',
          'Nâng cao độ sẵn sàng của tài sản hạ tầng và giúp CFO chủ động điều phối nguồn vốn tối ưu chi phí lãi vay.',
        ],
      },
      {
        id: 'logistics-esb-command',
        sectorId: 'logistics',
        sectorLabel: 'Logistics & Dịch vụ',
        clientProfile: 'Tập đoàn Khai thác Cảng Biển & Giao nhận Hàng đầu Việt Nam',
        clientReference: 'Tiêu biểu khối Logistics (Gemadept · GHN · Vietravel)',
        platform: 'Oracle ERP · ESB Data Hub · Central MDM · BI/AI',
        deploymentScale: 'Đa cảng biển, trung tâm phân loại & hàng triệu giao dịch/tháng',
        title:
          'Kiến trúc Tích hợp Dữ liệu Lưu lượng lớn (ESB & MDM) và Trung tâm Điều hành',
        summary:
          'Xây dựng trục tích hợp dữ liệu doanh nghiệp (ESB) và kho dữ liệu chủ (Central MDM) kết nối hệ thống vận hành cảng/giao vận với lõi tài chính Oracle ERP cùng Dashboard điều hành thời gian thực.',
        image: casePortImg,
        imageAlt: 'Cảng container nước sâu và hệ thống cẩu trục điều hành logistics',
        metrics: [
          { value: '1M+', label: 'Bản ghi giao dịch đồng bộ ổn định mỗi ngày' },
          { value: '99.95%', label: 'Độ sẵn sàng trục tích hợp ESB' },
          { value: '-70%', label: 'Công sức đối soát doanh thu & công nợ thủ công' },
        ],
        challenge: [
          'Doanh nghiệp vận hành đồng thời nhiều hệ thống chuyên ngành (TOS khai thác cảng, TMS vận tải, ứng dụng giao nhận, cổng hóa đơn điện tử) phát sinh hàng trăm nghìn giao dịch mỗi ngày.',
          'Dữ liệu khách hàng, biểu cước và hợp đồng không đồng nhất giữa các hệ thống khiến bộ phận tài chính mất nhiều ngày đối soát doanh thu và xuất hóa đơn.',
          'Ban Lãnh đạo cần một bức tranh điều hành hợp nhất (Command Center) theo dõi sản lượng, doanh thu và hiệu quả từng tuyến/đơn vị mà không phải chờ báo cáo cuối tháng.',
        ],
        solution: [
          'Thiết kế và triển khai trục tích hợp Enterprise Service Bus (ESB) chịu tải cao kết hợp SSG Central Master Data Hub (MDM) để đồng bộ danh mục khách hàng, dịch vụ và biểu cước chuẩn duy nhất.',
          'Tự động hóa luồng chuyển đổi dữ liệu tác nghiệp từ hệ thống chuyên ngành thành chứng từ doanh thu, công nợ và phát hành Hóa đơn điện tử tức thời trên Oracle ERP.',
          'Xây dựng hệ thống Enterprise Insight & Command Center với các chỉ số KPI vận hành – tài chính cập nhật liên tục và cảnh báo bất thường sớm.',
        ],
        architectureModules: [
          'Enterprise Service Bus (ESB) High-Throughput Pipeline',
          'SSG Central Master Data Hub (MDM)',
          'Oracle ERP Revenue & AR Automation',
          'E-Invoice & Payment Gateway Integration',
          'Enterprise Insight & Executive Command Center',
        ],
        outcomes: [
          'Xử lý ổn định hơn 1 triệu bản ghi giao dịch mỗi ngày với cơ chế giám sát lỗi, tự động đối chiếu và khôi phục giao dịch minh bạch.',
          'Giảm 70% nhân lực đối soát thủ công giữa vận hành và kế toán, tăng tốc độ thu hồi công nợ khách hàng.',
          'Tạo nền tảng dữ liệu sạch và chuẩn hóa sẵn sàng cho các mô hình dự báo sản lượng và tối ưu hóa bằng AI.',
        ],
      },
      {
        id: 'services-digital-office-ifrs',
        sectorId: 'banking',
        sectorLabel: 'Ngân hàng & Tài chính',
        clientProfile: 'Tập đoàn Bảo hiểm Nhân thọ & Tổ chức Giáo dục Quốc tế',
        clientReference: 'Tiêu biểu khối Dịch vụ & Bảo hiểm (Prudential · Bảo Minh · RMIT)',
        platform: 'Oracle ERP · SSG Digital Office · IFRS Reporting',
        deploymentScale: 'Toàn bộ khối văn phòng & các cơ sở đào tạo/chi nhánh',
        title:
          'Số hóa Quy trình Phê duyệt, Kiểm soát Chi phí & Báo cáo Chuẩn Quốc tế IFRS',
        summary:
          'Chuyển đổi toàn bộ luồng đề nghị tạm ứng, thanh toán công tác phí, mua sắm nội bộ lên SSG Digital Office kết nối chặt chẽ với hệ thống kế toán song song VAS – IFRS.',
        image: caseBankingImg,
        imageAlt: 'Khu trung tâm tài chính và văn phòng doanh nghiệp chuẩn quốc tế',
        metrics: [
          { value: '3x', label: 'Tốc độ luân chuyển hồ sơ phê duyệt nội bộ' },
          { value: 'VAS + IFRS', label: 'Hạch toán song song tự động hai chuẩn mực' },
          { value: '0', label: 'Chứng từ giấy trong quy trình trình ký chi phí' },
        ],
        challenge: [
          'Các tổ chức có vốn đầu tư nước ngoài và doanh nghiệp bảo hiểm phải tuân thủ đồng thời chuẩn mực kế toán Việt Nam (VAS) và báo cáo hợp nhất tập đoàn chuẩn quốc tế (IFRS / GAAP).',
          'Hàng nghìn yêu cầu tạm ứng, hoàn ứng, công tác phí và đề nghị thanh toán nhà cung cấp mỗi tháng xử lý qua email/giấy gây nghẽn cổ chai và khó kiểm soát tuân thủ chính sách (Policy Compliance).',
          'Cần một trải nghiệm thân thiện cho nhân sự không chuyên kế toán nhưng vẫn bảo đảm dữ liệu hạch toán chính xác ngay từ đầu vào.',
        ],
        solution: [
          'Triển khai SSG Digital Office & Expense Control với ma trận phê duyệt linh hoạt theo cấp bậc, hạn mức ngân sách và loại chi phí, hỗ trợ duyệt trực tiếp trên Web và thiết bị di động.',
          'Tích hợp tính năng đọc tự động dữ liệu Hóa đơn điện tử (XML/PDF), kiểm tra mã số thuế hợp lệ và tự động đối chiếu với đơn đặt hàng (3-Way Matching).',
          'Cấu hình sổ kế toán đa chuẩn mực (Multi-Ledger VAS & IFRS) trên nền tảng Oracle ERP giúp xuất báo cáo cho cơ quan thuế Việt Nam và Tập đoàn mẹ từ cùng một bộ dữ liệu giao dịch.',
        ],
        architectureModules: [
          'SSG Digital Office & Expense Control',
          'Dynamic Approval Matrix & Mobile Approval',
          'Automated E-Invoice Parsing & 3-Way Matching',
          'Oracle Multi-Ledger Accounting (VAS & IFRS)',
          'Audit Trail & Compliance Reporting',
        ],
        outcomes: [
          'Tăng tốc gấp 3 lần thời gian xử lý hồ sơ thanh toán và hoàn ứng nội bộ, nâng cao mức độ hài lòng của nhân viên và nhà cung cấp.',
          'Loại bỏ công việc chuyển đổi bảng tính thủ công giữa báo cáo VAS và IFRS mỗi cuối tháng.',
          'Đảm bảo 100% giao dịch chi tiêu tuân thủ đúng thẩm quyền phê duyệt và sẵn sàng giải trình kiểm toán độc lập.',
        ],
      },
    ],
  },
  en: {
    pageTitle: 'Case Studies',
    pageSubtitle:
      'Proven digital transformation, enterprise ERP modernization, financial control, and large-scale system integration engagements delivered by SSG across Vietnam’s leading banks and conglomerates.',
    featuredLabel: 'Featured Engagement',
    readDetailLabel: 'View Case Study',
    backToListLabel: 'Back to All Case Studies',
    challengeHeading: 'Business Context & Challenges',
    solutionHeading: 'SSG Solution Architecture',
    scopeHeading: 'Scope & Integrated Systems',
    outcomesHeading: 'Measured Operational Outcomes',
    impactHeading: 'Quantified Business Impact',
    clientProfileLabel: 'Client Profile',
    platformLabel: 'Technology Stack',
    scaleLabel: 'Deployment Scale',
    relatedHeading: 'Related Engagements',
    ctaHeading: 'Addressing a Similar Enterprise Challenge?',
    ctaBody:
      'Our team of 50+ solution consultants and 30+ enterprise engineers is ready to assess your current landscape and architect a practical roadmap.',
    ctaButton: 'Consult with SSG Advisors',
    sectors: [
      { id: 'all', label: 'All Projects' },
      { id: 'banking', label: 'Banking & Finance' },
      { id: 'manufacturing', label: 'Manufacturing & Steel' },
      { id: 'fmcg', label: 'FMCG & Retail' },
      { id: 'energy', label: 'Energy & Infrastructure' },
      { id: 'logistics', label: 'Logistics & Services' },
    ],
    items: [
      {
        id: 'banking-erp-epm',
        sectorId: 'banking',
        sectorLabel: 'Banking & Finance',
        clientProfile: 'Tier-1 Commercial Banks in Vietnam',
        clientReference: 'Banking Sector Track Record (ACB · MB · VIB · HDBank · SHB)',
        platform: 'Oracle ERP · Hyperion EPM · SSG Procurement Suite',
        deploymentScale: 'Headquarters & 300+ Nationwide Branches',
        title:
          'Standardizing Enterprise Financial Control, Budgeting & Centralized Procurement Across Commercial Banking Networks',
        summary:
          'Unified internal financial governance, multi-dimensional budgeting, and end-to-end procurement automation—from requisition and vendor e-bidding to automated Core Banking settlement.',
        image: caseBankingImg,
        imageAlt: 'Modern commercial banking headquarters tower in Ho Chi Minh City at twilight',
        metrics: [
          { value: '-55%', label: 'Annual budgeting & approval cycle time' },
          { value: '100%', label: 'Real-time budget threshold enforcement' },
          { value: '300+', label: 'Branches operating on one unified platform' },
        ],
        challenge: [
          'Annual budgeting and OPEX/CAPEX allocation across Headquarters and hundreds of branches previously relied on disconnected spreadsheets, taking weeks to consolidate with high version-control risk.',
          'Fixed asset acquisition and centralized procurement lacked an integrated portal for vendor evaluation, multi-tier approval matrices, and automated budget availability checks.',
          'Required secure, low-latency two-way integration between internal financial accounting, e-invoicing portals, and existing Core Banking systems.',
        ],
        solution: [
          'Implemented Oracle ERP as the core internal financial ledger paired with Oracle Hyperion EPM for multi-dimensional planning across divisions, branches, and cost centers.',
          'Deployed SSG Procurement Suite and Digital Office to automate purchase requisitions, supplier e-bidding, quote comparison, and real-time budget checking at initiation.',
          'Engineered standardized integration layers connecting Core Banking, payment clearing gateways, and e-invoice platforms under strict banking security standards.',
        ],
        architectureModules: [
          'Oracle ERP Financials (GL / AP / FA)',
          'Oracle Hyperion Planning & Budgeting (EPM)',
          'SSG Procurement Suite & Vendor Portal',
          'SSG Digital Office & Expense Control',
          'Core Banking & E-Invoice Real-time Integration',
        ],
        outcomes: [
          'Cut bank-wide budgeting consolidation cycles by over 55%, enabling executive leadership to run rapid cost scenario modeling.',
          'Eliminated paper-based expense and procurement workflows while establishing a full, audit-ready approval trail.',
          'Standardized fixed asset registries and supplier master data under a single source of truth.',
        ],
      },
      {
        id: 'steel-multiplant-erp',
        sectorId: 'manufacturing',
        sectorLabel: 'Manufacturing & Steel',
        clientProfile: 'Regional Steel & Coated Sheet Manufacturing Group',
        clientReference: 'Manufacturing Track Record (Hoa Sen Group · Ton Dong A · Nghi Son)',
        platform: 'Oracle E-Business Suite / Fusion · MES · WMS',
        deploymentScale: 'Multi-Plant & Nationwide Distribution Network',
        title:
          'Digitizing Multi-Plant Steel Production, Coil-Level Inventory & Actual Costing',
        summary:
          'Connected production scheduling, multi-attribute steel coil BOMs, barcode-driven WMS inventory, and actual job costing across manufacturing plants and regional distribution hubs.',
        image: caseSteelImg,
        imageAlt: 'Automated steel coil production hall with industrial precision lighting',
        metrics: [
          { value: 'T+2', label: 'Group-wide financial close & actual costing' },
          { value: '-28%', label: 'Inventory variance & material yield loss' },
          { value: '99.4%', label: 'Coil-level lot traceability accuracy' },
        ],
        challenge: [
          'Steel and coated-sheet production involves continuous attribute variations (gauge, width, theoretical vs. actual weight), making coil-level inventory and dual unit-of-measure tracking highly complex.',
          'Plant floor production records operated separately from headquarters sales and accounting, delaying actual product costing and order-level margin visibility.',
          'Required tight inventory visibility across raw material coils, work-in-process rolling lines, and nationwide regional warehouses.',
        ],
        solution: [
          'Deployed Oracle ERP (Manufacturing, Costing, Inventory, Order Management, Financials) configured specifically for multi-attribute steel coils and Dual UOM tracking.',
          'Integrated industrial weighbridges, MES shop-floor systems, and barcode WMS scanners directly into ERP to record shift-level output and material consumption.',
          'Delivered executive standard-vs-actual variance analytics across every rolling line and production plant.',
        ],
        architectureModules: [
          'Oracle Discrete / Process Manufacturing & Costing',
          'Oracle Inventory & Warehouse Management (WMS)',
          'Dual UOM & Coil-Level Lot Traceability',
          'MES & Industrial Weighbridge Integration',
          'Multi-Org Sales Distribution & Consolidated Financials',
        ],
        outcomes: [
          'Accelerated group-wide period close and actual product costing to T+2 days.',
          'Delivered real-time coil-level inventory accuracy, cutting slow-moving stock and reconciliation discrepancies.',
          'Equipped management with accurate SKU and regional margin visibility to support agile pricing decisions.',
        ],
      },
      {
        id: 'fmcg-national-supply',
        sectorId: 'fmcg',
        sectorLabel: 'FMCG & Retail',
        clientProfile: 'National FMCG Manufacturer & Multi-Channel Retail Group',
        clientReference: 'FMCG Track Record (Vinamilk · Masan · Unilever · AEON)',
        platform: 'Oracle ERP · SCM · CX · SSG POS',
        deploymentScale: 'Hundreds of Distributors & Thousands of Retail Outlets',
        title:
          'Synchronizing End-to-End Supply Chain, Trade Promotion & Nationwide Point-of-Sales',
        summary:
          'Unified high-volume retail and distributor order flows with FEFO warehouse control, automated trade promotion settlement, and real-time commercial analytics on Oracle ERP & SCM.',
        image: caseFmcgImg,
        imageAlt: 'Modern automated high-bay FMCG distribution warehouse',
        metrics: [
          { value: '98.8%', label: 'On-Time In-Full (OTIF) delivery rate' },
          { value: '-40%', label: 'Trade promotion reconciliation effort' },
          { value: 'Real-time', label: 'Channel inventory & sell-through visibility' },
        ],
        challenge: [
          'High daily order volume across thousands of SKUs, strict shelf-life expiry rules (FEFO), and rapidly shifting trade promotions across GT, MT, and Horeca channels.',
          'Synchronization lag between field DMS/POS tools and backend ERP caused regional stockouts alongside near-expiry stock buildup.',
          'Manual trade promotion validation and distributor rebate settlements consumed significant back-office effort.',
        ],
        solution: [
          'Standardized Order-to-Cash and Supply Chain Planning on Oracle ERP/SCM with enforced FEFO batch tracking across regional distribution centers.',
          'Implemented high-throughput APIs syncing orders, pricing tiers, promotions, and inventory in real time between Oracle ERP, DMS, and SSG Point-of-Sales (POS).',
          'Automated rebate calculation, volume attainment checks, and trade spend accruals directly inside financial ledgers.',
        ],
        architectureModules: [
          'Oracle Order Management & Advanced Pricing',
          'Oracle Supply Chain & FEFO Inventory Control',
          'SSG Point-of-Sales (POS) & Omni-Channel Sync',
          'Trade Promotion & Distributor Rebate Engine',
          'Enterprise Insight Sales & Margin Command Center',
        ],
        outcomes: [
          'Raised On-Time In-Full (OTIF) fulfillment to 98.8% while reducing near-expiry write-offs across regional depots.',
          'Reduced distributor promotion settlement cycle times by 40% with full visibility into trade spend ROI.',
          'Provided real-time dashboards tracking national sell-in, distributor stock, and SKU coverage.',
        ],
      },
      {
        id: 'energy-payment-consolidation',
        sectorId: 'energy',
        sectorLabel: 'Energy & Infrastructure',
        clientProfile: 'National Petroleum & Energy Infrastructure Corporation',
        clientReference: 'Energy Track Record (PVOIL · PVFCCo · Trung Nam Group)',
        platform: 'Oracle ERP · EAM · SSG Payment Hub · Cash Flow',
        deploymentScale: '40+ Subsidiaries & Nationwide Depot Network',
        title:
          'Multi-Entity Financial Consolidation, Cash Flow Control & Automated Payment Hub',
        summary:
          'Centralized multi-subsidiary financial consolidation, automated multi-bank Host-to-Host payments via SSG Payment Hub, and preventive infrastructure asset maintenance (EAM).',
        image: casePortImg,
        imageAlt: 'Deep-water maritime and energy terminal infrastructure at blue hour',
        metrics: [
          { value: '40+', label: 'Subsidiaries consolidated automatically' },
          { value: '85%', label: 'Bank payments & statements auto-reconciled' },
          { value: '-60%', label: 'Quarterly & annual consolidation close time' },
        ],
        challenge: [
          'Operating across dozens of subsidiaries and joint ventures with complex intercompany trading made manual consolidation slow and error-prone.',
          'Supplier disbursements and cash balances were fragmented across multiple commercial banks, obscuring daily group liquidity.',
          'Critical depots, pipelines, and energy plants required disciplined preventive maintenance to maintain safe uninterrupted operations.',
        ],
        solution: [
          'Implemented centralized financial consolidation paired with SSG Cash Flow & Loan Management to give Treasury real-time visibility into group cash positions and debt maturities.',
          'Deployed SSG Payment Hub with direct Host-to-Host connectivity to major Vietnamese banks, automating approved payment execution and bank statement reconciliation.',
          'Rolled out Oracle Enterprise Asset Management (EAM) to digitize asset hierarchies, preventive schedules, and spare-parts inventory.',
        ],
        architectureModules: [
          'Oracle Financial Consolidation & Intercompany',
          'SSG Payment Hub (Multi-Bank Host-to-Host)',
          'SSG Cash Flow & Loan Management',
          'Oracle Enterprise Asset Management (EAM)',
          'Central Master Data Hub (MDM)',
        ],
        outcomes: [
          'Reduced consolidated financial reporting and intercompany elimination timelines by 60% across 40+ entities.',
          'Automated 85% of payment clearing and bank reconciliation workflows, minimizing manual entry risks.',
          'Improved infrastructure asset uptime and empowered Treasury to optimize working capital and borrowing costs.',
        ],
      },
      {
        id: 'logistics-esb-command',
        sectorId: 'logistics',
        sectorLabel: 'Logistics & Services',
        clientProfile: 'Leading Maritime Port Operator & National Logistics Group',
        clientReference: 'Logistics Track Record (Gemadept · GHN · Vietravel)',
        platform: 'Oracle ERP · ESB Data Hub · Central MDM · BI/AI',
        deploymentScale: 'Multi-Port Terminals & Millions of Monthly Transactions',
        title:
          'High-Throughput Enterprise Integration (ESB & MDM) & Executive Command Center',
        summary:
          'Architected a resilient Enterprise Service Bus (ESB) and Central Master Data Hub unifying port/delivery operations with Oracle ERP billing and real-time executive dashboards.',
        image: casePortImg,
        imageAlt: 'Maritime container terminal cranes and shipping operations at dusk',
        metrics: [
          { value: '1M+', label: 'Daily transaction records synced reliably' },
          { value: '99.95%', label: 'ESB integration backbone availability' },
          { value: '-70%', label: 'Manual billing & revenue reconciliation work' },
        ],
        challenge: [
          'Running specialized vertical platforms (Port TOS, Transport TMS, parcel apps, e-invoicing) generated hundreds of thousands of daily transactions across siloed databases.',
          'Inconsistent customer, tariff, and contract master data caused multi-day bottlenecks in revenue reconciliation and billing.',
          'Leadership needed a unified Command Center showing real-time throughput, revenue, and route profitability without waiting for month-end reports.',
        ],
        solution: [
          'Architected a high-throughput Enterprise Service Bus (ESB) alongside SSG Central Master Data Hub (MDM) to synchronize unified customer, service, and tariff master records.',
          'Automated end-to-end transformation of operational events into Oracle ERP revenue entries, receivables, and instant e-invoice issuance.',
          'Built an Enterprise Insight & Command Center delivering continuous operational-financial KPIs and automated anomaly alerts.',
        ],
        architectureModules: [
          'Enterprise Service Bus (ESB) High-Throughput Pipeline',
          'SSG Central Master Data Hub (MDM)',
          'Oracle ERP Revenue & AR Automation',
          'E-Invoice & Payment Gateway Integration',
          'Enterprise Insight & Executive Command Center',
        ],
        outcomes: [
          'Processed over 1 million daily transaction records at 99.95% uptime with automated exception tracking and replay.',
          'Cut manual operations-to-finance reconciliation workload by 70% while accelerating customer collections.',
          'Established a governed data foundation ready for AI demand forecasting and capacity optimization.',
        ],
      },
      {
        id: 'services-digital-office-ifrs',
        sectorId: 'banking',
        sectorLabel: 'Banking & Finance',
        clientProfile: 'International Insurance Group & Global University Campus',
        clientReference: 'Insurance & Education Track Record (Prudential · Bao Minh · RMIT)',
        platform: 'Oracle ERP · SSG Digital Office · IFRS Reporting',
        deploymentScale: 'Nationwide Corporate Offices & Campuses',
        title:
          'Paperless Internal Approvals, Expense Governance & Dual VAS–IFRS Financial Reporting',
        summary:
          'Digitized employee advances, travel expenses, and vendor approvals on SSG Digital Office tightly integrated with automated dual-ledger VAS and IFRS accounting.',
        image: caseBankingImg,
        imageAlt: 'International corporate financial district offices in Vietnam',
        metrics: [
          { value: '3x', label: 'Faster internal approval turnaround' },
          { value: 'VAS + IFRS', label: 'Automated parallel statutory & group ledgers' },
          { value: '0', label: 'Paper forms in internal expense workflows' },
        ],
        challenge: [
          'Multinational insurers and international universities must comply simultaneously with Vietnamese Accounting Standards (VAS) and global IFRS / GAAP group consolidation.',
          'Thousands of monthly advances, expense claims, and supplier invoices handled via email and paper created bottlenecks and policy compliance gaps.',
          'Needed an intuitive self-service experience for non-finance staff while capturing accurate accounting dimensions upfront.',
        ],
        solution: [
          'Deployed SSG Digital Office & Expense Control with configurable multi-tier approval matrices by role, budget owner, and policy rules across web and mobile.',
          'Integrated automated e-invoice XML/PDF parsing, tax ID validation, and 3-way matching against approved purchase orders.',
          'Configured Oracle Multi-Ledger accounting (VAS & IFRS) to generate local statutory filings and global parent reports from a single transaction dataset.',
        ],
        architectureModules: [
          'SSG Digital Office & Expense Control',
          'Dynamic Approval Matrix & Mobile Approval',
          'Automated E-Invoice Parsing & 3-Way Matching',
          'Oracle Multi-Ledger Accounting (VAS & IFRS)',
          'Audit Trail & Compliance Reporting',
        ],
        outcomes: [
          'Tripled approval turnaround speed for internal expense claims and vendor payments.',
          'Eliminated manual month-end spreadsheet conversions between VAS statutory books and IFRS group packages.',
          'Achieved 100% policy enforcement and complete auditability for independent statutory reviews.',
        ],
      },
    ],
  },
};
