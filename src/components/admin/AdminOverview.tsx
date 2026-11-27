import React from 'react';
import {
  ArrowRight,
  Building2,
  Download,
  FileText,
  Inbox,
  Layers,
  LayoutTemplate,
  Plus,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { LeadStatus } from '../../services/cmsTypes';

export type AdminSectionId =
  | 'overview'
  | 'home'
  | 'case-studies'
  | 'catalog'
  | 'company'
  | 'leads'
  | 'settings';

interface AdminOverviewProps {
  onSelectSection: (section: AdminSectionId) => void;
  onQuickCreateCaseStudy: () => void;
  onExportSnapshot: () => void;
}

const LEAD_STATUS_META: Record<
  LeadStatus,
  { label: string; colorClass: string }
> = {
  new: { label: 'Mới tiếp nhận', colorClass: 'text-[#C74634] font-semibold' },
  contacted: { label: 'Đang liên hệ', colorClass: 'text-[#007B94] font-medium' },
  qualified: { label: 'Tiềm năng', colorClass: 'text-[#15803D] font-medium' },
  closed: { label: 'Đã đóng', colorClass: 'text-[#64748B]' },
};

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({
  onSelectSection,
  onQuickCreateCaseStudy,
  onExportSnapshot,
}) => {
  const { dataset, serverConfig } = useCms();

  const publishedCases = dataset.caseStudies.vi.filter(
    (c) => (c.status ?? 'published') === 'published'
  ).length;
  const draftCases = dataset.caseStudies.vi.length - publishedCases;
  const newLeadsCount = dataset.leads.filter((l) => l.status === 'new').length;
  const activeSubscribers = dataset.subscribers.filter((s) => s.active).length;

  const recentLeads = dataset.leads.slice(0, 5);
  const recentActivity = dataset.activityLog.slice(0, 6);

  return (
    <div className="space-y-8">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[#0e1d2a]">
            Tổng quan Nội dung Website SSG
          </h1>
          <p className="text-[14px] text-[#5C646E] mt-1">
            Mọi chỉnh sửa tại Portal được áp dụng trực tiếp cho cả phiên bản Tiếng Việt (VI) và Tiếng Anh (EN).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onExportSnapshot}
            className="inline-flex items-center gap-2 h-9 px-3.5 text-[13px] font-medium text-[#0e1d2a] bg-white border border-[#CBD5E1] hover:border-[#0e1d2a] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Xuất bản sao lưu JSON</span>
          </button>
          <button
            type="button"
            onClick={onQuickCreateCaseStudy}
            className="inline-flex items-center gap-2 h-9 px-4 text-[13px] font-medium text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm Case Study</span>
          </button>
        </div>
      </div>

      {/* 4-Column Flat Enterprise Metric Ledger (No nested cards) */}
      <div className="bg-white border border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
        <button
          type="button"
          onClick={() => onSelectSection('case-studies')}
          className="p-5 sm:p-6 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
        >
          <div className="text-[12px] font-medium text-[#64748B]">
            Case Study song ngữ
          </div>
          <div className="mt-2 flex items-baseline gap-2.5">
            <span className="text-[32px] font-semibold tracking-tight text-[#0e1d2a] tabular-nums leading-none">
              {dataset.caseStudies.vi.length}
            </span>
            <span className="text-[12.5px] text-[#007B94] tabular-nums">
              {publishedCases} xuất bản · {draftCases} nháp
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectSection('catalog')}
          className="p-5 sm:p-6 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
        >
          <div className="text-[12px] font-medium text-[#64748B]">
            Danh mục Năng lực
          </div>
          <div className="mt-2 flex items-baseline gap-2.5">
            <span className="text-[32px] font-semibold tracking-tight text-[#0e1d2a] tabular-nums leading-none">
              {dataset.content.vi.servicesPage.tabs.length +
                dataset.content.vi.solutionsPage.tabs.length}
            </span>
            <span className="text-[12.5px] text-[#5C646E] tabular-nums">
              {dataset.content.vi.servicesPage.tabs.length} dịch vụ ·{' '}
              {dataset.content.vi.solutionsPage.tabs.length} giải pháp
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectSection('leads')}
          className="p-5 sm:p-6 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
        >
          <div className="text-[12px] font-medium text-[#64748B]">
            Yêu cầu Tư vấn (RFP Leads)
          </div>
          <div className="mt-2 flex items-baseline gap-2.5">
            <span className="text-[32px] font-semibold tracking-tight text-[#0e1d2a] tabular-nums leading-none">
              {dataset.leads.length}
            </span>
            <span
              className={`text-[12.5px] tabular-nums ${
                newLeadsCount > 0 ? 'text-[#C74634] font-medium' : 'text-[#5C646E]'
              }`}
            >
              {newLeadsCount} chưa xử lý
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectSection('leads')}
          className="p-5 sm:p-6 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
        >
          <div className="text-[12px] font-medium text-[#64748B]">
            Yêu cầu Hồ sơ Năng lực (PDF)
          </div>
          <div className="mt-2 flex items-baseline gap-2.5">
            <span className="text-[32px] font-semibold tracking-tight text-[#0e1d2a] tabular-nums leading-none">
              {dataset.subscribers.length}
            </span>
            <span className="text-[12.5px] text-[#5C646E] tabular-nums">
              {activeSubscribers} chưa xử lý
            </span>
          </div>
        </button>
      </div>

      {/* Quick Module Directory */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[15px] font-semibold text-[#0e1d2a]">
            Phân hệ Quản trị Nội dung
          </h2>
          <span className="text-[12px] text-[#64748B]">
            Chế độ lưu trữ:{' '}
            <strong className="text-[#0e1d2a]">
              {serverConfig.mode === 'api'
                ? 'Server Nội bộ (REST API)'
                : 'Trình duyệt cục bộ (Sẵn sàng kết nối Server riêng)'}
            </strong>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              id: 'home' as AdminSectionId,
              icon: LayoutTemplate,
              title: 'Trang chủ & Hero Slides',
              desc: `${dataset.heroSlides.vi.length} slide Hero, 4 chỉ số nổi bật, ${dataset.content.vi.home.challenges.length} bài toán doanh nghiệp.`,
            },
            {
              id: 'case-studies' as AdminSectionId,
              icon: FileText,
              title: 'Quản lý Case Study',
              desc: `${dataset.caseStudies.vi.length} dự án tiêu biểu song ngữ VI / EN kèm chỉ số KPI và kiến trúc giải pháp.`,
            },
            {
              id: 'catalog' as AdminSectionId,
              icon: Layers,
              title: 'Dịch vụ, Giải pháp & Ngành nghề',
              desc: `${dataset.content.vi.servicesPage.tabs.length} dịch vụ, ${dataset.content.vi.solutionsPage.tabs.length} nhóm giải pháp, ${dataset.content.vi.home.ssgProducts.length} sản phẩm SSG, ${dataset.content.vi.industriesPage.sectors.length} ngành.`,
            },
            {
              id: 'company' as AdminSectionId,
              icon: Building2,
              title: 'Hồ sơ Công ty & Văn phòng',
              desc: 'Cột mốc 2007 — Nay, thông tin pháp lý, văn phòng TP.HCM, Hà Nội và giờ làm việc.',
            },
            {
              id: 'leads' as AdminSectionId,
              icon: Inbox,
              title: 'Hộp thư Tư vấn & Hồ sơ Năng lực',
              desc: `Theo dõi ${dataset.leads.length} yêu cầu tư vấn RFP và ${dataset.subscribers.length} yêu cầu nhận Hồ sơ Năng lực.`,
            },
          ].map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectSection(mod.id)}
                className="group bg-white border border-[#E2E8F0] hover:border-[#007B94] p-5 text-left transition-colors cursor-pointer flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Icon className="w-4 h-4 text-[#007B94]" />
                    <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#007B94] group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <div className="text-[15px] font-semibold text-[#0e1d2a]">
                    {mod.title}
                  </div>
                  <p className="text-[13px] text-[#5C646E] leading-relaxed">
                    {mod.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom 2-Column Split: Recent Leads + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Recent Leads */}
        <div className="lg:col-span-7 bg-white border border-[#E2E8F0]">
          <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
            <h2 className="text-[14.5px] font-semibold text-[#0e1d2a]">
              Yêu cầu Tư vấn mới nhất
            </h2>
            <button
              type="button"
              onClick={() => onSelectSection('leads')}
              className="text-[12.5px] font-medium text-[#007B94] hover:underline cursor-pointer"
            >
              Xem tất cả ({dataset.leads.length})
            </button>
          </div>

          {recentLeads.length === 0 ? (
            <div className="p-8 text-center text-[13.5px] text-[#64748B]">
              Chưa có yêu cầu tư vấn nào từ website.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11.5px] font-semibold text-[#64748B]">
                    <th className="py-2.5 px-4">Doanh nghiệp / Người liên hệ</th>
                    <th className="py-2.5 px-4">Trạng thái</th>
                    <th className="py-2.5 px-4 text-right">Thời gian</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9] text-[13px]">
                  {recentLeads.map((lead) => {
                    const meta = LEAD_STATUS_META[lead.status];
                    return (
                      <tr
                        key={lead.id}
                        onClick={() => onSelectSection('leads')}
                        className="hover:bg-[#F8FAFC] cursor-pointer transition-colors"
                      >
                        <td className="py-3 px-4">
                          <div className="font-medium text-[#0e1d2a]">
                            {lead.companyName}
                          </div>
                          <div className="text-[12px] text-[#64748B]">
                            {lead.fullName}
                            {lead.titleRole ? ` · ${lead.titleRole}` : ''}
                          </div>
                        </td>
                        <td className={`py-3 px-4 whitespace-nowrap ${meta.colorClass}`}>
                          {meta.label}
                        </td>
                        <td className="py-3 px-4 text-right text-[12px] text-[#64748B] tabular-nums whitespace-nowrap">
                          {formatShortDate(lead.createdAt)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Real Edit Activity Log */}
        <div className="lg:col-span-5 bg-white border border-[#E2E8F0]">
          <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
            <h2 className="text-[14.5px] font-semibold text-[#0e1d2a]">
              Lịch sử cập nhật gần đây
            </h2>
            <button
              type="button"
              onClick={() => onSelectSection('settings')}
              className="text-[12.5px] font-medium text-[#007B94] hover:underline cursor-pointer"
            >
              Xem nhật ký
            </button>
          </div>
          {recentActivity.length === 0 ? (
            <div className="p-8 text-center text-[13.5px] text-[#64748B]">
              Chưa có lịch sử chỉnh sửa nào. Mọi cập nhật nội dung bạn thực hiện sẽ được ghi nhận tại đây.
            </div>
          ) : (
            <ul className="divide-y divide-[#F1F5F9]">
              {recentActivity.map((entry) => (
                <li key={entry.id} className="px-5 py-3.5 space-y-1">
                  <div className="text-[13px] text-[#0e1d2a] leading-snug">
                    {entry.action}
                  </div>
                  <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#64748B]">
                    <span>
                      {entry.actor} · {entry.section}
                    </span>
                    <span className="tabular-nums shrink-0">
                      {formatShortDate(entry.timestamp)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
