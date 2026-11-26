import { Language } from './translations';

export interface SsgProductDetail {
  code: string;
  platformTag: string;
  overview: string;
  capabilities: {
    heading: string;
    detail: string;
  }[];
  outcomes: string[];
  integrationNote: string;
}

export const ssgProductDetails: Record<
  Language,
  Record<string, SsgProductDetail>
> = {
  vi: {
    'Digital Office & Expense Control': {
      code: 'SSG-DO',
      platformTag: 'Oracle APEX · Web & Mobile · e-Signature · Core ERP',
      overview:
        'Bộ giải pháp Văn phòng số & Kiểm soát chi phí nội bộ do SSG phát triển, giúp doanh nghiệp số hóa trọn vẹn quy trình trình ký, đề nghị thanh toán, tạm ứng – hoàn ứng và kiểm soát chặt hạn mức ngân sách gắn trực tiếp với hệ thống ERP.',
      capabilities: [
        {
          heading: 'Trình ký Số & Ma trận Phê duyệt Động',
          detail:
            'Thiết lập linh hoạt luồng phê duyệt đa cấp theo đơn vị, hạn mức, dự án và tích hợp chữ ký số hợp pháp trên web và ứng dụng di động.',
        },
        {
          heading: 'Quản trị Tạm ứng, Hoàn ứng & Công tác phí',
          detail:
            'Nhân sự khởi tạo đề nghị trực tuyến kèm chụp hóa đơn/chứng từ; hệ thống tự động đối chiếu định mức chi phí theo cấp bậc và khu vực.',
        },
        {
          heading: 'Kiểm soát Ngân sách Tức thời Trước Chi tiêu',
          detail:
            'Tự động kiểm tra và giữ ngân sách (Budget Check) tại từng trung tâm chi phí ngay khi lập tờ trình, ngăn chặn chi vượt kế hoạch.',
        },
        {
          heading: 'Tích hợp Hai chiều Với Kế toán ERP & Hóa đơn Điện tử',
          detail:
            'Tự động đẩy chứng từ đã duyệt thành bút toán phải trả (AP) và đồng bộ trạng thái thanh toán theo thời gian thực.',
        },
      ],
      outcomes: [
        'Cắt giảm 60–70% thời gian luân chuyển và phê duyệt hồ sơ chi phí',
        'Loại bỏ chứng từ giấy, thất lạc hóa đơn và nhập liệu kế toán trùng lặp',
        'Kiểm soát kỷ luật ngân sách chủ động trên toàn bộ chi nhánh, phòng ban',
        'Sẵn sàng triển khai nhanh, dễ mở rộng thêm các quy trình nội bộ mới',
      ],
      integrationNote:
        'Tích hợp chuẩn hóa với Oracle E-Business Suite, Oracle Fusion Cloud ERP, NetSuite và các hệ thống chữ ký số/hóa đơn điện tử tại Việt Nam.',
    },
    'Central Master Data Hub': {
      code: 'SSG-MDM',
      platformTag: 'Enterprise MDM · Data Governance · ESB / API',
      overview:
        'Trung tâm quản trị dữ liệu danh mục dùng chung (Khách hàng, Nhà cung cấp, Vật tư/SKU, Cấu trúc tổ chức, Hệ thống tài khoản), đảm bảo một chuẩn dữ liệu sạch và nhất quán cho toàn tập đoàn đa công ty thành viên.',
      capabilities: [
        {
          heading: 'Quy trình Khởi tạo & Phê duyệt Danh mục Tập trung',
          detail:
            'Chuẩn hóa biểu mẫu yêu cầu mở mã mới, tự động kiểm tra trùng lặp theo mã số thuế/thuộc tính và định tuyến phê duyệt đa phòng ban.',
        },
        {
          heading: 'Chuẩn hóa Quy tắc Mã hóa & Phân cấp Thuộc tính',
          detail:
            'Thiết lập bộ quy tắc đặt mã tự động, kiểm soát trường dữ liệu bắt buộc và lịch sử phiên bản thay đổi cho từng nhóm danh mục.',
        },
        {
          heading: 'Đồng bộ Phân phối Tự động Sang Đa Hệ thống',
          detail:
            'Phân phối tức thời dữ liệu chuẩn từ Hub đến Oracle ERP, WMS, POS, CRM, EPM và Kho dữ liệu BI thông qua API/ESB.',
        },
        {
          heading: 'Giám sát & Làm sạch Chất lượng Dữ liệu Định kỳ',
          detail:
            'Báo cáo điểm chất lượng dữ liệu, phát hiện bản ghi thiếu thông tin, trùng lặp hoặc không còn giao dịch để khóa/làm sạch kịp thời.',
        },
      ],
      outcomes: [
        'Xóa bỏ hoàn toàn tình trạng trùng mã vật tư, khách hàng và nhà cung cấp',
        'Tạo nền tảng dữ liệu tin cậy cho hợp nhất báo cáo tài chính và BI/AI',
        'Rút ngắn thời gian đưa sản phẩm mới và đối tác mới vào vận hành',
        'Giảm sai sót giao dịch liên hệ thống và công sức đối soát thủ công',
      ],
      integrationNote:
        'Hoạt động độc lập hoặc làm lớp quản trị dữ liệu trung tâm đồng bộ tự động với Oracle ERP, SAP, CRM, POS và Data Warehouse.',
    },
    'Payment Hub': {
      code: 'SSG-PAY',
      platformTag: 'Host-to-Host Banking · ISO 20022 · ERP Treasury',
      overview:
        'Cổng thanh toán và kết nối ngân hàng trực tiếp (Host-to-Host) giúp doanh nghiệp đẩy lệnh chi đã phê duyệt từ ERP thẳng tới nhiều ngân hàng, tự động nhận sao kê và đối chiếu sổ phụ an toàn tuyệt đối.',
      capabilities: [
        {
          heading: 'Kết nối Đa Ngân hàng Trên Một Cổng Duy nhất',
          detail:
            'Chuẩn hóa giao thức kết nối trực tiếp tới các ngân hàng thương mại lớn trong và ngoài nước thay vì đăng nhập từng Internet Banking riêng lẻ.',
        },
        {
          heading: 'Tự động Đẩy Lệnh Chi & Ký Duyệt Tập trung',
          detail:
            'Chuyển bảng kê thanh toán nhà cung cấp, chi lương, nộp thuế từ ERP kèm mã hóa đầu cuối và phân quyền phê duyệt theo hạn mức.',
        },
        {
          heading: 'Tự động Nhận Sao kê & Hạch toán Đối chiếu (Auto-Recon)',
          detail:
            'Cập nhật tức thời kết quả giao dịch, số dư tài khoản và tự động đối chiếu bút toán ngân hàng vào sổ cái ERP.',
        },
        {
          heading: 'Bảo mật Cao & Kiểm soát Gian lận Thanh toán',
          detail:
            'Kiểm tra khớp tài khoản thụ hưởng với dữ liệu nhà cung cấp chuẩn, ngăn sửa tay file thanh toán và lưu vết kiểm toán đầy đủ.',
        },
      ],
      outcomes: [
        'Loại bỏ thao tác tải file và lập ủy nhiệm chi thủ công trên từng ngân hàng',
        'Giảm tối đa rủi ro sai sót chuyển khoản và gian lận tài chính',
        'Rút ngắn thời gian đối chiếu sổ phụ ngân hàng hàng ngày xuống vài phút',
        'Cập nhật chính xác vị thế tiền mặt tập đoàn theo thời gian thực',
      ],
      integrationNote:
        'Đã triển khai thực tiễn kết nối Host-to-Host với nhiều ngân hàng lớn tại Việt Nam, tích hợp mượt mà với Oracle AP, Cash Management và Treasury.',
    },
    'Point-of-Sales (POS)': {
      code: 'SSG-POS',
      platformTag: 'Retail Cloud · Offline-First POS · ERP Integration',
      overview:
        'Hệ thống Điểm bán hàng (POS) hiệu năng cao dành cho chuỗi bán lẻ, siêu thị và hệ thống phân phối, đồng bộ thời gian thực giá bán, khuyến mãi, thẻ thành viên, tồn kho và hóa đơn điện tử với Core ERP.',
      capabilities: [
        {
          heading: 'Bán hàng Tốc độ Cao & Vận hành Liên tục Offline',
          detail:
            'Tối ưu thao tác thu ngân giờ cao điểm, hỗ trợ thanh toán đa phương thức (QR động, thẻ, ví điện tử, điểm thưởng) và tiếp tục bán hàng khi gián đoạn mạng.',
        },
        {
          heading: 'Đồng bộ Giá bán, Khuyến mãi & Khách hàng Thân thiết',
          detail:
            'Cập nhật tập trung bảng giá theo khu vực/cửa hàng, tự động áp dụng combo khuyến mãi, voucher và tích – đổi điểm thành viên tức thì.',
        },
        {
          heading: 'Phát hành Hóa đơn Điện tử Từ Máy tính tiền',
          detail:
            'Tích hợp chuẩn hóa với nhà cung cấp hóa đơn điện tử đáp ứng đầy đủ quy định cơ quan Thuế và tự động gửi biên lai cho khách hàng.',
        },
        {
          heading: 'Kết nối Trực tiếp Tồn kho & Doanh thu Về ERP',
          detail:
            'Tự động tổng hợp doanh thu ca, tiền nộp quỹ, xuất kho bán hàng và giá vốn trực tiếp về hệ thống quản trị trung tâm.',
        },
      ],
      outcomes: [
        'Xử lý ổn định lưu lượng giao dịch lớn trên hàng trăm điểm bán đồng thời',
        'Đồng bộ tuyệt đối số liệu doanh thu và tồn kho giữa cửa hàng và trụ sở chính',
        'Rút ngắn thời gian kết ca và đối soát dòng tiền bán lẻ cuối ngày',
        'Dễ dàng nhân rộng nhanh khi khai trương cửa hàng hoặc chi nhánh mới',
      ],
      integrationNote:
        'Thiết kế chuyên biệt để mở rộng liền mạch từ Oracle ERP/SCM/Retail hoặc vận hành đồng bộ qua API với hệ thống lõi doanh nghiệp.',
    },
    'Cash Flow Management': {
      code: 'SSG-CFM',
      platformTag: 'Treasury Analytics · Liquidity Forecasting · ERP',
      overview:
        'Giải pháp quản trị và dự báo dòng tiền tập trung cho doanh nghiệp và tập đoàn đa đơn vị, giúp Ban Tài chính kiểm soát thanh khoản hàng ngày, lập kế hoạch dòng tiền đa kỳ và tối ưu nguồn vốn lưu động.',
      capabilities: [
        {
          heading: 'Tổng hợp Vị thế Tiền mặt Toàn Tập đoàn (Cash Position)',
          detail:
            'Theo dõi tập trung số dư thực tế theo từng công ty thành viên, ngân hàng và loại ngoại tệ trên một màn hình thống nhất.',
        },
        {
          heading: 'Lập Kế hoạch & Dự báo Dòng tiền Đa kỳ',
          detail:
            'Tự động tổng hợp dòng tiền dự kiến thu/chi từ công nợ AR/AP, hợp đồng mua bán, lịch trả nợ vay, lương thưởng và ngân sách đầu tư.',
        },
        {
          heading: 'Phân tích Sai lệch Kế hoạch – Thực tế Dòng tiền',
          detail:
            'So sánh trực quan dòng tiền thực thu/thực chi so với dự báo theo tuần/tháng để nâng cao độ chính xác điều hành nguồn vốn.',
        },
        {
          heading: 'Cảnh báo Thanh khoản & Mô phỏng Kịch bản Tiền mặt',
          detail:
            'Phát hiện sớm điểm thiếu hụt hoặc dư thừa tiền mặt cục bộ để chủ động điều chuyển vốn nội bộ, gửi kỳ hạn hoặc giải ngân hạn mức.',
        },
      ],
      outcomes: [
        'Nắm bắt bức tranh thanh khoản tập đoàn chính xác mỗi ngày',
        'Chủ động phòng ngừa rủi ro mất cân đối dòng tiền ngắn hạn',
        'Tối ưu hiệu quả sử dụng nguồn tiền nhàn rỗi và giảm chi phí lãi vay',
        'Giảm mạnh công sức tổng hợp báo cáo dòng tiền thủ công từ nhiều đơn vị',
      ],
      integrationNote:
        'Kết nối đồng bộ với SSG Payment Hub, SSG Loan Management và phân hệ Kế toán – Công nợ của Oracle ERP / EPM.',
    },
    'Procurement Suite': {
      code: 'SSG-PRC',
      platformTag: 'e-Sourcing · Supplier Portal · Budget Control',
      overview:
        'Bộ giải pháp Quản trị Mua sắm & Cộng tác Nhà cung cấp toàn diện, chuẩn hóa từ khâu lập nhu cầu mua hàng, tổ chức đấu thầu – chào giá cạnh tranh trực tuyến đến quản trị hợp đồng và đánh giá nhà cung cấp.',
      capabilities: [
        {
          heading: 'Quản lý Nhu cầu Mua hàng & Gộp Đơn Tập trung',
          detail:
            'Thu thập yêu cầu mua sắm (PR) từ các đơn vị, kiểm tra ngân sách tự động và gom nhu cầu dùng chung để gia tăng lợi thế đàm phán.',
        },
        {
          heading: 'Đấu thầu Trực tuyến & So sánh Báo giá Minh bạch',
          detail:
            'Tổ chức e-RFQ/e-Bidding bảo mật, tự động lập bảng so sánh giá, điều kiện thanh toán, lịch sử mua và tiêu chí kỹ thuật.',
        },
        {
          heading: 'Cổng Thông tin Nhà cung cấp (Supplier Portal)',
          detail:
            'Nhà cung cấp trực tiếp đăng ký hồ sơ, nộp báo giá, xác nhận PO, cập nhật lịch giao hàng (ASN) và theo dõi tình trạng thanh toán.',
        },
        {
          heading: 'Quản trị Hợp đồng Nguyên tắc & Đánh giá NCC',
          detail:
            'Theo dõi tiến độ thực hiện hợp đồng, cảnh báo hết hạn và chấm điểm định kỳ năng lực giao hàng – chất lượng nhà cung cấp.',
        },
      ],
      outcomes: [
        'Tiết kiệm chi phí mua sắm nhờ minh bạch hóa cạnh tranh báo giá',
        'Rút ngắn chu kỳ xử lý đơn mua hàng từ đề xuất đến ký hợp đồng',
        'Kiểm soát chặt chẽ tuân thủ quy trình mua sắm và phòng ngừa rủi ro',
        'Chuẩn hóa kết nối số hóa với hàng trăm đến hàng nghìn nhà cung cấp',
      ],
      integrationNote:
        'Tích hợp liền mạch với phân hệ Purchasing, Inventory và Accounts Payable của Oracle ERP cũng như hệ thống kiểm soát ngân sách.',
    },
    'Loan Management': {
      code: 'SSG-LOAN',
      platformTag: 'Corporate Treasury · Credit Line · ERP Accounting',
      overview:
        'Hệ thống quản lý tập trung hạn mức tín dụng, hợp đồng vay ngắn/dài hạn, bảo lãnh ngân hàng, L/C và trái phiếu giúp doanh nghiệp kiểm soát chặt nghĩa vụ nợ, tự động dự chi lãi và tối ưu chi phí vốn.',
      capabilities: [
        {
          heading: 'Quản trị Hạn mức Tín dụng & Tài sản Đảm bảo',
          detail:
            'Theo dõi tức thời tổng hạn mức, số dư đã giải ngân, hạn mức khả dụng và giá trị tài sản thế chấp theo từng ngân hàng và đơn vị.',
        },
        {
          heading: 'Quản lý Khế ước Nhận nợ, L/C & Bảo lãnh',
          detail:
            'Lưu trữ đầy đủ điều khoản khế ước, kỳ hạn, ân hạn, biên độ lãi suất thả nổi và theo dõi toàn bộ thư tín dụng, bảo lãnh thực hiện hợp đồng.',
        },
        {
          heading: 'Tự động Tính Lãi, Dự chi & Đánh giá Tỷ giá',
          detail:
            'Tự động lập lịch trả gốc/lãi, tính lãi dự chi cuối kỳ, đánh giá chênh lệch tỷ giá khoản vay ngoại tệ và đẩy bút toán thẳng vào ERP.',
        },
        {
          heading: 'Cảnh báo Đáo hạn & Kiểm soát Cam kết Tín dụng',
          detail:
            'Nhắc lịch thanh toán gốc – lãi, lịch gia hạn bảo lãnh và giám sát các chỉ tiêu tài chính cam kết với tổ chức tín dụng.',
        },
      ],
      outcomes: [
        'Kiểm soát minh bạch toàn bộ dư nợ vay, bảo lãnh và chi phí vốn tập đoàn',
        'Tránh hoàn toàn rủi ro trễ hạn trả nợ gốc/lãi hoặc hết hạn bảo lãnh',
        'Tự động hóa phép tính lãi phức tạp và hạch toán kế toán chính xác',
        'Cung cấp dữ liệu kịp thời để đàm phán tái cấu trúc nợ và lãi suất tối ưu',
      ],
      integrationNote:
        'Tích hợp hai chiều với Oracle Financials General Ledger/AP và đồng bộ dữ liệu lịch trả nợ sang SSG Cash Flow Management.',
    },
  },

  en: {
    'Digital Office & Expense Control': {
      code: 'SSG-DO',
      platformTag: 'Oracle APEX · Web & Mobile · e-Signature · Core ERP',
      overview:
        'SSG packaged Digital Office & Expense Control suite digitizing internal approval workflows, travel advances, expense claims, and real-time budgetary controls directly connected to Core ERP.',
      capabilities: [
        {
          heading: 'Digital Signing & Dynamic Approval Matrices',
          detail:
            'Configure multi-tier approval routing by entity, threshold, and project with legally compliant digital signatures on web and mobile.',
        },
        {
          heading: 'Travel Advances & Expense Reimbursements',
          detail:
            'Submit online requests with receipt attachments while enforcing automated policy allowances by employee grade and region.',
        },
        {
          heading: 'Upfront Cost Center Budget Validation',
          detail:
            'Perform automatic real-time budget availability checks and encumbrances at submission to prevent unplanned overspend.',
        },
        {
          heading: 'Two-Way ERP Accounting & e-Invoice Sync',
          detail:
            'Post approved expense dossiers directly into ERP Accounts Payable and synchronize payment status back to requesters.',
        },
      ],
      outcomes: [
        '60–70% reduction in internal document approval and reimbursement cycles',
        'Elimination of paper trails, lost receipts, and duplicate AP data entry',
        'Proactive budget discipline across all branches and departments',
        'Rapid deployment template easily extensible to new corporate workflows',
      ],
      integrationNote:
        'Pre-built integration with Oracle E-Business Suite, Oracle Fusion Cloud ERP, NetSuite, and compliant local e-signature / e-invoice providers.',
    },
    'Central Master Data Hub': {
      code: 'SSG-MDM',
      platformTag: 'Enterprise MDM · Data Governance · ESB / API',
      overview:
        'Centralized governance hub for shared corporate master data—Customers, Vendors, Items/SKUs, Organization Trees, and Chart of Accounts—enforcing one clean enterprise standard across subsidiaries.',
      capabilities: [
        {
          heading: 'Governed Creation & Deduplication Workflows',
          detail:
            'Standardize master data requests with automated tax-ID/attribute duplicate detection and multi-department stewardship sign-off.',
        },
        {
          heading: 'Uniform Coding Rules & Attribute Hierarchies',
          detail:
            'Enforce structured auto-numbering, mandatory business attributes, and full revision history across every master domain.',
        },
        {
          heading: 'Automated Multi-System Syndication',
          detail:
            'Distribute approved master records automatically via API/ESB to Oracle ERP, WMS, POS, CRM, EPM, and BI warehouses.',
        },
        {
          heading: 'Continuous Data Quality Profiling',
          detail:
            'Monitor data health scores and flag incomplete, duplicated, or inactive records for timely cleansing and archiving.',
        },
      ],
      outcomes: [
        'Complete elimination of duplicate item, vendor, and customer codes',
        'Trusted data foundation for group financial consolidation, BI, and AI',
        'Faster onboarding of new SKUs and trading partners across systems',
        'Fewer cross-system transaction errors and manual reconciliations',
      ],
      integrationNote:
        'Operates standalone or as the central governance layer synchronizing natively with Oracle ERP, SAP, CRM, POS, and Data Warehouses.',
    },
    'Payment Hub': {
      code: 'SSG-PAY',
      platformTag: 'Host-to-Host Banking · ISO 20022 · ERP Treasury',
      overview:
        'Enterprise Host-to-Host banking gateway transmitting approved ERP payment batches directly to multiple partner banks while automating intraday statements and bank reconciliation.',
      capabilities: [
        {
          heading: 'Unified Multi-Bank Connectivity',
          detail:
            'Connect directly to major domestic and international commercial banks through one standardized hub instead of disparate portals.',
        },
        {
          heading: 'Automated Payment Dispatch & Governance',
          detail:
            'Send vendor payments, payroll, and tax remittances straight from ERP with end-to-end encryption and multi-level authorization.',
        },
        {
          heading: 'Automated Statements & Bank Reconciliation',
          detail:
            'Ingest real-time execution statuses and bank statements for automated ERP subledger and General Ledger matching.',
        },
        {
          heading: 'Payment Security & Fraud Prevention',
          detail:
            'Validate beneficiary accounts against master vendor records, eliminate manual file tampering, and preserve complete audit logs.',
        },
      ],
      outcomes: [
        'Elimination of manual payment file uploads across multiple bank portals',
        'Drastically reduced transfer errors and payment fraud exposure',
        'Daily bank statement reconciliation compressed to minutes',
        'Live visibility into confirmed corporate cash positions',
      ],
      integrationNote:
        'Production-proven Host-to-Host connectors with major Vietnamese banks, integrating seamlessly with Oracle AP, Cash Management, and Treasury.',
    },
    'Point-of-Sales (POS)': {
      code: 'SSG-POS',
      platformTag: 'Retail Cloud · Offline-First POS · ERP Integration',
      overview:
        'High-throughput Point-of-Sales platform purpose-built for retail chains and distributors, keeping store pricing, promotions, loyalty, inventory, and e-invoicing synchronized with Core ERP.',
      capabilities: [
        {
          heading: 'High-Speed, Offline-Resilient Checkout',
          detail:
            'Streamlined cashier workflow supporting QR, cards, e-wallets, and loyalty points with uninterrupted offline selling capability.',
        },
        {
          heading: 'Centralized Pricing, Promos & Loyalty',
          detail:
            'Push store/regional price lists centrally and execute real-time bundle promotions, vouchers, and member point accrual/redemption.',
        },
        {
          heading: 'Cash-Register e-Invoice Compliance',
          detail:
            'Issue tax-compliant electronic invoices directly at checkout and deliver digital receipts seamlessly to shoppers.',
        },
        {
          heading: 'Direct ERP Inventory & Revenue Posting',
          detail:
            'Automatically post shift totals, tender reconciliations, stock deductions, and COGS straight into central ERP ledgers.',
        },
      ],
      outcomes: [
        'Stable high-volume transaction handling across hundreds of outlets',
        'Zero revenue or stock reconciliation gaps between stores and HQ',
        'Faster shift closing and daily retail cash-up procedures',
        'Rapid store deployment template supporting aggressive chain expansion',
      ],
      integrationNote:
        'Architected as a native retail extension for Oracle ERP/SCM or synchronized via governed REST APIs with existing enterprise cores.',
    },
    'Cash Flow Management': {
      code: 'SSG-CFM',
      platformTag: 'Treasury Analytics · Liquidity Forecasting · ERP',
      overview:
        'Centralized cash visibility and liquidity forecasting platform empowering corporate treasury teams to monitor daily group cash positions, forecast multi-horizon flows, and optimize working capital.',
      capabilities: [
        {
          heading: 'Consolidated Group Cash Position',
          detail:
            'Aggregate live cash balances across all subsidiaries, bank accounts, and currencies in one authoritative treasury cockpit.',
        },
        {
          heading: 'Multi-Horizon Cash Flow Forecasting',
          detail:
            'Compile projected inflows and outflows automatically from AR/AP schedules, contracts, debt service, payroll, and CAPEX plans.',
        },
        {
          heading: 'Forecast-vs-Actual Variance Analysis',
          detail:
            'Compare actual cash movements against weekly and monthly projections to continuously sharpen treasury forecasting accuracy.',
        },
        {
          heading: 'Liquidity Alerts & Cash Scenarios',
          detail:
            'Detect local cash shortfalls or idle surpluses early to guide internal funding transfers, term placements, or credit drawdowns.',
        },
      ],
      outcomes: [
        'Accurate daily visibility into corporate liquidity across every entity',
        'Proactive mitigation of short-term cash flow mismatches',
        'Higher yield on idle cash and lower unnecessary borrowing expenses',
        'Elimination of manual multi-entity spreadsheet cash consolidation',
      ],
      integrationNote:
        'Integrates tightly with SSG Payment Hub, SSG Loan Management, and Oracle ERP / EPM financial modules.',
    },
    'Procurement Suite': {
      code: 'SSG-PRC',
      platformTag: 'e-Sourcing · Supplier Portal · Budget Control',
      overview:
        'Comprehensive source-to-pay suite standardizing budget-checked purchase requisitions, competitive online bidding (e-RFQ), contract governance, and digital supplier collaboration.',
      capabilities: [
        {
          heading: 'Requisition Control & Demand Consolidation',
          detail:
            'Capture department PRs with automated budget checks and aggregate recurring demand across entities for stronger negotiating leverage.',
        },
        {
          heading: 'Competitive e-RFQ & Bid Comparison',
          detail:
            'Run secure online sourcing events with automated side-by-side matrices comparing unit prices, payment terms, history, and technical scores.',
        },
        {
          heading: 'Self-Service Supplier Portal',
          detail:
            'Allow vendors to register profiles, submit quotes, confirm POs, send Advance Shipment Notices (ASN), and view payment status.',
        },
        {
          heading: 'Contract Governance & Vendor Scorecards',
          detail:
            'Track blanket contract utilization, expiry alerts, and periodic supplier performance scores on quality and delivery.',
        },
      ],
      outcomes: [
        'Tangible procurement cost savings via transparent competitive bidding',
        'Shorter requisition-to-contract cycle times across business units',
        'Stronger purchasing compliance and audit-ready sourcing documentation',
        'Scalable digital collaboration with hundreds to thousands of vendors',
      ],
      integrationNote:
        'Seamlessly extends Oracle Purchasing, Inventory, and Accounts Payable alongside corporate budgetary control systems.',
    },
    'Loan Management': {
      code: 'SSG-LOAN',
      platformTag: 'Corporate Treasury · Credit Line · ERP Accounting',
      overview:
        'Centralized corporate credit and debt management platform covering credit lines, short/long-term loans, bank guarantees, L/Cs, and bonds with automated interest accruals and covenant alerts.',
      capabilities: [
        {
          heading: 'Credit Facility & Collateral Governance',
          detail:
            'Monitor total limits, utilized balances, available headroom, and pledged collateral live across banks and subsidiaries.',
        },
        {
          heading: 'Promissory Notes, L/Cs & Guarantees',
          detail:
            'Track every drawdown schedule, grace period, floating rate margin, letter of credit, and performance guarantee in one ledger.',
        },
        {
          heading: 'Automated Interest Accruals & FX Revaluation',
          detail:
            'Generate amortization schedules, compute period-end interest accruals and FX variances, and post journals directly to ERP GL.',
        },
        {
          heading: 'Maturity Alerts & Covenant Tracking',
          detail:
            'Trigger advance reminders for principal/interest due dates, guarantee renewals, and banking financial covenant ratios.',
        },
      ],
      outcomes: [
        'Transparent group-wide control over debt, guarantees, and cost of funds',
        'Zero missed repayment milestones or guarantee renewal deadlines',
        'Automated complex interest calculations and accurate ERP postings',
        'Actionable debt analytics to negotiate better rates and facility terms',
      ],
      integrationNote:
        'Bi-directional integration with Oracle Financials GL/AP and automated debt-service feeds into SSG Cash Flow Management.',
    },
  },
};
