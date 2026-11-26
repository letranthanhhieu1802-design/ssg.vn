import { Language } from './translations';

export interface SolutionModuleDetail {
  platformTag: string;
  overview: string;
  capabilities: {
    heading: string;
    detail: string;
  }[];
  outcomes: string[];
}

export const solutionModuleDetails: Record<
  Language,
  Record<string, SolutionModuleDetail>
> = {
  vi: {
    // 1. Enterprise Insight and Command Center
    KPI: {
      platformTag: 'Oracle Analytics · Enterprise Data Warehouse',
      overview:
        'Chuẩn hóa hệ thống chỉ số hiệu suất (BSC/KPI) xuyên suốt từ cấp Tập đoàn, Khối kinh doanh đến từng đơn vị thành viên trên một nguồn dữ liệu tin cậy duy nhất.',
      capabilities: [
        {
          heading: 'Chuẩn hóa Cây chỉ số (KPI Tree)',
          detail:
            'Thiết kế công thức tính đồng nhất giữa Tài chính, Vận hành, Chuỗi cung ứng và Nhân sự, loại bỏ sai lệch số liệu giữa các phòng ban.',
        },
        {
          heading: 'Cập nhật Tự động từ Core ERP',
          detail:
            'Kết nối trực tiếp dữ liệu từ Oracle ERP, EPM, MES và CRM để tự động tổng hợp thực hiện so với kế hoạch theo ngày/tuần/tháng.',
        },
        {
          heading: 'Cảnh báo Ngưỡng lệch (Threshold Alerts)',
          detail:
            'Tự động phát hiện các chỉ số vượt ngưỡng an toàn và gửi cảnh báo tức thời đến cấp quản lý phụ trách.',
        },
        {
          heading: 'Phân tích Đa chiều (Drill-Down)',
          detail:
            'Truy vết nguyên nhân biến động KPI từ bức tranh tổng thể tập đoàn xuống chi tiết từng nhà máy, khu vực hoặc nhóm sản phẩm.',
        },
      ],
      outcomes: [
        'Minh bạch hóa hiệu suất vận hành theo thời gian thực',
        'Giảm 70% thời gian tổng hợp báo cáo điều hành thủ công',
        'Gắn kết mục tiêu chiến lược với chỉ tiêu thực thi hàng ngày',
        'Tạo nền tảng đánh giá hiệu quả đơn vị khách quan, nhất quán',
      ],
    },
    WIA: {
      platformTag: 'Oracle EPM · Predictive Modeling',
      overview:
        'Mô phỏng đa kịch bản kinh doanh (Best / Base / Worst Case) giúp Ban điều hành đánh giá tác động của biến động thị trường, tỷ giá, giá nguyên liệu đến lợi nhuận và dòng tiền.',
      capabilities: [
        {
          heading: 'Mô hình hóa Tham số Động (Driver-Based)',
          detail:
            'Liên kết trực tiếp các biến số đầu vào như sản lượng, giá bán, chi phí nguyên vật liệu và lãi suất vào báo cáo P&L và dòng tiền.',
        },
        {
          heading: 'So sánh Đa kịch bản Song song',
          detail:
            'Đặt cạnh nhau nhiều phương án điều hành để cân nhắc đánh đổi giữa tăng trưởng doanh thu, biên lợi nhuận và nhu cầu vốn.',
        },
        {
          heading: 'Phân tích Độ nhạy (Sensitivity Analysis)',
          detail:
            'Xác định nhanh các yếu tố ảnh hưởng lớn nhất đến EBITDA và khả năng thanh khoản khi thị trường biến động đột ngột.',
        },
        {
          heading: 'Dự báo Cuốn chiếu (Rolling Forecast)',
          detail:
            'Liên tục cập nhật dự báo 12–18 tháng dựa trên số liệu thực tế phát sinh thay vì chỉ lập kế hoạch tĩnh mỗi năm một lần.',
        },
      ],
      outcomes: [
        'Chủ động ứng phó biến động thị trường và chi phí đầu vào',
        'Rút ngắn chu kỳ lập và điều chỉnh kế hoạch kinh doanh',
        'Nâng cao độ chính xác của dự báo doanh thu và dòng tiền',
        'Hỗ trợ quyết định đầu tư và phân bổ nguồn lực kịp thời',
      ],
    },
    RCM: {
      platformTag: 'GRC · Risk & Compliance Analytics',
      overview:
        'Giám sát liên tục rủi ro vận hành, rủi ro tài chính và mức độ tuân thủ quy định nội bộ cũng như chuẩn mực pháp lý trên toàn hệ thống.',
      capabilities: [
        {
          heading: 'Giám sát Kiểm soát Nội bộ Tự động',
          detail:
            'Phát hiện bất thường trong giao dịch mua sắm, phê duyệt thanh toán, phân tách nhiệm vụ (SoD) và biến động công nợ.',
        },
        {
          heading: 'Quản lý Danh mục Rủi ro Trọng yếu',
          detail:
            'Theo dõi bản đồ nhiệt rủi ro (Risk Heatmap), mức độ ảnh hưởng và tiến độ thực hiện các biện pháp giảm thiểu theo từng đơn vị.',
        },
        {
          heading: 'Nhật ký Kiểm toán Đầy đủ (Audit Trail)',
          detail:
            'Lưu vết lịch sử thay đổi dữ liệu và phê duyệt xuyên suốt, đáp ứng yêu cầu kiểm toán độc lập và cơ quan quản lý.',
        },
        {
          heading: 'Theo dõi Tuân thủ Pháp lý & ESG',
          detail:
            'Cập nhật tình trạng tuân thủ thuế, chuẩn báo cáo tài chính và các cam kết quản trị doanh nghiệp.',
        },
      ],
      outcomes: [
        'Phát hiện sớm sai phạm và rủi ro thất thoát tài chính',
        'Chuẩn hóa kiểm soát phân quyền và tuân thủ kiểm toán',
        'Giảm thiểu chi phí và thời gian phục vụ thanh kiểm tra',
        'Nâng cao uy tín quản trị trước cổ đông và đối tác tài chính',
      ],
    },
    VDC: {
      platformTag: 'Executive BI · Real-Time Command Center',
      overview:
        'Bảng điều khiển trực quan thời gian thực dành riêng cho Lãnh đạo cấp cao, hợp nhất toàn cảnh Tài chính, Kinh doanh, Sản xuất và Chuỗi cung ứng trên một màn hình thống nhất.',
      capabilities: [
        {
          heading: 'Trực quan hóa Toàn cảnh 360°',
          detail:
            'Thiết kế giao diện điều hành tinh gọn theo vai trò CEO, CFO, COO với các biểu đồ xu hướng và chỉ số trọng yếu dễ nắm bắt.',
        },
        {
          heading: 'Truy cập Đa thiết bị Mọi lúc',
          detail:
            'Tối ưu trải nghiệm xem báo cáo trên màn hình phòng họp lớn, máy tính bảng và thiết bị di động bảo mật cao.',
        },
        {
          heading: 'Tương tác Lọc & Khoan sâu Tức thì',
          detail:
            'Chuyển đổi nhanh góc nhìn theo công ty thành viên, chi nhánh, dòng sản phẩm hoặc giai đoạn tài chính chỉ với một thao tác.',
        },
        {
          heading: 'Tích hợp Tín hiệu Dữ liệu Trực tuyến',
          detail:
            'Kết nối đồng thời hệ thống ERP, bán hàng POS, nhà máy và dữ liệu thị trường để phản ánh đúng nhịp đập vận hành.',
        },
      ],
      outcomes: [
        'Ra quyết định điều hành dựa trên dữ liệu sống thay vì báo cáo trễ',
        'Đồng bộ góc nhìn số liệu trong các cuộc họp giao ban lãnh đạo',
        'Rút ngắn thời gian từ lúc phát sinh vấn đề đến hành động xử lý',
        'Xây dựng văn hóa quản trị minh bạch theo số liệu',
      ],
    },
    AIC: {
      platformTag: 'Enterprise Intranet · Embedded AI Assistant',
      overview:
        'Cổng thông tin nội bộ tích hợp Trợ lý AI doanh nghiệp cho phép nhân sự tra cứu quy định, truy vấn dữ liệu báo cáo và xử lý yêu cầu nội bộ bằng ngôn ngữ tự nhiên.',
      capabilities: [
        {
          heading: 'Tra cứu Tri thức & Quy trình Nội bộ (RAG)',
          detail:
            'Hỏi đáp tức thì về chính sách nhân sự, quy trình vận hành chuẩn (SOP), tài liệu kỹ thuật kèm trích dẫn nguồn chính xác.',
        },
        {
          heading: 'Truy vấn Báo cáo Bằng Ngôn ngữ Tự nhiên',
          detail:
            'Cho phép cấp quản lý đặt câu hỏi trực tiếp về doanh số, tồn kho hoặc công nợ và nhận bảng tổng hợp phân quyền chặt chẽ.',
        },
        {
          heading: 'Cổng Giao tiếp & Truyền thông Tập trung',
          detail:
            'Hợp nhất thông báo nội bộ, lịch làm việc, biểu mẫu hành chính và không gian cộng tác liên phòng ban.',
        },
        {
          heading: 'Bảo mật Dữ liệu & Phân quyền Theo Vai trò',
          detail:
            'Triển khai trên hạ tầng riêng của doanh nghiệp, đảm bảo AI chỉ truy cập và trả lời đúng phạm vi dữ liệu người dùng được cấp phép.',
        },
      ],
      outcomes: [
        'Giảm tải đáng kể các câu hỏi lặp lại cho khối Hành chính – Nhân sự – IT',
        'Tăng tốc độ tra cứu thông tin và ra quyết định hàng ngày',
        'Đảm bảo an toàn dữ liệu nội bộ theo chuẩn bảo mật doanh nghiệp',
        'Nâng cao trải nghiệm làm việc số cho toàn thể nhân viên',
      ],
    },

    // 2. Workflow Intelligence & Automation
    BPA: {
      platformTag: 'Oracle APEX · Power Platform · Mendix',
      overview:
        'Số hóa và tự động hóa toàn diện các quy trình phê duyệt, đề xuất và tác nghiệp liên phòng ban, loại bỏ chứng từ giấy và rút ngắn thời gian xử lý.',
      capabilities: [
        {
          heading: 'Thiết kế Luồng Phê duyệt Linh hoạt',
          detail:
            'Cấu hình ma trận phê duyệt theo hạn mức, đơn vị, dự án và tự động định tuyến xử lý song song hoặc tuần tự.',
        },
        {
          heading: 'Tích hợp Chữ ký số & Văn bản Điện tử',
          detail:
            'Hỗ trợ ký duyệt hợp pháp trên web và di động, lưu trữ hồ sơ tập trung sẵn sàng tra cứu tức thì.',
        },
        {
          heading: 'Theo dõi SLA & Điểm nghẽn Quy trình',
          detail:
            'Đo lường thời gian xử lý tại từng bước, tự động nhắc việc quá hạn và cảnh báo các nút thắt cần cải tiến.',
        },
        {
          heading: 'Đồng bộ Trực tiếp Dữ liệu vào ERP',
          detail:
            'Tự động đẩy chứng từ sau phê duyệt vào hệ thống kế toán, mua sắm hoặc nhân sự mà không cần nhập liệu lại.',
        },
      ],
      outcomes: [
        'Giảm 50–70% thời gian luân chuyển và phê duyệt hồ sơ',
        'Loại bỏ sai sót nhập liệu trùng lặp và thất lạc chứng từ giấy',
        'Minh bạch trách nhiệm xử lý ở từng cấp phê duyệt',
        'Dễ dàng mở rộng quy trình mới khi doanh nghiệp tăng quy mô',
      ],
    },
    AIA: {
      platformTag: 'Enterprise AI Agents · n8n · RPA',
      overview:
        'Triển khai các tác nhân AI chuyên biệt nhúng trực tiếp vào quy trình nghiệp vụ để tự động đọc hiểu chứng từ, đối soát dữ liệu và đề xuất hành động xử lý.',
      capabilities: [
        {
          heading: 'Trích xuất & Đối soát Chứng từ Tự động',
          detail:
            'Đọc hóa đơn, hợp đồng, phiếu giao hàng bằng AI/OCR và tự động đối chiếu 3 chiều (PO – GRN – Invoice).',
        },
        {
          heading: 'Tự động Phân loại & Xử lý Ngoại lệ',
          detail:
            'Nhận diện các giao dịch bất thường, tự động gắn nhãn nguyên nhân và đề xuất phương án xử lý cho nhân sự duyệt.',
        },
        {
          heading: 'Kết nối Hành động Liên hệ thống',
          detail:
            'AI Agent phối hợp qua API để cập nhật trạng thái đơn hàng, gửi thông báo khách hàng hoặc khởi tạo phiếu yêu cầu trong ERP.',
        },
        {
          heading: 'Kiểm soát Con người Trong Vòng lặp (Human-in-the-Loop)',
          detail:
            'Thiết lập cơ chế kiểm duyệt bắt buộc đối với các giao dịch trọng yếu, đảm bảo độ tin cậy và kiểm soát rủi ro.',
        },
      ],
      outcomes: [
        'Tự động hóa hàng nghìn tác vụ nghiệp vụ lặp lại mỗi tháng',
        'Giải phóng đội ngũ chuyên môn tập trung vào công việc giá trị cao',
        'Giảm tỷ lệ sai sót trong kiểm tra chứng từ và đối soát',
        'Vận hành liên tục 24/7 với chi phí mở rộng tối ưu',
      ],
    },
    ESB: {
      platformTag: 'Enterprise Service Bus · API Gateway · Data Hub',
      overview:
        'Xây dựng trục tích hợp trung tâm và kho trung chuyển dữ liệu giúp kết nối liền mạch giữa Oracle ERP với hệ thống ngân hàng, hóa đơn điện tử, POS, MES, CRM và đối tác.',
      capabilities: [
        {
          heading: 'Kiến trúc Tích hợp Tập trung (Hub-and-Spoke)',
          detail:
            'Thay thế các kết nối điểm-tới-điểm chắp vá bằng trục ESB/API thống nhất, dễ giám sát và bảo trì dài hạn.',
        },
        {
          heading: 'Chuyển đổi Định dạng & Đồng bộ Real-Time',
          detail:
            'Hỗ trợ REST/SOAP API, Webhook, Message Queue và xử lý đồng bộ theo sự kiện hoặc theo lô (Batch) ổn định.',
        },
        {
          heading: 'Giám sát Luồng Giao dịch & Tự phục hồi',
          detail:
            'Theo dõi tập trung trạng thái thông điệp, cảnh báo lỗi kết nối và cơ chế gửi lại tự động (Retry/Dead-Letter) không mất dữ liệu.',
        },
        {
          heading: 'Bảo mật API & Kiểm soát Lưu lượng',
          detail:
            'Mã hóa đường truyền, xác thực OAuth2/JWT và giới hạn băng thông nhằm bảo vệ an toàn hệ thống lõi ERP.',
        },
      ],
      outcomes: [
        'Dữ liệu xuyên suốt thời gian thực giữa toàn bộ ứng dụng doanh nghiệp',
        'Giảm mạnh chi phí và thời gian tích hợp thêm hệ thống mới',
        'Đảm bảo tính toàn vẹn dữ liệu, không thất lạc giao dịch',
        'Giảm tải trực tiếp lên hệ thống lõi ERP và cơ sở dữ liệu',
      ],
    },
    MDM: {
      platformTag: 'Central Master Data Hub · Data Governance',
      overview:
        'Quản trị tập trung dữ liệu danh mục dùng chung (Khách hàng, Nhà cung cấp, Vật tư/SKU, Hệ thống tài khoản) đảm bảo một chuẩn dữ liệu sạch duy nhất cho toàn tập đoàn.',
      capabilities: [
        {
          heading: 'Chuẩn hóa Quy tắc Mã hóa & Thuộc tính',
          detail:
            'Thiết lập cấu trúc danh mục thống nhất cho hàng hóa, đối tác và cấu trúc tổ chức trên toàn bộ công ty thành viên.',
        },
        {
          heading: 'Quy trình Khởi tạo & Phê duyệt Danh mục',
          detail:
            'Kiểm tra trùng lặp tự động trước khi cấp mã mới, đảm bảo mọi thay đổi danh mục đều qua kiểm soát chặt chẽ.',
        },
        {
          heading: 'Phân phối Đồng bộ Tự động (Syndication)',
          detail:
            'Tự động đẩy dữ liệu danh mục chuẩn từ Master Data Hub sang ERP, WMS, POS, CRM và hệ thống BI.',
        },
        {
          heading: 'Đo lường & Làm sạch Chất lượng Dữ liệu',
          detail:
            'Rà soát định kỳ các bản ghi thiếu thuộc tính, trùng lặp hoặc lỗi thời nhằm duy trì chất lượng dữ liệu ở mức cao nhất.',
        },
      ],
      outcomes: [
        'Loại bỏ tình trạng trùng mã khách hàng, vật tư giữa các đơn vị',
        'Tạo nền tảng bắt buộc cho hợp nhất báo cáo tài chính và BI/AI',
        'Rút ngắn thời gian đưa sản phẩm hoặc nhà cung cấp mới vào hệ thống',
        'Nâng cao độ tin cậy của toàn bộ hệ sinh thái dữ liệu doanh nghiệp',
      ],
    },
    IAM: {
      platformTag: 'SSO · Role-Based Access Control · Security',
      overview:
        'Quản lý tập trung định danh người dùng, đăng nhập một lần (SSO) và phân quyền truy cập theo vai trò xuyên suốt các ứng dụng ERP và hệ thống vệ tinh.',
      capabilities: [
        {
          heading: 'Đăng nhập Một lần (Single Sign-On)',
          detail:
            'Tích hợp Active Directory / Microsoft Entra ID giúp người dùng truy cập an toàn nhiều ứng dụng chỉ với một tài khoản thống nhất.',
        },
        {
          heading: 'Phân quyền Theo Vai trò & Hạn mức (RBAC)',
          detail:
            'Chuẩn hóa nhóm quyền gắn với chức danh công việc, kiểm soát nguyên tắc phân tách nhiệm vụ (Segregation of Duties).',
        },
        {
          heading: 'Tự động Cấp & Thu hồi Quyền Theo Vòng đời',
          detail:
            'Đồng bộ trực tiếp với hệ thống nhân sự để tự động cấp quyền khi tuyển mới và khóa tài khoản ngay khi nhân sự nghỉ việc.',
        },
        {
          heading: 'Xác thực Đa yếu tố & Nhật ký Truy cập',
          detail:
            'Tăng cường bảo vệ bằng MFA và lưu trữ đầy đủ lịch sử truy cập phục vụ kiểm soát an ninh thông tin.',
        },
      ],
      outcomes: [
        'Giảm thiểu rủi ro rò rỉ dữ liệu và truy cập trái phép',
        'Đáp ứng tiêu chuẩn kiểm toán CNTT và an toàn thông tin',
        'Cắt giảm công sức quản trị tài khoản thủ công cho đội ngũ IT',
        'Mang lại trải nghiệm đăng nhập liền mạch cho người dùng cuối',
      ],
    },
    PRO: {
      platformTag: 'Cross-System Orchestration · Event-Driven Workflow',
      overview:
        'Điều phối nhịp nhàng các chuỗi quy trình nghiệp vụ phức tạp chạy xuyên qua nhiều hệ thống (Order-to-Cash, Procure-to-Pay, Plan-to-Produce) từ đầu đến cuối.',
      capabilities: [
        {
          heading: 'Điều phối Chuỗi Nghiệp vụ End-to-End',
          detail:
            'Kết nối tuần tự các bước giữa CRM, ERP, WMS, TMS và Kế toán thành một dòng chảy vận hành khép kín không đứt gãy.',
        },
        {
          heading: 'Xử lý Ngoại lệ & Luồng Bù trừ (Compensation)',
          detail:
            'Tự động xử lý các tình huống hủy đơn, thiếu tồn kho hoặc thay đổi lịch giao hàng mà vẫn giữ dữ liệu nhất quán giữa các hệ thống.',
        },
        {
          heading: 'Bản đồ Theo dõi Tiến độ Thời gian Thực',
          detail:
            'Quan sát tức thì trạng thái từng đơn hàng hoặc hồ sơ đang ở bước nào và thuộc trách nhiệm bộ phận nào.',
        },
        {
          heading: 'Tối ưu Chu kỳ Vận hành (Process Mining)',
          detail:
            'Phân tích dữ liệu thời gian thực thi để xác định khâu chậm trễ và liên tục tinh gọn quy trình.',
        },
      ],
      outcomes: [
        'Xóa bỏ độ trễ bàn giao giữa các phòng ban và hệ thống rời rạc',
        'Tăng tốc độ hoàn tất đơn hàng và chu kỳ thu hồi công nợ',
        'Kiểm soát toàn diện các giao dịch liên hệ thống theo thời gian thực',
        'Sẵn sàng mở rộng quy mô vận hành mà không tăng tương ứng nhân sự',
      ],
    },

    // 3. Operation Excellence
    PSO: {
      platformTag: 'Oracle Supply Chain Planning · Kinaxis',
      overview:
        'Tối ưu hoạch định cung – cầu, cân đối năng lực sản xuất (MRP/CRP) và lập lịch sản xuất chi tiết nhằm nâng cao tỷ lệ đáp ứng đơn hàng với mức tồn kho hợp lý.',
      capabilities: [
        {
          heading: 'Hoạch định Nhu cầu Nguyên vật liệu (MRP)',
          detail:
            'Tự động tính toán nhu cầu mua sắm và lệnh sản xuất dựa trên định mức BOM, tồn kho thực tế và thời gian giao hàng.',
        },
        {
          heading: 'Cân đối Năng lực Máy móc & Nhân công',
          detail:
            'Phát hiện sớm các công đoạn quá tải để điều chỉnh ca kíp, phân bổ dây chuyền hoặc thuê ngoài kịp thời.',
        },
        {
          heading: 'Lập lịch Sản xuất Tinh gọn (Finite Scheduling)',
          detail:
            'Sắp xếp thứ tự sản xuất tối ưu nhằm giảm thời gian chuyển đổi khuôn/mã hàng và đảm bảo cam kết ngày giao.',
        },
        {
          heading: 'Mô phỏng Kế hoạch Khi Có Đơn hàng Gấp',
          detail:
            'Đánh giá tức thì tác động của đơn hàng phát sinh đến toàn bộ lịch nhà máy trước khi xác nhận với khách hàng.',
        },
      ],
      outcomes: [
        'Tăng tỷ lệ giao hàng đúng hẹn (OTIF) rõ rệt',
        'Giảm tồn kho bán thành phẩm và nguyên vật liệu ứ đọng',
        'Tối ưu công suất vận hành dây chuyền máy móc',
        'Rút ngắn thời gian lập kế hoạch sản xuất từ nhiều ngày xuống vài giờ',
      ],
    },
    MES: {
      platformTag: 'Oracle Manufacturing · Siemens MES · QC',
      overview:
        'Điều hành sản xuất trực tiếp tại xưởng theo thời gian thực, kiểm soát tiêu hao định mức, truy xuất nguồn gốc theo lô/serial và quản trị chất lượng toàn diện (IQC/IPQC/OQC).',
      capabilities: [
        {
          heading: 'Ghi nhận Tiến độ & Sản lượng Tại Xưởng',
          detail:
            'Cập nhật trực tiếp tình trạng lệnh sản xuất, sản lượng đạt/lỗi và thời gian dừng máy theo từng công đoạn.',
        },
        {
          heading: 'Kiểm soát Định mức & Phế phẩm (Scrap/Yield)',
          detail:
            'Đối chiếu tức thì tiêu hao nguyên vật liệu thực tế so với định mức chuẩn, cảnh báo sớm hao hụt bất thường.',
        },
        {
          heading: 'Quản trị Chất lượng IQC – IPQC – OQC',
          detail:
            'Thiết lập tiêu chuẩn kiểm tra chất lượng đầu vào, trong quá trình sản xuất và trước xuất xưởng, tự động cách ly lô không đạt.',
        },
        {
          heading: 'Truy xuất Nguồn gốc (Genealogy & Traceability)',
          detail:
            'Truy vết hai chiều từ thành phẩm về lô nguyên liệu đầu vào, ca sản xuất và thiết bị gia công.',
        },
      ],
      outcomes: [
        'Kiểm soát chặt chẽ giá thành thực tế và tỷ lệ hao hụt sản xuất',
        'Nâng cao chất lượng thành phẩm, giảm tỷ lệ hàng lỗi và khiếu nại',
        'Đáp ứng yêu cầu truy xuất nguồn gốc khắt khe của thị trường xuất khẩu',
        'Kết nối liền mạch dữ liệu nhà máy trực tiếp về hệ thống ERP',
      ],
    },
    WMS: {
      platformTag: 'Oracle WMS · Barcode / RFID Mobile',
      overview:
        'Tối ưu hóa toàn diện không gian kho, kiểm soát tồn kho chính xác theo vị trí – lô – hạn sử dụng (FEFO/FIFO) và tự động hóa tác nghiệp nhập/xuất bằng thiết bị quét mã vạch.',
      capabilities: [
        {
          heading: 'Quản lý Kho Theo Vị trí Bin/Rack & Lô/HSD',
          detail:
            'Theo dõi chính xác từng pallet, thùng hàng theo vị trí lưu kho, số lô sản xuất và hạn sử dụng theo quy tắc FIFO/FEFO.',
        },
        {
          heading: 'Tác nghiệp Di động Bằng Barcode / RFID',
          detail:
            'Hướng dẫn nhân viên kho cất hàng (Put-away), lấy hàng (Picking), đóng gói và kiểm kê tức thời trên máy quét cầm tay.',
        },
        {
          heading: 'Kiểm kê Tuần hoàn (Cycle Counting)',
          detail:
            'Duy trì độ chính xác tồn kho liên tục mà không cần dừng hoạt động xuất nhập để tổng kiểm kê.',
        },
        {
          heading: 'Tối ưu Định mức Tồn kho An toàn (Min/Max)',
          detail:
            'Phân tích vòng quay hàng tồn, cảnh báo hàng chậm luân chuyển và đề xuất bổ sung tồn kho kịp thời.',
        },
      ],
      outcomes: [
        'Nâng độ chính xác tồn kho lên trên 99%',
        'Tăng tốc độ soạn hàng, xuất nhập kho và giảm nhầm lẫn giao hàng',
        'Giảm thiểu hao hụt, hàng quá hạn và chi phí lưu kho',
        'Đồng bộ tồn kho tức thời phục vụ bán hàng và sản xuất',
      ],
    },
    LOG: {
      platformTag: 'Transportation & Delivery Management',
      overview:
        'Quản trị kế hoạch vận chuyển, điều phối đội xe/nhà vận tải, tối ưu tuyến đường và theo dõi hiệu suất giao nhận đến tận điểm giao hàng (Proof of Delivery).',
      capabilities: [
        {
          heading: 'Lập Kế hoạch Ghép chuyến & Tối ưu Tải trọng',
          detail:
            'Tự động gom đơn theo tuyến, khu vực và tải trọng xe nhằm tối đa hóa hiệu suất sử dụng phương tiện.',
        },
        {
          heading: 'Theo dõi Trạng thái Giao nhận & ePOD',
          detail:
            'Cập nhật thời gian thực lộ trình giao hàng, xác nhận giao nhận điện tử bằng ảnh chụp/chữ ký ngay tại điểm nhận.',
        },
        {
          heading: 'Quản lý Cước phí & Đối soát Nhà vận tải',
          detail:
            'Tự động tính toán cước vận chuyển theo biểu giá hợp đồng và đối soát bảng kê thanh toán với đơn vị 3PL.',
        },
        {
          heading: 'Đánh giá Chỉ số Hiệu suất Vận tải',
          detail:
            'Theo dõi tỷ lệ giao đúng giờ, chi phí logistics trên từng đơn vị sản phẩm và hiệu suất từng nhà vận chuyển.',
        },
      ],
      outcomes: [
        'Tối ưu chi phí vận tải và tỷ lệ lấp đầy phương tiện',
        'Nâng cao trải nghiệm giao nhận và tính minh bạch với khách hàng',
        'Tự động hóa đối soát cước phí vận chuyển chính xác',
        'Kiểm soát kịp thời các sự cố trễ chuyến hoặc trả hàng',
      ],
    },
    EAM: {
      platformTag: 'Oracle Enterprise Asset Management (EAM)',
      overview:
        'Quản lý trọn vòng đời tài sản, máy móc thiết bị sản xuất và hạ tầng kỹ thuật; chuẩn hóa lịch bảo trì phòng ngừa nhằm tối đa hóa thời gian sẵn sàng vận hành.',
      capabilities: [
        {
          heading: 'Hồ sơ Tài sản & Cây Cấu trúc Thiết bị',
          detail:
            'Quản lý đầy đủ lý lịch thiết bị, thông số kỹ thuật, vị trí lắp đặt, lịch sử sửa chữa và khấu hao đồng bộ với Kế toán.',
        },
        {
          heading: 'Lập Kế hoạch Bảo trì Phòng ngừa (PM)',
          detail:
            'Tự động phát sinh lệnh bảo trì định kỳ theo lịch thời gian hoặc chỉ số giờ chạy máy/sản lượng.',
        },
        {
          heading: 'Quản trị Lệnh công việc & Phụ tùng (MRO)',
          detail:
            'Điều phối nhân sự kỹ thuật, xuất kho vật tư phụ tùng thay thế và kiểm soát chi phí bảo trì theo từng thiết bị.',
        },
        {
          heading: 'Phân tích Độ tin cậy (MTBF / MTTR / OEE)',
          detail:
            'Đánh giá tần suất hỏng hóc, thời gian khắc phục và hiệu quả sử dụng thiết bị để tối ưu chiến lược đầu tư thay thế.',
        },
      ],
      outcomes: [
        'Giảm thiểu thời gian dừng máy đột xuất ngoài kế hoạch',
        'Kéo dài tuổi thọ thiết bị và kiểm soát chặt chi phí bảo trì',
        'Tối ưu tồn kho phụ tùng thay thế MRO',
        'Nâng cao an toàn vận hành và hiệu suất dây chuyền sản xuất',
      ],
    },
    PRC: {
      platformTag: 'SSG Procurement Suite · Oracle Sourcing',
      overview:
        'Chuẩn hóa toàn diện quy trình mua sắm từ yêu cầu mua hàng, chào giá cạnh tranh, đấu thầu điện tử đến quản trị hợp đồng và cổng cộng tác nhà cung cấp.',
      capabilities: [
        {
          heading: 'Quản lý Yêu cầu Mua sắm & Kiểm soát Ngân sách',
          detail:
            'Kiểm tra tự động hạn mức ngân sách ngay từ bước đề xuất mua hàng (PR), đảm bảo chi tiêu đúng kế hoạch.',
        },
        {
          heading: 'Đấu thầu & So sánh Báo giá Minh bạch (e-RFQ)',
          detail:
            'Gửi yêu cầu báo giá trực tuyến đến nhiều nhà cung cấp, tự động lập bảng so sánh giá, điều khoản và lịch sử mua.',
        },
        {
          heading: 'Cổng Cộng tác Nhà cung cấp (Supplier Portal)',
          detail:
            'Nhà cung cấp tự cập nhật hồ sơ năng lực, nộp báo giá, xác nhận PO, thông báo giao hàng và theo dõi thanh toán.',
        },
        {
          heading: 'Đánh giá Năng lực & Xếp hạng Nhà cung cấp',
          detail:
            'Chấm điểm định kỳ theo chất lượng hàng hóa, tiến độ giao hàng và mức độ tuân thủ cam kết hợp đồng.',
        },
      ],
      outcomes: [
        'Tiết kiệm chi phí mua sắm nhờ cạnh tranh minh bạch và gom nhu cầu',
        'Rút ngắn chu kỳ xử lý đơn mua hàng từ đề xuất đến giao nhận',
        'Kiểm soát chặt rủi ro tuân thủ và hạn mức ngân sách mua sắm',
        'Tăng hiệu quả phối hợp số hóa với mạng lưới nhà cung cấp',
      ],
    },
    EDC: {
      platformTag: 'SSG Digital Office · eDocument Management',
      overview:
        'Xây dựng văn phòng số không giấy tờ, quản trị tập trung hồ sơ, hợp đồng, văn bản đi/đến và số hóa toàn bộ quy trình hành chính nội bộ gắn kết hệ thống ERP.',
      capabilities: [
        {
          heading: 'Quản trị Văn bản & Lưu trữ Hồ sơ Điện tử',
          detail:
            'Phân loại, đánh số, tìm kiếm toàn văn và kiểm soát phiên bản hợp đồng, công văn, tài liệu pháp lý tập trung.',
        },
        {
          heading: 'Tích hợp Trình ký Số & Phê duyệt Đa cấp',
          detail:
            'Hỗ trợ ký số USB Token / Cloud CA, phê duyệt linh hoạt trên thiết bị di động với dấu vết kiểm toán đầy đủ.',
        },
        {
          heading: 'Số hóa Quy trình Hành chính & Đề nghị Nội bộ',
          detail:
            'Chuẩn hóa các biểu mẫu công tác phí, tạm ứng, thanh toán, cấp phát tài sản và giao việc liên phòng ban.',
        },
        {
          heading: 'Liên kết Trực tiếp Chứng từ Với Giao dịch ERP',
          detail:
            'Đính kèm hồ sơ đã ký duyệt trực tiếp vào bút toán kế toán, hợp đồng mua sắm hoặc hồ sơ dự án.',
        },
      ],
      outcomes: [
        'Giảm mạnh chi phí in ấn, chuyển phát và lưu trữ hồ sơ giấy',
        'Tăng tốc độ phê duyệt công văn, hợp đồng và chứng từ nội bộ',
        'Tra cứu hồ sơ nhanh chóng, bảo mật phân quyền chặt chẽ',
        'Đồng bộ hoàn chỉnh giữa văn phòng số và nghiệp vụ ERP',
      ],
    },

    // 4. Financial Control & Performance
    ACC: {
      platformTag: 'Oracle Financials · VAS & IFRS Localization',
      overview:
        'Quản trị toàn diện kế toán tổng hợp, công nợ phải thu/phải trả, tài sản cố định và sổ sách đa chuẩn mực (VAS & IFRS) với độ chính xác và tính tuân thủ cao nhất.',
      capabilities: [
        {
          heading: 'Sổ cái Đa chuẩn mực (Multi-Ledger VAS / IFRS)',
          detail:
            'Vận hành song song sổ kế toán Việt Nam theo Thông tư 200 và sổ quản trị/IFRS đa tiền tệ trên cùng một giao dịch gốc.',
        },
        {
          heading: 'Tự động hóa Công nợ Phải thu – Phải trả (AR/AP)',
          detail:
            'Kiểm soát hạn mức tín dụng, tuổi nợ, tự động đối trừ công nợ và tích hợp phát hành/nhận hóa đơn điện tử.',
        },
        {
          heading: 'Quản lý Tài sản Cố định & Khấu hao Tự động',
          detail:
            'Theo dõi toàn bộ vòng đời tài sản từ hình thành XDCB, khấu hao đa phương pháp đến điều chuyển và thanh lý.',
        },
        {
          heading: 'Khóa sổ Nhanh & Báo cáo Thuế Chuẩn hóa',
          detail:
            'Chuẩn hóa quy trình đối soát cuối kỳ, tự động kết chuyển và xuất đầy đủ bộ báo cáo tài chính, tờ khai thuế.',
        },
      ],
      outcomes: [
        'Rút ngắn đáng kể thời gian khóa sổ kế toán hàng tháng và cuối năm',
        'Đảm bảo tuân thủ tuyệt đối chuẩn mực kế toán VAS và thuế Việt Nam',
        'Minh bạch số liệu tài chính theo thời gian thực ở cấp tập đoàn',
        'Giảm sai sót hạch toán thủ công nhờ định khoản tự động từ phân hệ gốc',
      ],
    },
    EXP: {
      platformTag: 'AP Automation · Oracle iExpense · e-Invoice',
      overview:
        'Tự động hóa quy trình tiếp nhận, kiểm tra hóa đơn nhà cung cấp và quản trị chi phí công tác, tạm ứng, hoàn ứng nội bộ gắn chặt với ngân sách được duyệt.',
      capabilities: [
        {
          heading: 'Tiếp nhận & Kiểm tra Hóa đơn Điện tử Tự động',
          detail:
            'Tự động đọc file XML/PDF hóa đơn đầu vào, kiểm tra tính hợp lệ chữ ký số và mã số thuế nhà cung cấp.',
        },
        {
          heading: 'Đối chiếu 3 Chiều (3-Way Matching)',
          detail:
            'Tự động so khớp Hóa đơn với Đơn đặt hàng (PO) và Phiếu nhập kho/Nghiệm thu trước khi chuyển thanh toán.',
        },
        {
          heading: 'Quản trị Chi phí Nội bộ & Công tác phí (iExpense)',
          detail:
            'Nhân viên lập đề nghị tạm ứng, hoàn ứng trực tuyến kèm chụp chứng từ; tự động kiểm tra định mức theo cấp bậc.',
        },
        {
          heading: 'Kiểm soát Chặn Vượt Ngân sách Chi phí',
          detail:
            'Đối chiếu tức thời từng khoản chi với ngân sách trung tâm chi phí (Cost Center) trước khi phê duyệt thanh toán.',
        },
      ],
      outcomes: [
        'Giảm 60% thời gian xử lý hóa đơn đầu vào và thanh toán nội bộ',
        'Ngăn chặn thanh toán trùng lặp, hóa đơn không hợp lệ hoặc chi vượt định mức',
        'Nâng cao trải nghiệm hoàn ứng minh bạch cho nhân viên',
        'Tối ưu lịch thanh toán nhà cung cấp và quản trị chi phí vận hành',
      ],
    },
    PBG: {
      platformTag: 'Oracle Hyperion EPM · Cloud Planning',
      overview:
        'Chuẩn hóa quy trình lập kế hoạch kinh doanh, phân bổ ngân sách từ trên xuống / từ dưới lên và kiểm soát thực thi ngân sách theo thời gian thực trên toàn tập đoàn.',
      capabilities: [
        {
          heading: 'Lập Kế hoạch Đa chiều & Cộng tác Trực tuyến',
          detail:
            'Thu thập kế hoạch doanh thu, OPEX, CAPEX và nhân sự từ các đơn vị thành viên trên biểu mẫu chuẩn hóa, loại bỏ file Excel rời rạc.',
        },
        {
          heading: 'Quản trị Đa phiên bản & Phê duyệt Ngân sách',
          detail:
            'Lưu trữ đầy đủ các vòng điều chỉnh ngân sách (Draft, Submitted, Approved, Revised) kèm nhật ký phê duyệt rõ ràng.',
        },
        {
          heading: 'Kiểm soát Ngân sách Tức thời (Budgetary Control)',
          detail:
            'Tích hợp trực tiếp với ERP để kiểm tra và giữ ngân sách ngay khi phát sinh đề xuất mua hàng hoặc chi phí.',
        },
        {
          heading: 'Phân tích Chênh lệch Kế hoạch – Thực hiện',
          detail:
            'Tự động so sánh Actual vs. Budget vs. Forecast theo phòng ban, dự án và khoản mục chi phí.',
        },
      ],
      outcomes: [
        'Rút ngắn chu kỳ lập ngân sách năm từ vài tháng xuống vài tuần',
        'Kiểm soát kỷ luật ngân sách chủ động trước khi phát sinh chi tiêu',
        'Nâng cao độ chính xác và tính thống nhất của kế hoạch tài chính',
        'Hỗ trợ Ban lãnh đạo tái phân bổ ngân sách linh hoạt theo thực tế',
      ],
    },
    FCS: {
      platformTag: 'Oracle Financial Consolidation & Close (FCCS)',
      overview:
        'Tự động hóa toàn diện quy trình hợp nhất báo cáo tài chính cho tập đoàn đa công ty thành viên, đa tiền tệ và sở hữu chéo phức tạp.',
      capabilities: [
        {
          heading: 'Tự động Loại trừ Giao dịch Nội bộ (Intercompany)',
          detail:
            'Đối chiếu và loại trừ tự động doanh thu, giá vốn, công nợ, cổ tức và lãi chưa thực hiện giữa các đơn vị trong tập đoàn.',
        },
        {
          heading: 'Xử lý Cấu trúc Sở hữu & Lợi ích Cổ đông Không kiểm soát',
          detail:
            'Tự động tính toán tỷ lệ sở hữu trực tiếp/gián tiếp, lợi thế thương mại (Goodwill) và NCI khi có thay đổi M&A.',
        },
        {
          heading: 'Chuyển đổi Đa tiền tệ & Chênh lệch Tỷ giá',
          detail:
            'Quy đổi báo cáo từ nhiều đồng tiền hạch toán về đồng tiền báo cáo tập đoàn theo đúng chuẩn mực kế toán.',
        },
        {
          heading: 'Quản trị Lịch Khóa sổ Hợp nhất Tập trung',
          detail:
            'Theo dõi tiến độ nộp gói báo cáo của từng công ty con, kiểm tra quy tắc cân đối và lưu dấu vết kiểm toán chi tiết.',
        },
      ],
      outcomes: [
        'Rút ngắn thời gian lập báo cáo tài chính hợp nhất từ hàng tuần xuống vài ngày',
        'Loại bỏ rủi ro sai sót công thức khi hợp nhất thủ công trên bảng tính',
        'Sẵn sàng số liệu minh bạch phục vụ kiểm toán Big4 và công bố thông tin',
        'Dễ dàng mở rộng khi tập đoàn thành lập mới hoặc mua bán sáp nhập công ty',
      ],
    },
    PCM: {
      platformTag: 'Oracle Cost Management · Profitability & Costing',
      overview:
        'Tính giá thành sản phẩm/dịch vụ chính xác theo nhiều phương pháp và phân tích biên lợi nhuận chi tiết đến từng SKU, kênh phân phối, khách hàng và khu vực.',
      capabilities: [
        {
          heading: 'Tính Giá thành Đa phương pháp (Standard / Actual / ABC)',
          detail:
            'Tập hợp chính xác chi phí nguyên vật liệu trực tiếp, nhân công và phân bổ chi phí sản xuất chung theo tiêu thức động.',
        },
        {
          heading: 'Phân bổ Chi phí Gián tiếp Minh bạch (Allocation)',
          detail:
            'Phân bổ chi phí quản lý, logistics, bán hàng và khuyến mãi xuống từng dòng sản phẩm, kênh bán và đơn vị kinh doanh.',
        },
        {
          heading: 'Phân tích Biên lợi nhuận Đa chiều',
          detail:
            'Nhận diện rõ nhóm sản phẩm, khách hàng hoặc khu vực mang lại lợi nhuận cao nhất và các điểm đang bị bào mòn biên lãi.',
        },
        {
          heading: 'Phân tích Biến động Giá thành (Variance Analysis)',
          detail:
            'Tách bạch chênh lệch do biến động giá mua nguyên liệu, hiệu suất sản xuất hay công suất máy móc.',
        },
      ],
      outcomes: [
        'Hiểu rõ giá vốn và lợi nhuận thực trên từng sản phẩm và khách hàng',
        'Xây dựng chính sách giá bán và chiết khấu thương mại dựa trên số liệu thực',
        'Phát hiện kịp thời các khoản chi phí ẩn làm giảm hiệu quả kinh doanh',
        'Tối ưu danh mục sản phẩm và cơ cấu kênh phân phối',
      ],
    },
    CFM: {
      platformTag: 'SSG Payment Hub · Cash & Liquidity Management',
      overview:
        'Quản trị tập trung dòng tiền, dự báo thanh khoản ngắn – trung hạn và kết nối thanh toán trực tiếp từ hệ thống ERP tới các ngân hàng (Host-to-Host).',
      capabilities: [
        {
          heading: 'Tổng hợp Vị thế Tiền mặt Tập trung (Cash Position)',
          detail:
            'Tự động cập nhật số dư và sao kê từ nhiều ngân hàng trên một màn hình duy nhất theo thời gian thực.',
        },
        {
          heading: 'Cổng Thanh toán Ngân hàng (SSG Payment Hub)',
          detail:
            'Đẩy lệnh chi đã phê duyệt từ ERP thẳng sang ngân hàng, tự động nhận kết quả thanh toán và hạch toán đối chiếu sổ phụ.',
        },
        {
          heading: 'Dự báo Dòng tiền Đa kỳ (Cash Flow Forecasting)',
          detail:
            'Tổng hợp dòng tiền thu – chi dự kiến từ công nợ AR/AP, hợp đồng, lịch trả nợ vay và kế hoạch đầu tư.',
        },
        {
          heading: 'Cảnh báo Thanh khoản & Tối ưu Điều chuyển Vốn',
          detail:
            'Phát hiện sớm thặng dư hoặc thiếu hụt tiền mặt tại từng đơn vị để chủ động gửi tiết kiệm hoặc cân đối vốn nội bộ.',
        },
      ],
      outcomes: [
        'Nắm bắt chính xác số dư và dòng tiền toàn tập đoàn mỗi ngày',
        'Giảm thiểu thao tác lập ủy nhiệm chi thủ công và sai sót chuyển khoản',
        'Tự động hóa đối chiếu sổ phụ ngân hàng nhanh chóng',
        'Tối ưu hiệu quả sử dụng vốn lưu động và giảm chi phí lãi vay',
      ],
    },
    LTM: {
      platformTag: 'SSG Loan Management · Treasury Control',
      overview:
        'Quản lý tập trung hạn mức tín dụng, hợp đồng vay, bảo lãnh ngân hàng, trái phiếu và các khoản đầu tư tài chính nhằm tối ưu chi phí vốn và tuân thủ cam kết tín dụng.',
      capabilities: [
        {
          heading: 'Quản trị Hạn mức Tín dụng & Tài sản Đảm bảo',
          detail:
            'Theo dõi tức thời hạn mức đã sử dụng, hạn mức còn lại theo từng ngân hàng, từng công ty thành viên và loại bảo lãnh (L/C, BG).',
        },
        {
          heading: 'Lịch Trả nợ Gốc, Dự chi Lãi & Tỷ giá Tự động',
          detail:
            'Tự động tính lãi vay theo lãi suất thả nổi/cố định, lập lịch nhắc đáo hạn và tự động sinh bút toán dự chi lãi vào ERP.',
        },
        {
          heading: 'Quản lý Đầu tư Ngắn hạn & Tiền gửi Có kỳ hạn',
          detail:
            'Theo dõi danh mục tiền gửi, kỳ hạn đáo hạn, lãi dự thu và hiệu suất sinh lời của nguồn tiền nhàn rỗi.',
        },
        {
          heading: 'Kiểm soát Cam kết Tín dụng (Loan Covenants)',
          detail:
            'Giám sát các chỉ số tài chính cam kết với tổ chức tín dụng và cảnh báo sớm nguy cơ vi phạm.',
        },
      ],
      outcomes: [
        'Kiểm soát tập trung toàn bộ dư nợ, bảo lãnh và chi phí vốn tập đoàn',
        'Không bỏ sót kỳ đáo hạn gốc, lãi vay hoặc gia hạn bảo lãnh',
        'Tự động hóa hạch toán dự chi lãi và đánh giá chênh lệch tỷ giá',
        'Nâng cao năng lực đàm phán hạn mức và lãi suất với ngân hàng',
      ],
    },
    IFS: {
      platformTag: 'IFRS · US GAAP · ESG Reporting Framework',
      overview:
        'Hỗ trợ doanh nghiệp chuyển đổi và vận hành bền vững hệ thống báo cáo theo chuẩn mực quốc tế IFRS, GAAP và khung báo cáo phát triển bền vững ESG.',
      capabilities: [
        {
          heading: 'Chuyển đổi & Hạch toán Song song VAS – IFRS',
          detail:
            'Cấu hình các bút toán điều chỉnh IFRS trọng yếu (IFRS 9, IFRS 15, IFRS 16, IAS 36…) trực tiếp trên sổ phụ ERP mà không gián đoạn sổ VAS.',
        },
        {
          heading: 'Quản trị Hợp đồng Thuê Tài sản (IFRS 16)',
          detail:
            'Tự động tính toán quyền sử dụng tài sản (ROU), nợ thuê tài chính và lịch phân bổ lãi/khấu hao theo từng hợp đồng thuê.',
        },
        {
          heading: 'Thu thập & Chuẩn hóa Dữ liệu ESG',
          detail:
            'Thiết lập bộ chỉ số phát thải, năng lượng, nhân sự và quản trị đồng bộ với dữ liệu vận hành nhà máy và chuỗi cung ứng.',
        },
        {
          heading: 'Thuyết minh & Truy vết Kiểm toán Quốc tế',
          detail:
            'Lưu vết rõ ràng sự khác biệt giữa số liệu VAS và IFRS, đáp ứng yêu cầu soát xét của kiểm toán quốc tế và nhà đầu tư.',
        },
      ],
      outcomes: [
        'Sẵn sàng lộ trình áp dụng IFRS theo quy định Bộ Tài chính và thông lệ toàn cầu',
        'Tăng sức hút huy động vốn quốc tế, niêm yết hoặc hợp tác M&A',
        'Tự động hóa các phép tính phức tạp của IFRS thay vì xử lý thủ công',
        'Minh bạch hóa báo cáo phát triển bền vững ESG theo tiêu chuẩn đối tác',
      ],
    },

    // 5. Growth & Market Response
    DFM: {
      platformTag: 'Oracle Demand Management · Statistical & AI Forecasting',
      overview:
        'Dự báo nhu cầu thị trường chính xác dựa trên dữ liệu lịch sử bán hàng, tính mùa vụ, chiến dịch khuyến mãi và tín hiệu từ hệ thống phân phối.',
      capabilities: [
        {
          heading: 'Dự báo Nhu cầu Bằng Mô hình Thống kê & AI',
          detail:
            'Phân tích tự động xu hướng tiêu thụ, chu kỳ mùa vụ và tác động sự kiện đến từng SKU theo từng vùng miền.',
        },
        {
          heading: 'Cộng tác Hoạch định Bán hàng & Vận hành (S&OP)',
          detail:
            'Kết nối đồng thuận dự báo giữa Kinh doanh, Marketing, Chuỗi cung ứng và Tài chính trên một kế hoạch thống nhất.',
        },
        {
          heading: 'Phân tích Độ chính xác Dự báo (Forecast Accuracy)',
          detail:
            'Đo lường sai số dự báo (MAPE/Bias) theo nhóm hàng và khu vực để liên tục hiệu chỉnh mô hình.',
        },
        {
          heading: 'Dự báo Nhu cầu Sản phẩm Mới (NPI)',
          detail:
            'Sử dụng hồ sơ tương đồng của các sản phẩm tiền nhiệm để ước lượng nhu cầu ban đầu cho sản phẩm mới ra mắt.',
        },
      ],
      outcomes: [
        'Nâng cao độ chính xác dự báo bán hàng trên toàn kênh phân phối',
        'Giảm đồng thời tình trạng đứt hàng (Stock-out) và tồn kho dư thừa',
        'Đồng bộ nhịp nhàng kế hoạch thương mại với năng lực sản xuất',
        'Phản ứng nhanh với thay đổi thị hiếu và biến động thị trường',
      ],
    },
    OMO: {
      platformTag: 'Oracle Order Management · Distributed Order Management',
      overview:
        'Hợp nhất tiếp nhận và điều phối đơn hàng đa kênh (B2B, đại lý, thương mại điện tử, bán lẻ) từ đặt hàng đến phân bổ nguồn cung tối ưu và thanh toán.',
      capabilities: [
        {
          heading: 'Tiếp nhận Đơn hàng Đa kênh Tập trung',
          detail:
            'Đồng bộ đơn hàng từ Cổng đại lý B2B, ứng dụng Sales, sàn TMĐT và cửa hàng POS về một hệ thống quản lý thống nhất.',
        },
        {
          heading: 'Điều phối Nguồn cung Thông minh (DOM)',
          detail:
            'Tự động phân bổ đơn hàng đến kho hoặc nhà máy tối ưu nhất dựa trên tồn kho khả dụng, khoảng cách và chi phí giao.',
        },
        {
          heading: 'Kiểm soát Hạn mức Tín dụng & Giá Tức thì',
          detail:
            'Tự động áp dụng bảng giá, chiết khấu hợp đồng và kiểm tra hạn mức công nợ ngay tại thời điểm tạo đơn.',
        },
        {
          heading: 'Theo dõi Vòng đời Đơn hàng & Đổi trả (RMA)',
          detail:
            'Minh bạch trạng thái đơn từ xác nhận, xuất kho, vận chuyển đến xử lý đổi trả và cấn trừ công nợ.',
        },
      ],
      outcomes: [
        'Tăng tốc độ xử lý đơn hàng đa kênh không cần nhập liệu lại',
        'Tối ưu chi phí giao vận nhờ phân bổ kho xuất hàng thông minh',
        'Kiểm soát chặt rủi ro công nợ và sai lệch chính sách giá',
        'Mang lại trải nghiệm đặt hàng nhất quán trên mọi điểm chạm',
      ],
    },
    TPM: {
      platformTag: 'Trade Promotion Management · Dynamic Pricing',
      overview:
        'Hoạch định, thực thi và đo lường hiệu quả ROI của các chương trình khuyến mãi thương mại, chiết khấu trả sau (Rebate) và chính sách giá linh hoạt.',
      capabilities: [
        {
          heading: 'Thiết kế Chính sách Giá & Khuyến mãi Đa tầng',
          detail:
            'Cấu hình linh hoạt chiết khấu theo sản lượng, combo hàng tặng hàng, bảng giá theo kênh MT/GT, khu vực và thời gian hiệu lực.',
        },
        {
          heading: 'Quản trị Ngân sách Khuyến mãi & Tích lũy (Accrual)',
          detail:
            'Tự động trích trước chi phí khuyến mãi theo doanh số bán ra và đối trừ chính xác khi thanh toán cho nhà phân phối.',
        },
        {
          heading: 'Kiểm soát Yêu cầu Thanh toán Khuyến mãi (Claims)',
          detail:
            'Đối chiếu chứng từ thực hiện trưng bày, sản lượng đạt ngưỡng nhằm ngăn chặn thất thoát hoặc chi trả trùng lặp.',
        },
        {
          heading: 'Đo lường Hiệu quả ROI Từng Chiến dịch',
          detail:
            'Đánh giá mức tăng trưởng doanh số thực tế và lợi nhuận ròng sau khuyến mãi của từng chương trình.',
        },
      ],
      outcomes: [
        'Tối ưu ngân sách trade marketing và ngăn ngừa thất thoát chiết khấu',
        'Triển khai chính sách giá và chương trình khuyến mãi nhanh ra thị trường',
        'Tự động hóa tính toán rebate và hạch toán trích trước chính xác',
        'Nâng cao ROI của các chiến dịch thúc đẩy bán hàng',
      ],
    },
    POS: {
      platformTag: 'SSG Point-of-Sales (POS) · Retail Applications',
      overview:
        'Hệ thống bán hàng tại điểm bán (POS) và ứng dụng vận hành chuỗi cửa hàng bán lẻ hiệu năng cao, đồng bộ trực tiếp tồn kho, giá bán, khuyến mãi và kế toán với Core ERP.',
      capabilities: [
        {
          heading: 'Bán hàng Tốc độ Cao & Vận hành Offline-Resilient',
          detail:
            'Giao diện thu ngân tối ưu thao tác nhanh, hỗ trợ đa phương thức thanh toán (QR, thẻ, ví điện tử, điểm thưởng) và vẫn bán hàng bình thường khi mất mạng.',
        },
        {
          heading: 'Đồng bộ Hóa đơn Điện tử & Kế toán Tự động',
          detail:
            'Phát hành hóa đơn điện tử tức thời từ máy tính tiền và tự động tổng hợp doanh thu, giá vốn, ca thu ngân về sổ cái ERP.',
        },
        {
          heading: 'Quản lý Tồn kho Cửa hàng & Điều chuyển Liên kho',
          detail:
            'Kiểm soát tồn kho tức thời tại từng điểm bán, hỗ trợ đặt hàng bổ sung tự động và luân chuyển hàng giữa các cửa hàng.',
        },
        {
          heading: 'Tích hợp Thẻ thành viên & Khuyến mãi Tức thì',
          detail:
            'Tự động nhận diện hạng thành viên, tích điểm, đổi voucher và áp dụng đúng chương trình khuyến mãi tại quầy.',
        },
      ],
      outcomes: [
        'Đáp ứng lưu lượng giao dịch lớn tại hàng trăm điểm bán ổn định',
        'Loại bỏ chênh lệch doanh thu và tồn kho giữa cửa hàng và trụ sở chính',
        'Rút ngắn thời gian đóng ca và đối soát dòng tiền bán lẻ hàng ngày',
        'Dễ dàng nhân rộng nhanh khi mở mới chi nhánh hoặc cửa hàng',
      ],
    },
    CDP: {
      platformTag: 'Customer Data Platform · Customer Scoring',
      overview:
        'Hợp nhất dữ liệu khách hàng đa kênh thành hồ sơ 360° duy nhất, phân khúc thông minh và chấm điểm giá trị/tín nhiệm khách hàng phục vụ chăm sóc và bán chéo hiệu quả.',
      capabilities: [
        {
          heading: 'Hồ sơ Khách hàng 360° Hợp nhất',
          detail:
            'Kết nối lịch sử mua hàng, tương tác chăm sóc, công nợ, phản hồi và hành vi đa kênh vào một định danh khách hàng thống nhất.',
        },
        {
          heading: 'Phân khúc & Chấm điểm Khách hàng (Scoring)',
          detail:
            'Đánh giá tự động giá trị vòng đời (CLV), mức độ trung thành, tiềm năng mua chéo và nguy cơ rời bỏ (Churn Risk).',
        },
        {
          heading: 'Cá nhân hóa Chiến dịch Tiếp thị & Chăm sóc',
          detail:
            'Kích hoạt thông điệp, ưu đãi và kịch bản chăm sóc đúng nhóm đối tượng mục tiêu trên nhiều kênh giao tiếp.',
        },
        {
          heading: 'Đánh giá Tín nhiệm Đại lý & Khách hàng B2B',
          detail:
            'Tổng hợp lịch sử thanh toán và doanh số để hỗ trợ điều chỉnh hạn mức tín dụng và chính sách ưu đãi kịp thời.',
        },
      ],
      outcomes: [
        'Hiểu sâu hành vi và giá trị thực của từng phân khúc khách hàng',
        'Tăng tỷ lệ giữ chân khách hàng và doanh thu bán chéo/bán thêm',
        'Nâng cao hiệu quả đầu tư tiếp thị nhờ nhắm chọn chính xác',
        'Giảm rủi ro nợ xấu nhờ chấm điểm tín nhiệm khách hàng khách quan',
      ],
    },
    CSP: {
      platformTag: 'Oracle CX Service · B2B/B2C Customer Portal',
      overview:
        'Cổng tự phục vụ trực tuyến dành cho khách hàng và đại lý giúp tra cứu đơn hàng, hóa đơn, công nợ, bảo hành và gửi yêu cầu hỗ trợ minh bạch theo cam kết SLA.',
      capabilities: [
        {
          heading: 'Cổng Tự phục vụ Tra cứu Đơn hàng & Công nợ',
          detail:
            'Khách hàng chủ động theo dõi tiến độ giao hàng, tải hóa đơn điện tử, đối chiếu công nợ và lịch sử mua hàng 24/7.',
        },
        {
          heading: 'Quản lý Yêu cầu Hỗ trợ & Khiếu nại (Ticketing)',
          detail:
            'Tiếp nhận tập trung yêu cầu từ cổng web, email, tổng đài; tự động phân công chuyên viên và theo dõi SLA xử lý.',
        },
        {
          heading: 'Quản trị Bảo hành & Dịch vụ Hậu mãi',
          detail:
            'Tra cứu thời hạn bảo hành theo số serial, lập phiếu tiếp nhận sửa chữa và đồng bộ vật tư thay thế với hệ thống kho.',
        },
        {
          heading: 'Khảo sát Mức độ Hài lòng & Kho Tri thức',
          detail:
            'Cung cấp thư viện hướng dẫn tự xử lý và thu thập đánh giá CSAT/NPS ngay sau khi hoàn tất hỗ trợ.',
        },
      ],
      outcomes: [
        'Nâng cao sự hài lòng và tính minh bạch trong phục vụ khách hàng',
        'Giảm đáng kể cuộc gọi hỏi trạng thái đơn hàng và hóa đơn thủ công',
        'Kiểm soát chặt chất lượng và thời gian phản hồi dịch vụ hậu mãi',
        'Chuẩn hóa dữ liệu phản hồi khách hàng để cải tiến sản phẩm',
      ],
    },
    PLM: {
      platformTag: 'ATP / CTP Engine · Product Lifecycle Management',
      overview:
        'Quản trị trọn vẹn vòng đời sản phẩm từ ý tưởng, thiết kế công thức/BOM đến thương mại hóa, kết hợp năng lực cam kết giao hàng chính xác theo tồn kho và năng lực sản xuất (ATP/CTP).',
      capabilities: [
        {
          heading: 'Cam kết Giao hàng Tức thì (ATP / CTP)',
          detail:
            'Kiểm tra đồng thời tồn kho khả dụng (Available-to-Promise) và năng lực sản xuất trống (Capable-to-Promise) để chốt ngày giao chính xác.',
        },
        {
          heading: 'Quản lý Hồ sơ Thiết kế, Công thức & BOM',
          detail:
            'Kiểm soát chặt chẽ cấu trúc thành phần, thông số kỹ thuật, bao bì và lịch sử phiên bản sản phẩm trên toàn hệ thống.',
        },
        {
          heading: 'Quản trị Quy trình Thay đổi Kỹ thuật (ECO)',
          detail:
            'Đánh giá tác động tồn kho và chi phí khi thay đổi nguyên liệu hoặc thiết kế, đồng bộ ngày hiệu lực sang sản xuất và mua sắm.',
        },
        {
          heading: 'Kiểm soát Lộ trình Ra mắt Sản phẩm Mới (NPI)',
          detail:
            'Theo dõi tiến độ phối hợp giữa R&D, Kiểm nghiệm chất lượng, Cung ứng và Marketing từ mẫu thử đến sản xuất đại trà.',
        },
      ],
      outcomes: [
        'Rút ngắn thời gian đưa sản phẩm mới ra thị trường (Time-to-Market)',
        'Cam kết ngày giao hàng đáng tin cậy ngay tại thời điểm nhận đơn',
        'Giảm sai sót phiên bản công thức/BOM giữa R&D và nhà máy',
        'Kiểm soát hiệu quả chi phí phát triển và vòng đời từng dòng sản phẩm',
      ],
    },

    // 6. IT Operation
    MNT: {
      platformTag: 'Application Management Services (AMS) · SLA',
      overview:
        'Dịch vụ bảo trì, giám sát và hỗ trợ vận hành định kỳ cho hệ thống Oracle ERP và ứng dụng doanh nghiệp với cam kết SLA rõ ràng, đảm bảo hệ thống hoạt động liên tục và ổn định.',
      capabilities: [
        {
          heading: 'Hỗ trợ Nghiệp vụ & Kỹ thuật Đa tầng (L1/L2/L3)',
          detail:
            'Đội ngũ chuyên gia chức năng và kỹ thuật tiếp nhận, chẩn đoán và khắc phục sự cố nhanh theo mức độ ưu tiên SLA.',
        },
        {
          heading: 'Bảo trì Phòng ngừa & Kiểm tra Sức khỏe Định kỳ',
          detail:
            'Chủ động rà soát nhật ký lỗi, dung lượng lưu trữ, tiến trình chạy ngầm và hiệu năng hệ thống trước khi phát sinh gián đoạn.',
        },
        {
          heading: 'Quản trị Bản vá, Nâng cấp Nhỏ & Sao lưu',
          detail:
            'Thực hiện cập nhật bản vá bảo mật, kiểm thử định kỳ kịch bản sao lưu/khôi phục thảm họa (Backup & DR).',
        },
        {
          heading: 'Báo cáo Vận hành & Đề xuất Cải tiến Định kỳ',
          detail:
            'Tổng hợp thống kê sự cố, phân tích nguyên nhân gốc rễ (RCA) và khuyến nghị tối ưu hóa quy trình sử dụng.',
        },
      ],
      outcomes: [
        'Duy trì tính sẵn sàng cao và ổn định cho hệ thống lõi doanh nghiệp',
        'Kiểm soát chi phí vận hành CNTT minh bạch theo gói cam kết',
        'Hỗ trợ kịp thời các kỳ cao điểm như khóa sổ tháng/năm tài chính',
        'Giảm áp lực tuyển dụng và duy trì đội ngũ chuyên gia nội bộ chuyên sâu',
      ],
    },
    OUT: {
      platformTag: 'Dedicated IT Staffing · Functional & Technical Experts',
      overview:
        'Cung cấp linh hoạt đội ngũ chuyên gia tư vấn ERP, kiến trúc sư giải pháp, DBA và kỹ sư phát triển giàu kinh nghiệm tham gia trực tiếp cùng đội ngũ CNTT của khách hàng.',
      capabilities: [
        {
          heading: 'Bổ sung Chuyên gia Theo Vai trò Chuyên sâu',
          detail:
            'Cung ứng nhanh tư vấn viên Oracle ERP/EPM, Oracle DBA, kỹ sư APEX/Mendix/.NET/React và chuyên viên QA/BA.',
        },
        {
          heading: 'Linh hoạt Mô hình Onsite hoặc Hybrid',
          detail:
            'Đáp ứng nhu cầu nhân sự ngắn hạn cho giai đoạn cao điểm dự án hoặc dài hạn vận hành cùng bộ phận IT nội bộ.',
        },
        {
          heading: 'Quy trình Tuyển chọn & Đánh giá Năng lực Chặt chẽ',
          detail:
            'Ứng viên được thẩm định chuyên môn kỹ lưỡng bởi các kiến trúc sư cấp cao của SSG và có hỗ trợ chuyên môn phía sau.',
        },
        {
          heading: 'Bảo mật Thông tin & Cam kết Liên tục Nhân sự',
          detail:
            'Ký kết NDA nghiêm ngặt, bàn giao tài liệu chuẩn hóa và luôn có phương án nhân sự dự phòng đảm bảo không gián đoạn công việc.',
        },
      ],
      outcomes: [
        'Rút ngắn thời gian tiếp cận nhân sự công nghệ chất lượng cao',
        'Linh hoạt điều chỉnh quy mô đội ngũ theo từng giai đoạn dự án',
        'Tối ưu chi phí tuyển dụng, đào tạo và quản trị nhân sự CNTT',
        'Tận dụng kinh nghiệm thực chiến từ hệ sinh thái chuyên gia SSG',
      ],
    },
    ODC: {
      platformTag: 'Offshore Development Center · Agile Engineering',
      overview:
        'Thiết lập và vận hành trung tâm phát triển phần mềm chuyên biệt (ODC) cho doanh nghiệp và đối tác quốc tế với quy trình Agile minh bạch, kiểm soát chất lượng chặt chẽ.',
      capabilities: [
        {
          heading: 'Đội ngũ Phát triển Chuyên trách Theo Sản phẩm',
          detail:
            'Tổ chức đầy đủ Tech Lead, Full-stack Developer, Mobile, UI/UX và QA chuyên sâu gắn bó dài hạn với lộ trình sản phẩm.',
        },
        {
          heading: 'Quy trình Agile/Scrum & CI/CD Chuẩn Quốc tế',
          detail:
            'Quản trị tiến độ minh bạch theo từng Sprint, tích hợp kiểm thử tự động, Review Code và triển khai liên tục an toàn.',
        },
        {
          heading: 'Làm chủ Đa nền tảng Công nghệ Hiện đại',
          detail:
            'Phát triển trên hệ sinh thái .NET Core, Node.js, React, Oracle APEX, Mendix, Power Platform và Cloud Native.',
        },
        {
          heading: 'Bảo vệ Quyền Sở hữu Trí tuệ & An ninh Mạng',
          detail:
            'Môi trường làm việc tách biệt bảo mật, tuân thủ đầy đủ tiêu chuẩn IP và bàn giao trọn vẹn mã nguồn, tài liệu kỹ thuật.',
        },
      ],
      outcomes: [
        'Tăng tốc độ phát triển sản phẩm số và mở rộng năng lực kỹ thuật nhanh chóng',
        'Tối ưu đáng kể tổng chi phí đầu tư R&D phần mềm',
        'Duy trì chất lượng mã nguồn ổn định và tài liệu hóa bài bản',
        'Dễ dàng mở rộng quy mô nhóm phát triển theo tăng trưởng kinh doanh',
      ],
    },
    DXA: {
      platformTag: 'Digital Maturity Assessment · Enterprise Architecture',
      overview:
        'Đánh giá toàn diện mức độ trưởng thành số, hiện trạng quy trình – dữ liệu – ứng dụng và hoạch định lộ trình chuyển đổi số, hiện đại hóa ERP khả thi theo từng giai đoạn.',
      capabilities: [
        {
          heading: 'Đánh giá Hiện trạng Quy trình & Hệ thống (As-Is)',
          detail:
            'Khảo sát đa phòng ban, đo lường mức độ trưởng thành số và nhận diện các điểm nghẽn cốt lõi về vận hành và dữ liệu.',
        },
        {
          heading: 'Thiết kế Kiến trúc Công nghệ Mục tiêu (To-Be)',
          detail:
            'Hoạch định bức tranh tổng thể ứng dụng (ERP, EPM, BI, Integration, AI) phù hợp chiến lược 3–5 năm của doanh nghiệp.',
        },
        {
          heading: 'Xây dựng Lộ trình Đầu tư & Phân kỳ Triển khai',
          detail:
            'Sắp xếp thứ tự ưu tiên các sáng kiến theo mức độ tác động kinh doanh, dự toán ngân sách và tính toán hiệu quả ROI.',
        },
        {
          heading: 'Chuẩn bị Sẵn sàng Tổ chức & Hồ sơ Mời thầu (RFP)',
          detail:
            'Hỗ trợ xây dựng bộ yêu cầu kỹ thuật/nghiệp vụ chi tiết, tiêu chí đánh giá giải pháp và kế hoạch quản trị thay đổi.',
        },
      ],
      outcomes: [
        'Tránh đầu tư công nghệ dàn trải, chắp vá hoặc lệch định hướng chiến lược',
        'Tạo sự đồng thuận cao trong Ban lãnh đạo trước khi triển khai dự án lớn',
        'Kiểm soát rủi ro phạm vi, tiến độ và ngân sách ngay từ bước hoạch định',
        'Sở hữu bản thiết kế kiến trúc tổng thể rõ ràng cho 3–5 năm tới',
      ],
    },
    FTS: {
      platformTag: 'Oracle Database Tuning · Performance Engineering',
      overview:
        'Chẩn đoán chuyên sâu nguyên nhân chậm nghẽn và tinh chỉnh toàn diện cơ sở dữ liệu Oracle, câu truy vấn SQL, báo cáo và hạ tầng ứng dụng để hệ thống vận hành mượt mà ở tải cao.',
      capabilities: [
        {
          heading: 'Phân tích Hiệu năng Chuyên sâu (AWR / ASH)',
          detail:
            'Khảo sát toàn diện điểm nghẽn CPU, I/O, bộ nhớ, khóa giao dịch (Lock/Latch) và các tiến trình chạy nền tiêu tốn tài nguyên.',
        },
        {
          heading: 'Tối ưu Câu truy vấn SQL & Báo cáo Nặng',
          detail:
            'Tái cấu trúc truy vấn, thiết kế chỉ mục (Index), phân vùng bảng (Partitioning) rút ngắn thời gian chạy báo cáo cuối kỳ.',
        },
        {
          heading: 'Tinh chỉnh Hạ tầng, RAC & Lưu trữ Dữ liệu',
          detail:
            'Cân chỉnh tham số cơ sở dữ liệu, kiến trúc Oracle RAC/Data Guard và chiến lược lưu trữ dữ liệu lịch sử (Archiving).',
        },
        {
          heading: 'Kiểm thử Chịu tải & Thiết lập Ngưỡng Giám sát',
          detail:
            'Đánh giá sức chịu tải trước mùa cao điểm kinh doanh và thiết lập cảnh báo sớm suy giảm hiệu năng.',
        },
      ],
      outcomes: [
        'Cải thiện rõ rệt tốc độ phản hồi giao dịch và thời gian chạy báo cáo',
        'Xử lý triệt để tình trạng treo chậm vào kỳ chốt sổ hoặc giờ cao điểm',
        'Kéo dài vòng đời khai thác hạ tầng phần cứng hiện hữu',
        'Đảm bảo nền tảng cơ sở dữ liệu sẵn sàng cho tăng trưởng dữ liệu lớn',
      ],
    },
  },

  en: {
    // 1. Enterprise Insight and Command Center
    KPI: {
      platformTag: 'Oracle Analytics · Enterprise Data Warehouse',
      overview:
        'Standardize corporate-wide BSC/KPI frameworks across group headquarters, business units, and subsidiaries on a single trusted source of truth.',
      capabilities: [
        {
          heading: 'Unified KPI Tree Governance',
          detail:
            'Establish consistent metric definitions across Finance, Operations, Supply Chain, and HR to eliminate conflicting reports.',
        },
        {
          heading: 'Automated Core ERP Data Feeds',
          detail:
            'Connect directly to Oracle ERP, EPM, MES, and CRM to track actuals against targets daily, weekly, and monthly.',
        },
        {
          heading: 'Proactive Threshold Alerts',
          detail:
            'Detect metric deviations automatically and trigger instant notifications to responsible business owners.',
        },
        {
          heading: 'Multi-Dimensional Drill-Down',
          detail:
            'Trace KPI variances from consolidated group summaries down to individual plants, regions, or product lines.',
        },
      ],
      outcomes: [
        'Real-time visibility into enterprise-wide operational performance',
        'Up to 70% reduction in manual executive reporting preparation',
        'Clear alignment between corporate strategy and daily execution',
        'Objective, consistent unit performance evaluation',
      ],
    },
    WIA: {
      platformTag: 'Oracle EPM · Predictive Modeling',
      overview:
        'Simulate multiple business scenarios (Best / Base / Worst Case) so executives can evaluate the P&L and cash impact of market, FX, and input cost volatility.',
      capabilities: [
        {
          heading: 'Driver-Based Dynamic Modeling',
          detail:
            'Link operational drivers—volumes, pricing, raw material costs, and interest rates—directly into P&L and cash flow models.',
        },
        {
          heading: 'Side-by-Side Scenario Comparison',
          detail:
            'Compare strategic options simultaneously to balance revenue growth, margin resilience, and capital requirements.',
        },
        {
          heading: 'Sensitivity & Stress Testing',
          detail:
            'Pinpoint the key variables with the largest impact on EBITDA and liquidity under sudden market shifts.',
        },
        {
          heading: 'Rolling Forecast Cadence',
          detail:
            'Continuously refresh 12–18 month forward projections using actual performance rather than static annual plans.',
        },
      ],
      outcomes: [
        'Proactive resilience against market and cost fluctuations',
        'Faster strategic planning and re-forecasting cycles',
        'Higher accuracy across revenue and cash projections',
        'Data-backed capital allocation and investment decisions',
      ],
    },
    RCM: {
      platformTag: 'GRC · Risk & Compliance Analytics',
      overview:
        'Continuously monitor operational risk, financial anomalies, internal control compliance, and regulatory obligations across enterprise systems.',
      capabilities: [
        {
          heading: 'Automated Internal Control Monitoring',
          detail:
            'Detect anomalies in procurement, payment approvals, Segregation of Duties (SoD), and receivable exposures.',
        },
        {
          heading: 'Enterprise Risk Register & Heatmaps',
          detail:
            'Track key risk indicators, severity heatmaps, and mitigation progress across all business units.',
        },
        {
          heading: 'End-to-End Audit Trail',
          detail:
            'Maintain tamper-evident approval and change logs ready for independent external audits and regulators.',
        },
        {
          heading: 'Regulatory & ESG Compliance Tracking',
          detail:
            'Monitor ongoing adherence to tax laws, statutory reporting standards, and corporate governance mandates.',
        },
      ],
      outcomes: [
        'Early detection of policy breaches and financial leakage',
        'Standardized access governance and audit readiness',
        'Lower audit preparation overhead and compliance cost',
        'Stronger governance credibility with boards and investors',
      ],
    },
    VDC: {
      platformTag: 'Executive BI · Real-Time Command Center',
      overview:
        'Real-time executive visual command center unifying Finance, Commercial, Manufacturing, and Supply Chain performance on a single intuitive glass pane.',
      capabilities: [
        {
          heading: '360° Role-Based Executive Views',
          detail:
            'Tailored command surfaces for CEO, CFO, and COO roles featuring crisp trendlines and actionable KPIs.',
        },
        {
          heading: 'Secure Multi-Device Access',
          detail:
            'Optimized experience across boardroom displays, tablets, and mobile devices with enterprise-grade security.',
        },
        {
          heading: 'Instant Interactive Filtering',
          detail:
            'Slice performance instantaneously by subsidiary, region, product portfolio, or fiscal period.',
        },
        {
          heading: 'Live Cross-System Telemetry',
          detail:
            'Aggregate live signals from ERP, retail POS, shop-floor systems, and market feeds into one coherent picture.',
        },
      ],
      outcomes: [
        'Executive decisions powered by live data instead of lagging decks',
        'Single agreed set of numbers during leadership reviews',
        'Faster response time from exception detection to resolution',
        'Transparent, data-driven management culture',
      ],
    },
    AIC: {
      platformTag: 'Enterprise Intranet · Embedded AI Assistant',
      overview:
        'Unified corporate intranet embedded with a secure enterprise AI assistant for natural-language policy lookup, report querying, and internal service automation.',
      capabilities: [
        {
          heading: 'Enterprise Knowledge Q&A (RAG)',
          detail:
            'Instant answers on HR policies, SOPs, and technical manuals with accurate source citations.',
        },
        {
          heading: 'Natural-Language Data Querying',
          detail:
            'Enable managers to ask questions on sales, inventory, or receivables and receive permission-scoped summaries.',
        },
        {
          heading: 'Centralized Internal Portal',
          detail:
            'Consolidate announcements, forms, calendars, and cross-departmental workspaces into one digital hub.',
        },
        {
          heading: 'Role-Scoped Data Privacy & Security',
          detail:
            'Deployed within enterprise security boundaries ensuring AI responses strictly respect user access permissions.',
        },
      ],
      outcomes: [
        'Significant reduction in repetitive HR, Admin, and IT inquiries',
        'Faster everyday information discovery and decision support',
        'Full enterprise data privacy and access compliance',
        'Modern digital workplace experience across the organization',
      ],
    },

    // 2. Workflow Intelligence & Automation
    BPA: {
      platformTag: 'Oracle APEX · Power Platform · Mendix',
      overview:
        'Digitize and automate approval workflows and cross-departmental requests end-to-end, eliminating paper bottlenecks and accelerating cycle times.',
      capabilities: [
        {
          heading: 'Flexible Approval Matrix Routing',
          detail:
            'Configure dynamic thresholds by entity, cost center, and project with parallel or sequential approval paths.',
        },
        {
          heading: 'Digital Signatures & e-Documents',
          detail:
            'Support compliant electronic signing across web and mobile with centralized document archiving.',
        },
        {
          heading: 'SLA Tracking & Bottleneck Analytics',
          detail:
            'Measure processing duration at every stage, trigger overdue reminders, and highlight process friction.',
        },
        {
          heading: 'Direct Core ERP Posting',
          detail:
            'Automatically sync approved requests into accounting, procurement, or HR modules with zero re-keying.',
        },
      ],
      outcomes: [
        '50–70% faster internal approval and turnaround times',
        'Elimination of duplicate data entry and misplaced paperwork',
        'Clear accountability across every approval tier',
        'Rapid rollout of new workflows as the business scales',
      ],
    },
    AIA: {
      platformTag: 'Enterprise AI Agents · n8n · RPA',
      overview:
        'Deploy specialized AI agents embedded directly into business processes to interpret documents, reconcile transactions, and trigger automated actions.',
      capabilities: [
        {
          heading: 'Intelligent Document Extraction & Matching',
          detail:
            'Parse invoices, contracts, and delivery notes via AI/OCR and automate 3-way PO–GRN–Invoice verification.',
        },
        {
          heading: 'Exception Classification & Triage',
          detail:
            'Identify transaction discrepancies automatically, tag root causes, and propose resolutions for review.',
        },
        {
          heading: 'Cross-System API Action Execution',
          detail:
            'Coordinate updates across ERP, CRM, and notification channels securely via governed APIs.',
        },
        {
          heading: 'Human-in-the-Loop Controls',
          detail:
            'Enforce mandatory human approval checkpoints for high-value or sensitive financial actions.',
        },
      ],
      outcomes: [
        'Thousands of repetitive operational tasks automated monthly',
        'Specialists freed to focus on strategic, high-value work',
        'Higher accuracy across document checks and reconciliations',
        '24/7 operational throughput at predictable scaling costs',
      ],
    },
    ESB: {
      platformTag: 'Enterprise Service Bus · API Gateway · Data Hub',
      overview:
        'Establish a centralized integration backbone and data hub connecting Oracle ERP seamlessly with banking, e-invoicing, POS, MES, CRM, and external partners.',
      capabilities: [
        {
          heading: 'Hub-and-Spoke Integration Architecture',
          detail:
            'Replace brittle point-to-point scripts with a governed ESB/API layer built for long-term maintainability.',
        },
        {
          heading: 'Real-Time & Batch Orchestration',
          detail:
            'Support REST/SOAP APIs, webhooks, message queues, and scheduled high-volume batch synchronization.',
        },
        {
          heading: 'End-to-End Monitoring & Auto-Recovery',
          detail:
            'Centralized message telemetry, error alerting, and automated retry/dead-letter queues preventing data loss.',
        },
        {
          heading: 'API Security & Traffic Governance',
          detail:
            'Encrypted payloads, OAuth2/JWT authentication, and rate limiting protecting core ERP stability.',
        },
      ],
      outcomes: [
        'Real-time data continuity across the entire application landscape',
        'Significantly lower time and cost to onboard new applications',
        'Guaranteed message integrity with zero dropped transactions',
        'Reduced direct integration load on core ERP databases',
      ],
    },
    MDM: {
      platformTag: 'Central Master Data Hub · Data Governance',
      overview:
        'Centrally govern core master data domains—Customers, Suppliers, Items/SKUs, and Chart of Accounts—to enforce a single clean standard enterprise-wide.',
      capabilities: [
        {
          heading: 'Standardized Coding & Attribute Rules',
          detail:
            'Enforce uniform taxonomies and naming conventions across all subsidiaries and business units.',
        },
        {
          heading: 'Governed Creation & Deduplication',
          detail:
            'Run automated duplicate checks and multi-step stewardship approvals before issuing new master records.',
        },
        {
          heading: 'Automated Multi-System Syndication',
          detail:
            'Distribute approved master data automatically to ERP, WMS, POS, CRM, and enterprise analytics.',
        },
        {
          heading: 'Continuous Data Quality Profiling',
          detail:
            'Audit completeness, consistency, and stale records proactively to sustain high data hygiene.',
        },
      ],
      outcomes: [
        'Elimination of duplicate vendor, customer, and SKU codes',
        'Reliable foundation for group consolidation, BI, and AI',
        'Faster onboarding of new products and trading partners',
        'Elevated trust in enterprise-wide operational data',
      ],
    },
    IAM: {
      platformTag: 'SSO · Role-Based Access Control · Security',
      overview:
        'Centralize user identity management, Single Sign-On (SSO), and role-based access governance across core ERP and satellite enterprise applications.',
      capabilities: [
        {
          heading: 'Enterprise Single Sign-On (SSO)',
          detail:
            'Integrate with Active Directory / Microsoft Entra ID for seamless, unified login across all corporate apps.',
        },
        {
          heading: 'Role-Based Access & SoD Controls',
          detail:
            'Map application privileges to job roles while enforcing strict Segregation of Duties compliance.',
        },
        {
          heading: 'Automated Joiner-Mover-Leaver Lifecycle',
          detail:
            'Sync with HR systems to provision access automatically on onboarding and revoke immediately upon offboarding.',
        },
        {
          heading: 'Multi-Factor Auth & Access Auditing',
          detail:
            'Protect sensitive systems with MFA and complete login/privilege audit logs for security reviews.',
        },
      ],
      outcomes: [
        'Reduced exposure to unauthorized access and data breaches',
        'Full compliance with IT general controls and security audits',
        'Lower manual account administration workload for IT teams',
        'Frictionless authentication experience for end users',
      ],
    },
    PRO: {
      platformTag: 'Cross-System Orchestration · Event-Driven Workflow',
      overview:
        'Orchestrate complex end-to-end business lifecycles (Order-to-Cash, Procure-to-Pay, Plan-to-Produce) seamlessly across heterogeneous enterprise systems.',
      capabilities: [
        {
          heading: 'End-to-End Lifecycle Coordination',
          detail:
            'Stitch sequential steps across CRM, ERP, WMS, TMS, and Finance into one unbroken digital flow.',
        },
        {
          heading: 'Automated Exception & Compensation Flows',
          detail:
            'Handle cancellations, stock shortages, or schedule shifts gracefully while keeping all systems synchronized.',
        },
        {
          heading: 'Real-Time Process Visibility Map',
          detail:
            'Track the exact live status and owner of every order, requisition, or operational case.',
        },
        {
          heading: 'Cycle-Time Optimization Insights',
          detail:
            'Analyze execution telemetry to pinpoint handoff delays and streamline cross-functional throughput.',
        },
      ],
      outcomes: [
        'Elimination of handoff delays between siloed departments',
        'Faster order fulfillment and cash conversion cycles',
        'Complete real-time control over cross-system transactions',
        'Scalable operations without proportional headcount growth',
      ],
    },

    // 3. Operation Excellence
    PSO: {
      platformTag: 'Oracle Supply Chain Planning · Kinaxis',
      overview:
        'Optimize demand-supply balancing, material requirements (MRP), and finite capacity scheduling to elevate on-time fulfillment with lean inventory.',
      capabilities: [
        {
          heading: 'Automated Material Requirements Planning (MRP)',
          detail:
            'Calculate purchasing and production orders accurately from BOM structures, on-hand stock, and vendor lead times.',
        },
        {
          heading: 'Capacity & Resource Balancing (CRP)',
          detail:
            'Spot bottleneck work centers early to adjust shifts, rebalance lines, or plan subcontracting proactively.',
        },
        {
          heading: 'Finite Production Scheduling',
          detail:
            'Sequence production runs to minimize changeover downtime while safeguarding customer delivery promises.',
        },
        {
          heading: 'Rush-Order Impact Simulation',
          detail:
            'Evaluate the ripple effect of urgent orders on plant schedules before committing to delivery dates.',
        },
      ],
      outcomes: [
        'Measurable improvement in On-Time In-Full (OTIF) delivery',
        'Reduced work-in-process and excess raw material stock',
        'Higher utilization of manufacturing lines and equipment',
        'Planning cycles compressed from days to hours',
      ],
    },
    MES: {
      platformTag: 'Oracle Manufacturing · Siemens MES · QC',
      overview:
        'Execute and monitor shop-floor production in real time, controlling material consumption, lot/serial genealogy, and end-to-end quality assurance (IQC/IPQC/OQC).',
      capabilities: [
        {
          heading: 'Real-Time Shop-Floor Production Tracking',
          detail:
            'Capture work order progress, good/reject quantities, and equipment downtime live at each production stage.',
        },
        {
          heading: 'BOM Variance & Yield Control',
          detail:
            'Compare actual material usage against standard BOMs instantaneously and flag abnormal scrap early.',
        },
        {
          heading: 'Integrated Quality Management (IQC/IPQC/OQC)',
          detail:
            'Enforce inspection gates from incoming materials to finished goods with automatic non-conforming lot quarantine.',
        },
        {
          heading: 'Full Forward & Backward Traceability',
          detail:
            'Trace finished batches seamlessly back to raw material lots, production shifts, and processing equipment.',
        },
      ],
      outcomes: [
        'Tight control over actual manufacturing cost and scrap rates',
        'Higher product consistency and fewer customer quality claims',
        'Audit-ready lot traceability for demanding export markets',
        'Direct real-time sync between plant operations and core ERP',
      ],
    },
    WMS: {
      platformTag: 'Oracle WMS · Barcode / RFID Mobile',
      overview:
        'Optimize warehouse space utilization, enforce bin/lot/expiry accuracy (FIFO/FEFO), and automate inbound/outbound operations via mobile barcode and RFID devices.',
      capabilities: [
        {
          heading: 'Bin, Lot & Expiry Management (FIFO/FEFO)',
          detail:
            'Track every pallet and carton precisely by rack location, batch number, and shelf-life rules.',
        },
        {
          heading: 'Mobile Barcode & RFID Execution',
          detail:
            'Guide warehouse staff through directed put-away, wave picking, packing, and dispatch on handheld terminals.',
        },
        {
          heading: 'Perpetual Cycle Counting',
          detail:
            'Sustain continuous inventory accuracy without halting operations for disruptive wall-to-wall physical counts.',
        },
        {
          heading: 'Safety Stock & Slow-Mover Optimization',
          detail:
            'Monitor inventory turns, flag aging items, and trigger timely replenishment rules.',
        },
      ],
      outcomes: [
        'Inventory accuracy elevated above 99%',
        'Faster order picking, dispatch throughput, and fewer shipping errors',
        'Reduced shrinkage, expiry write-offs, and carrying costs',
        'Live stock visibility powering sales and manufacturing',
      ],
    },
    LOG: {
      platformTag: 'Transportation & Delivery Management',
      overview:
        'Coordinate transport planning, fleet/carrier dispatch, route optimization, and live delivery execution through electronic Proof of Delivery (ePOD).',
      capabilities: [
        {
          heading: 'Load Consolidation & Route Planning',
          detail:
            'Group deliveries intelligently by territory, delivery window, and vehicle capacity to maximize load factor.',
        },
        {
          heading: 'Real-Time Tracking & Electronic POD',
          detail:
            'Monitor in-transit milestones live and capture digital sign-off photos/signatures at customer delivery.',
        },
        {
          heading: 'Freight Rating & Carrier Settlement',
          detail:
            'Calculate transport charges automatically against contracted rate cards and reconcile 3PL carrier invoices.',
        },
        {
          heading: 'Logistics Performance Analytics',
          detail:
            'Benchmark on-time delivery, freight cost per unit, and carrier reliability scorecards.',
        },
      ],
      outcomes: [
        'Lower freight spend and improved fleet utilization',
        'Higher delivery transparency and customer satisfaction',
        'Accurate, automated 3PL freight bill reconciliation',
        'Rapid visibility into transit delays or delivery returns',
      ],
    },
    EAM: {
      platformTag: 'Oracle Enterprise Asset Management (EAM)',
      overview:
        'Manage the complete lifecycle of plant machinery and technical infrastructure with preventive maintenance programs that maximize asset uptime and reliability.',
      capabilities: [
        {
          heading: 'Asset Registry & Equipment Hierarchy',
          detail:
            'Maintain technical specs, location hierarchy, service history, and depreciation synced with Fixed Assets.',
        },
        {
          heading: 'Preventive Maintenance Scheduling (PM)',
          detail:
            'Auto-generate maintenance work orders by calendar interval, operating hours, or meter readings.',
        },
        {
          heading: 'Work Order & MRO Spare Parts Control',
          detail:
            'Dispatch technicians, issue MRO spare parts, and capture full labor and material maintenance costs per asset.',
        },
        {
          heading: 'Reliability Analytics (MTBF / MTTR / OEE)',
          detail:
            'Analyze failure patterns, repair times, and asset efficiency to guide repair-versus-replace decisions.',
        },
      ],
      outcomes: [
        'Significant reduction in unplanned equipment downtime',
        'Extended asset lifespan and disciplined maintenance spend',
        'Optimized MRO spare parts inventory levels',
        'Improved plant safety and overall equipment effectiveness',
      ],
    },
    PRC: {
      platformTag: 'SSG Procurement Suite · Oracle Sourcing',
      overview:
        'Standardize the full source-to-pay lifecycle—from budget-checked requisitions and competitive e-bidding to contract management and supplier collaboration.',
      capabilities: [
        {
          heading: 'Budget-Checked Requisitions (PR)',
          detail:
            'Validate available budget automatically at requisition creation to enforce spending discipline upfront.',
        },
        {
          heading: 'Transparent e-RFQ & Bid Comparison',
          detail:
            'Run competitive online sourcing events with automated side-by-side comparison of pricing, terms, and history.',
        },
        {
          heading: 'Supplier Self-Service Portal',
          detail:
            'Enable vendors to submit quotes, acknowledge POs, issue advance shipment notices, and track payment status.',
        },
        {
          heading: 'Supplier Performance Scorecards',
          detail:
            'Evaluate vendors objectively on quality compliance, on-time delivery, and contract adherence.',
        },
      ],
      outcomes: [
        'Measurable procurement savings through competitive transparency',
        'Shorter requisition-to-order processing cycles',
        'Stronger compliance and upfront budget governance',
        'Streamlined digital collaboration across the supplier base',
      ],
    },
    EDC: {
      platformTag: 'SSG Digital Office · eDocument Management',
      overview:
        'Enable a paperless digital office with centralized contract/document governance, legally compliant e-signatures, and digitized administrative workflows linked to ERP.',
      capabilities: [
        {
          heading: 'Centralized Document & Contract Repository',
          detail:
            'Classify, index, full-text search, and version-control contracts, correspondence, and corporate records securely.',
        },
        {
          heading: 'Multi-Tier Digital Signing',
          detail:
            'Support USB Token / Cloud CA digital signatures and mobile approvals backed by full audit trails.',
        },
        {
          heading: 'Digitized Administrative Forms',
          detail:
            'Standardize travel requests, advances, payment vouchers, asset requests, and inter-department tasks.',
        },
        {
          heading: 'Native ERP Transaction Linking',
          detail:
            'Attach signed digital dossiers directly to accounting entries, procurement orders, or project files.',
        },
      ],
      outcomes: [
        'Substantial reduction in printing, courier, and archive costs',
        'Faster turnaround on contracts and internal correspondence',
        'Instant, permission-controlled document retrieval',
        'Seamless bridge between digital office and core ERP',
      ],
    },

    // 4. Financial Control & Performance
    ACC: {
      platformTag: 'Oracle Financials · VAS & IFRS Localization',
      overview:
        'Comprehensive General Ledger, AR/AP, Fixed Assets, and multi-GAAP accounting engine supporting parallel VAS and IFRS statutory compliance with real-time precision.',
      capabilities: [
        {
          heading: 'Parallel Multi-Ledger Accounting (VAS & IFRS)',
          detail:
            'Maintain Vietnam statutory books (Circular 200) alongside management/IFRS multi-currency ledgers from one source transaction.',
        },
        {
          heading: 'Automated Receivables & Payables (AR/AP)',
          detail:
            'Enforce credit limits, track aging, automate clearing, and integrate directly with e-invoice issuance and intake.',
        },
        {
          heading: 'Fixed Assets & Multi-Method Depreciation',
          detail:
            'Track the full asset lifecycle from CIP capitalization and automated depreciation to transfers and disposals.',
        },
        {
          heading: 'Accelerated Close & Tax Localization',
          detail:
            'Standardize period-end reconciliations, automated allocations, and statutory financial/tax statement generation.',
        },
      ],
      outcomes: [
        'Faster monthly and annual financial close cycles',
        '100% compliance with Vietnamese Accounting Standards and tax rules',
        'Real-time group-wide financial transparency',
        'Reduced manual journal errors via automated subledger accounting',
      ],
    },
    EXP: {
      platformTag: 'AP Automation · Oracle iExpense · e-Invoice',
      overview:
        'Automate vendor invoice intake, validation, and 3-way matching alongside employee travel, advance, and expense reimbursements governed by budget rules.',
      capabilities: [
        {
          heading: 'Automated e-Invoice Intake & Verification',
          detail:
            'Ingest XML/PDF vendor invoices automatically, validating digital signatures and tax registration status.',
        },
        {
          heading: 'Automated 3-Way Matching',
          detail:
            'Match invoices seamlessly against Purchase Orders and Goods Receipts before releasing for payment.',
        },
        {
          heading: 'Employee Expense & Advance Control (iExpense)',
          detail:
            'Digital submission of travel and business expenses with receipt capture and automated policy limit checks.',
        },
        {
          heading: 'Real-Time Cost Center Budget Checks',
          detail:
            'Verify every expenditure against approved cost center budgets prior to payment sign-off.',
        },
      ],
      outcomes: [
        '60% faster vendor invoice and internal expense processing',
        'Prevention of duplicate payments, invalid invoices, and policy overrides',
        'Transparent, faster reimbursement experience for staff',
        'Optimized vendor payment scheduling and overhead control',
      ],
    },
    PBG: {
      platformTag: 'Oracle Hyperion EPM · Cloud Planning',
      overview:
        'Standardize enterprise top-down/bottom-up business planning, budget allocation, and real-time budgetary control across all corporate units.',
      capabilities: [
        {
          heading: 'Collaborative Multi-Dimensional Planning',
          detail:
            'Collect revenue, OPEX, CAPEX, and workforce plans on structured templates, eliminating disconnected spreadsheets.',
        },
        {
          heading: 'Version Control & Approval Workflows',
          detail:
            'Track every budget iteration (Draft, Submitted, Approved, Revised) with complete audit history.',
        },
        {
          heading: 'Real-Time Budgetary Control',
          detail:
            'Integrate directly with ERP to check and encumber budget balances at requisition and expense entry.',
        },
        {
          heading: 'Automated Variance Analytics',
          detail:
            'Compare Actual vs. Budget vs. Forecast across departments, projects, and account lines instantaneously.',
        },
      ],
      outcomes: [
        'Annual budgeting cycles compressed from months to weeks',
        'Proactive spending discipline before commitments are incurred',
        'Higher accuracy and alignment across financial plans',
        'Agile mid-year budget reallocation based on live performance',
      ],
    },
    FCS: {
      platformTag: 'Oracle Financial Consolidation & Close (FCCS)',
      overview:
        'Automate end-to-end financial consolidation for multi-entity groups with complex ownership hierarchies, intercompany transactions, and multiple currencies.',
      capabilities: [
        {
          heading: 'Automated Intercompany Eliminations',
          detail:
            'Match and eliminate intercompany revenues, COGS, balances, dividends, and unrealized profits automatically.',
        },
        {
          heading: 'Complex Ownership & NCI Calculations',
          detail:
            'Compute direct/indirect ownership stakes, goodwill, and Non-Controlling Interests seamlessly through M&A changes.',
        },
        {
          heading: 'Multi-Currency Translation & FX Reserves',
          detail:
            'Translate subsidiary statements accurately into group reporting currencies per accounting standards.',
        },
        {
          heading: 'Centralized Close Task Management',
          detail:
            'Monitor subsidiary submission status, automated validation rules, and audit trails in one console.',
        },
      ],
      outcomes: [
        'Group consolidation accelerated from weeks to days',
        'Elimination of manual spreadsheet consolidation formula errors',
        'Audit-ready consolidated packages for Big4 and disclosures',
        'Effortless scalability for new subsidiaries and acquisitions',
      ],
    },
    PCM: {
      platformTag: 'Oracle Cost Management · Profitability & Costing',
      overview:
        'Deliver accurate multi-method product costing and granular profitability analysis down to SKU, sales channel, customer, and region.',
      capabilities: [
        {
          heading: 'Multi-Method Product Costing',
          detail:
            'Support Standard, Actual, and Activity-Based Costing (ABC) capturing direct material, labor, and overhead accurately.',
        },
        {
          heading: 'Transparent Indirect Cost Allocations',
          detail:
            'Allocate logistics, commercial, promotion, and corporate overhead dynamically across products and channels.',
        },
        {
          heading: 'Granular Margin Analytics',
          detail:
            'Expose top margin drivers as well as unprofitable SKUs, accounts, or territories eroding profitability.',
        },
        {
          heading: 'Cost Variance Decomposition',
          detail:
            'Isolate purchase price variances, production yield shifts, and capacity absorption gaps immediately.',
        },
      ],
      outcomes: [
        'True unit cost and net margin clarity by SKU and customer',
        'Data-driven pricing and commercial discount strategies',
        'Early identification of hidden cost leaks across operations',
        'Sharper portfolio and channel mix optimization',
      ],
    },
    CFM: {
      platformTag: 'SSG Payment Hub · Cash & Liquidity Management',
      overview:
        'Centralize group cash positioning, short-to-medium-term liquidity forecasting, and direct Host-to-Host bank payment connectivity from Core ERP.',
      capabilities: [
        {
          heading: 'Unified Real-Time Cash Position',
          detail:
            'Aggregate multi-bank balances and intraday statements automatically on a single corporate treasury view.',
        },
        {
          heading: 'Host-to-Host Bank Integration (Payment Hub)',
          detail:
            'Transmit approved ERP payment batches directly to banks and automate bank statement reconciliation.',
        },
        {
          heading: 'Multi-Horizon Cash Flow Forecasting',
          detail:
            'Combine AR/AP schedules, contracts, debt service, and CAPEX timelines into reliable liquidity forecasts.',
        },
        {
          heading: 'Liquidity Alerts & Cash Pooling',
          detail:
            'Spot cash surpluses or deficits early across entities to optimize short-term placements and internal funding.',
        },
      ],
      outcomes: [
        'Daily group-wide clarity on exact cash balances and liquidity',
        'Elimination of manual bank portal uploads and payment errors',
        'Automated bank statement matching and reconciliation',
        'Optimized working capital and lower short-term borrowing costs',
      ],
    },
    LTM: {
      platformTag: 'SSG Loan Management · Treasury Control',
      overview:
        'Centrally govern credit facilities, bank loans, letters of guarantee, bonds, and short-term investments to minimize funding costs and safeguard covenant compliance.',
      capabilities: [
        {
          heading: 'Credit Facility & Collateral Tracking',
          detail:
            'Monitor utilized and available credit lines, L/Cs, and guarantees live by bank and subsidiary.',
        },
        {
          heading: 'Automated Principal, Interest Accrual & FX',
          detail:
            'Calculate floating/fixed interest schedules, maturity alerts, and automated ERP interest accrual entries.',
        },
        {
          heading: 'Term Deposits & Investment Portfolio',
          detail:
            'Track term placements, maturity dates, accrued interest income, and yield performance on idle cash.',
        },
        {
          heading: 'Loan Covenant Monitoring',
          detail:
            'Track banking financial ratio commitments proactively with early warning alerts.',
        },
      ],
      outcomes: [
        'Complete group visibility over debt, guarantees, and funding cost',
        'Zero missed maturity dates, interest payments, or renewals',
        'Automated interest accrual and FX revaluation postings',
        'Stronger leverage when negotiating credit lines and rates',
      ],
    },
    IFS: {
      platformTag: 'IFRS · US GAAP · ESG Reporting Framework',
      overview:
        'Enable smooth transition and sustainable reporting operations aligned with international IFRS, US GAAP, and corporate ESG disclosure standards.',
      capabilities: [
        {
          heading: 'Parallel VAS-to-IFRS Ledger Transformation',
          detail:
            'Automate key IFRS adjustments (IFRS 9, 15, 16, IAS 36) in secondary ERP ledgers without disrupting statutory VAS.',
        },
        {
          heading: 'Lease Accounting Automation (IFRS 16)',
          detail:
            'Calculate Right-of-Use assets, lease liabilities, and interest/amortization schedules accurately per contract.',
        },
        {
          heading: 'Structured ESG Data Collection',
          detail:
            'Standardize emissions, energy, workforce, and governance metrics tied directly to operational data.',
        },
        {
          heading: 'Audit-Ready Reconciliation Disclosures',
          detail:
            'Preserve clear VAS-to-IFRS bridge schedules meeting international auditor and investor scrutiny.',
        },
      ],
      outcomes: [
        'Readiness for Ministry of Finance IFRS roadmap and global standards',
        'Stronger credibility for global capital raising, IPOs, and M&A',
        'Automated IFRS calculations replacing error-prone spreadsheets',
        'Transparent ESG disclosures aligned with global supply-chain partners',
      ],
    },

    // 5. Growth & Market Response
    DFM: {
      platformTag: 'Oracle Demand Management · Statistical & AI Forecasting',
      overview:
        'Generate accurate market demand forecasts powered by historical sales, seasonality, promotional lift, and live distribution signals.',
      capabilities: [
        {
          heading: 'Statistical & AI Demand Forecasting',
          detail:
            'Model consumption trends, seasonal curves, and event lift automatically at SKU and regional granularity.',
        },
        {
          heading: 'Collaborative S&OP Consensus Planning',
          detail:
            'Align Sales, Marketing, Supply Chain, and Finance around one consensus operating plan.',
        },
        {
          heading: 'Forecast Accuracy & Bias Tracking',
          detail:
            'Monitor MAPE and forecast bias continuously by category and region to tune model accuracy.',
        },
        {
          heading: 'New Product Demand Modeling (NPI)',
          detail:
            'Leverage comparable product profiles to forecast launch demand accurately for new introductions.',
        },
      ],
      outcomes: [
        'Higher demand forecasting accuracy across distribution channels',
        'Simultaneous reduction in stock-outs and excess inventory',
        'Tighter synchronization between commercial plans and production',
        'Faster agility in responding to shifting consumer demand',
      ],
    },
    OMO: {
      platformTag: 'Oracle Order Management · Distributed Order Management',
      overview:
        'Unify omnichannel order capture and intelligent fulfillment across B2B distributors, e-commerce, and retail from order entry through delivery and billing.',
      capabilities: [
        {
          heading: 'Centralized Omnichannel Order Capture',
          detail:
            'Consolidate orders from B2B portals, field sales apps, marketplaces, and retail POS into one order hub.',
        },
        {
          heading: 'Distributed Order Orchestration (DOM)',
          detail:
            'Source each order automatically from the optimal warehouse or plant based on stock, distance, and cost.',
        },
        {
          heading: 'Real-Time Pricing & Credit Controls',
          detail:
            'Apply contract pricing, discounts, and credit limit validations instantaneously at order capture.',
        },
        {
          heading: 'Full Order Lifecycle & Returns (RMA)',
          detail:
            'Track status from confirmation and shipment through return authorizations and credit memos.',
        },
      ],
      outcomes: [
        'Faster omnichannel order processing with zero manual re-entry',
        'Lower fulfillment cost via intelligent warehouse sourcing',
        'Strict enforcement of credit limits and commercial pricing',
        'Consistent order experience across every customer touchpoint',
      ],
    },
    TPM: {
      platformTag: 'Trade Promotion Management · Dynamic Pricing',
      overview:
        'Plan, execute, and measure true ROI across commercial trade promotions, off-invoice rebates, and multi-tier pricing structures.',
      capabilities: [
        {
          heading: 'Multi-Tier Pricing & Promotion Rules',
          detail:
            'Configure volume tiers, free-goods combos, and MT/GT channel pricing by territory and validity window.',
        },
        {
          heading: 'Promotion Budgets & Automated Accruals',
          detail:
            'Accrue promotional liabilities automatically against sales volume and clear balances upon settlement.',
        },
        {
          heading: 'Distributor Claims Verification',
          detail:
            'Validate trade claims against execution proof and volume thresholds to prevent leakage or double payouts.',
        },
        {
          heading: 'Campaign Uplift & ROI Analytics',
          detail:
            'Measure incremental sales lift and net post-promotion margin for every trade campaign.',
        },
      ],
      outcomes: [
        'Optimized trade spend with tight leakage prevention',
        'Faster time-to-market for new pricing and promo campaigns',
        'Automated rebate calculations and accurate financial accruals',
        'Higher commercial ROI across trade marketing investments',
      ],
    },
    POS: {
      platformTag: 'SSG Point-of-Sales (POS) · Retail Applications',
      overview:
        'High-performance Point-of-Sales and retail chain operations platform synchronized natively with Core ERP for real-time stock, pricing, promotions, and accounting.',
      capabilities: [
        {
          heading: 'High-Speed, Offline-Resilient Checkout',
          detail:
            'Streamlined cashier UX supporting QR, cards, e-wallets, and loyalty points with uninterrupted offline selling.',
        },
        {
          heading: 'Instant e-Invoice & ERP Financial Sync',
          detail:
            'Issue cash-register e-invoices immediately and post daily store revenue, COGS, and shift totals to GL.',
        },
        {
          heading: 'Store Inventory & Inter-Store Transfers',
          detail:
            'Live store-level stock visibility with automated replenishment orders and branch-to-branch transfers.',
        },
        {
          heading: 'Integrated Loyalty & Real-Time Promos',
          detail:
            'Recognize member tiers, earn/burn points, redeem vouchers, and apply store promotions seamlessly at checkout.',
        },
      ],
      outcomes: [
        'Reliable high-volume checkout across hundreds of retail outlets',
        'Zero reconciliation gaps between stores and head office ERP',
        'Faster shift closing and daily retail cash reconciliation',
        'Rapid store rollout template for chain expansion',
      ],
    },
    CDP: {
      platformTag: 'Customer Data Platform · Customer Scoring',
      overview:
        'Unify multi-channel customer interactions into a 360° profile with intelligent segmentation and scoring to drive retention, cross-sell, and credit governance.',
      capabilities: [
        {
          heading: 'Unified 360° Customer Profiles',
          detail:
            'Merge purchase history, service tickets, receivables, and digital engagement into one master customer view.',
        },
        {
          heading: 'Automated Segmentation & Scoring',
          detail:
            'Score Customer Lifetime Value (CLV), loyalty tiers, cross-sell propensity, and early churn risk.',
        },
        {
          heading: 'Targeted Campaign Activation',
          detail:
            'Trigger personalized offers and retention journeys across channels for high-priority segments.',
        },
        {
          heading: 'B2B Account Credit & Risk Scoring',
          detail:
            'Combine payment track record and order volume to support timely credit limit and tier adjustments.',
        },
      ],
      outcomes: [
        'Deep clarity into customer behavior and true account value',
        'Higher retention rates and cross-sell/upsell revenue',
        'Improved marketing ROI via precise audience targeting',
        'Lower bad-debt risk through objective B2B scoring',
      ],
    },
    CSP: {
      platformTag: 'Oracle CX Service · B2B/B2C Customer Portal',
      overview:
        'Online self-service portal empowering customers and distributors to track orders, invoices, balances, warranties, and SLA-governed support cases 24/7.',
      capabilities: [
        {
          heading: '24/7 Order, Invoice & Balance Self-Service',
          detail:
            'Allow customers to monitor shipment progress, download e-invoices, and reconcile statements independently.',
        },
        {
          heading: 'Omnichannel Case & SLA Ticketing',
          detail:
            'Centralize support requests from portal, email, and call center with automated routing and SLA tracking.',
        },
        {
          heading: 'Warranty & After-Sales Service Tracking',
          detail:
            'Verify serial-number warranty entitlements, manage repair orders, and sync spare parts with inventory.',
        },
        {
          heading: 'Knowledge Base & CSAT Feedback',
          detail:
            'Provide guided self-help articles and capture post-resolution CSAT/NPS scores automatically.',
        },
      ],
      outcomes: [
        'Elevated customer satisfaction and service transparency',
        'Major reduction in routine order and invoice inquiry calls',
        'Strict accountability over after-sales SLA performance',
        'Structured customer feedback powering product improvement',
      ],
    },
    PLM: {
      platformTag: 'ATP / CTP Engine · Product Lifecycle Management',
      overview:
        'Govern the entire product lifecycle from ideation and BOM engineering to commercialization, paired with real-time Available/Capable-to-Promise delivery commitments.',
      capabilities: [
        {
          heading: 'Real-Time Delivery Promising (ATP / CTP)',
          detail:
            'Check both available stock and open manufacturing capacity instantly to commit accurate delivery dates.',
        },
        {
          heading: 'Formula, Specification & BOM Control',
          detail:
            'Maintain single-source engineering specs, packaging structures, and revision history across systems.',
        },
        {
          heading: 'Engineering Change Governance (ECO)',
          detail:
            'Assess stock and cost impacts of material or design changes and synchronize effectivity dates with production.',
        },
        {
          heading: 'New Product Introduction (NPI) Tracking',
          detail:
            'Coordinate R&D, QA, Sourcing, and Marketing milestones seamlessly from prototype to mass production.',
        },
      ],
      outcomes: [
        'Accelerated time-to-market for new product launches',
        'Dependable delivery promises committed at order capture',
        'Elimination of BOM/formula mismatches between R&D and plants',
        'Tighter cost and lifecycle control across the product catalog',
      ],
    },

    // 6. IT Operation
    MNT: {
      platformTag: 'Application Management Services (AMS) · SLA',
      overview:
        'Structured SLA-backed maintenance, proactive monitoring, and functional/technical support ensuring continuous uptime and peak reliability for Oracle ERP and core apps.',
      capabilities: [
        {
          heading: 'Multi-Tier Functional & Technical Support',
          detail:
            'Dedicated L1/L2/L3 specialists diagnosing and resolving operational and technical incidents under strict SLAs.',
        },
        {
          heading: 'Preventive Maintenance & Health Checks',
          detail:
            'Proactive log analysis, storage monitoring, concurrent job checks, and system tuning before issues impact users.',
        },
        {
          heading: 'Patching, Minor Upgrades & DR Drills',
          detail:
            'Governed security patch rollouts alongside periodic backup verification and disaster recovery testing.',
        },
        {
          heading: 'Service Reviews & Continuous Improvement',
          detail:
            'Monthly SLA reporting, Root Cause Analysis (RCA), and recommendations to reduce recurring tickets.',
        },
      ],
      outcomes: [
        'High availability and uninterrupted core business operations',
        'Predictable IT maintenance costs under transparent SLAs',
        'Dedicated support during peak periods like fiscal year-end close',
        'Lower burden of recruiting and retaining niche ERP specialists',
      ],
    },
    OUT: {
      platformTag: 'Dedicated IT Staffing · Functional & Technical Experts',
      overview:
        'Flexible deployment of seasoned Oracle ERP consultants, solution architects, DBAs, and software engineers working directly alongside your internal IT organization.',
      capabilities: [
        {
          heading: 'Specialized Role Augmentation',
          detail:
            'Rapid access to Oracle ERP/EPM consultants, Oracle DBAs, APEX/Mendix/.NET/React engineers, BAs, and QA leads.',
        },
        {
          heading: 'Flexible Onsite or Hybrid Engagement',
          detail:
            'Scale specialist capacity smoothly for peak project milestones or ongoing operational support.',
        },
        {
          heading: 'Senior-Vetted Talent & SSG Backstopping',
          detail:
            'Every specialist is technically vetted by SSG principals and backed by our broader practice knowledge base.',
        },
        {
          heading: 'Strict Confidentiality & Continuity',
          detail:
            'Full NDA compliance, standardized documentation handover, and backup coverage ensuring zero disruption.',
        },
      ],
      outcomes: [
        'Faster access to scarce, senior enterprise technology talent',
        'Elastic team scaling aligned with project demand',
        'Reduced hiring, onboarding, and retention overhead',
        'Direct leverage of SSG proven enterprise delivery experience',
      ],
    },
    ODC: {
      platformTag: 'Offshore Development Center · Agile Engineering',
      overview:
        'Establish and operate a dedicated Offshore Development Center (ODC) for enterprises and global partners with transparent Agile delivery and strict quality governance.',
      capabilities: [
        {
          heading: 'Dedicated Cross-Functional Product Squads',
          detail:
            'Assemble Tech Leads, Full-stack & Mobile Engineers, UI/UX Designers, and QA committed to your roadmap.',
        },
        {
          heading: 'Agile/Scrum & CI/CD Engineering Rigor',
          detail:
            'Sprint-level transparency, peer code reviews, automated testing, and reliable continuous delivery pipelines.',
        },
        {
          heading: 'Modern Multi-Stack Engineering Mastery',
          detail:
            'Build scalable solutions across .NET Core, Node.js, React, Oracle APEX, Mendix, Power Platform, and Cloud Native.',
        },
        {
          heading: 'IP Protection & Enterprise Security',
          detail:
            'Segregated secure work environments, full IP ownership transfer, and complete source/architecture handover.',
        },
      ],
      outcomes: [
        'Accelerated digital product delivery and engineering velocity',
        'Substantial optimization of software R&D investment',
        'Consistent code quality and maintainable architecture',
        'Seamless squad expansion as business initiatives grow',
      ],
    },
    DXA: {
      platformTag: 'Digital Maturity Assessment · Enterprise Architecture',
      overview:
        'Comprehensive assessment of digital maturity, business processes, data, and application landscapes to blueprint a pragmatic, phased ERP modernization roadmap.',
      capabilities: [
        {
          heading: 'As-Is Process & IT Landscape Assessment',
          detail:
            'Cross-functional discovery benchmarking digital maturity and uncovering operational and data bottlenecks.',
        },
        {
          heading: 'Target Enterprise Architecture (To-Be)',
          detail:
            'Design a cohesive 3–5 year target blueprint spanning ERP, EPM, BI, integration hubs, and AI.',
        },
        {
          heading: 'Phased Investment Roadmap & ROI Case',
          detail:
            'Prioritize initiatives by business impact, resource readiness, realistic budgets, and measurable ROI.',
        },
        {
          heading: 'Organizational Readiness & RFP Specification',
          detail:
            'Produce detailed functional/technical requirements, vendor evaluation criteria, and change-management plans.',
        },
      ],
      outcomes: [
        'Elimination of fragmented, low-ROI technology spending',
        'Strong executive alignment prior to major capital programs',
        'Controlled scope, schedule, and budget risk from day one',
        'Actionable 3–5 year enterprise digital transformation blueprint',
      ],
    },
    FTS: {
      platformTag: 'Oracle Database Tuning · Performance Engineering',
      overview:
        'Deep diagnostic profiling and comprehensive tuning of Oracle databases, complex SQL queries, heavy reports, and application tiers for smooth high-concurrency performance.',
      capabilities: [
        {
          heading: 'Deep AWR / ASH Bottleneck Diagnostics',
          detail:
            'Pinpoint root causes across CPU, I/O, memory contention, database locks, and resource-heavy batch jobs.',
        },
        {
          heading: 'SQL, Indexing & Report Optimization',
          detail:
            'Refactor slow queries, optimize indexing and table partitioning to accelerate period-end closing and reporting.',
        },
        {
          heading: 'Database, RAC & Archiving Tuning',
          detail:
            'Fine-tune Oracle DB parameters, RAC/Data Guard topology, and historical data archiving strategies.',
        },
        {
          heading: 'Load Testing & Proactive Guardrails',
          detail:
            'Validate peak-season scalability and configure automated performance degradation alerts.',
        },
      ],
      outcomes: [
        'Dramatically faster screen response times and batch/report runs',
        'Resolution of peak-hour and month-end closing slowdowns',
        'Extended operational runway for existing hardware infrastructure',
        'Database foundation tuned for multi-year data growth',
      ],
    },
  },
};
