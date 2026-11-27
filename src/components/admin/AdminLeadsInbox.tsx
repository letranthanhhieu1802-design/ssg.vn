import React, { useMemo, useState } from 'react';
import { Download, Mail, Phone, Save, Search, Trash2 } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { LeadStatus } from '../../services/cmsTypes';

type InboxTab = 'leads' | 'subscribers';

const STATUS_OPTIONS: { value: LeadStatus; label: string; color: string }[] = [
  { value: 'new', label: 'Mới tiếp nhận', color: 'text-[#C74634] font-semibold' },
  { value: 'contacted', label: 'Đang liên hệ', color: 'text-[#007B94] font-medium' },
  { value: 'qualified', label: 'Tiềm năng', color: 'text-[#15803D] font-medium' },
  { value: 'closed', label: 'Đã đóng', color: 'text-[#64748B]' },
];

function formatDateTime(iso: string): string {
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

function downloadCsv(filename: string, headers: string[], rows: string[][]) {
  const escape = (v: string) => `"${(v || '').replace(/"/g, '""')}"`;
  const lines = [
    headers.map(escape).join(','),
    ...rows.map((r) => r.map(escape).join(',')),
  ];
  const blob = new Blob(['\uFEFF' + lines.join('\n')], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

interface AdminLeadsInboxProps {
  onNotify: (message: string) => void;
}

export const AdminLeadsInbox: React.FC<AdminLeadsInboxProps> = ({
  onNotify,
}) => {
  const {
    dataset,
    updateLead,
    deleteLead,
    toggleSubscriberActive,
    deleteSubscriber,
  } = useCms();

  const [activeTab, setActiveTab] = useState<InboxTab>('leads');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | LeadStatus>('all');
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(
    dataset.leads[0]?.id || null
  );
  const [notesDraft, setNotesDraft] = useState<string>(
    dataset.leads[0]?.notes || ''
  );

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dataset.leads.filter((lead) => {
      if (statusFilter !== 'all' && lead.status !== statusFilter) return false;
      if (!q) return true;
      return (
        lead.companyName.toLowerCase().includes(q) ||
        lead.fullName.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.inquiryType.toLowerCase().includes(q)
      );
    });
  }, [dataset.leads, searchQuery, statusFilter]);

  const selectedLead =
    dataset.leads.find((l) => l.id === selectedLeadId) ||
    filteredLeads[0] ||
    null;

  const selectLead = (id: string) => {
    setSelectedLeadId(id);
    const target = dataset.leads.find((l) => l.id === id);
    setNotesDraft(target?.notes || '');
  };

  const handleExportLeadsCsv = () => {
    downloadCsv(
      `ssg-rfp-leads-${new Date().toISOString().slice(0, 10)}.csv`,
      [
        'ID',
        'Thời gian',
        'Doanh nghiệp',
        'Họ tên',
        'Chức danh',
        'Email',
        'Điện thoại',
        'Nhóm nhu cầu',
        'Trạng thái',
        'Nội dung',
        'Ghi chú nội bộ',
      ],
      dataset.leads.map((l) => [
        l.id,
        formatDateTime(l.createdAt),
        l.companyName,
        l.fullName,
        l.titleRole,
        l.email,
        l.phone,
        l.inquiryType,
        l.status,
        l.details,
        l.notes,
      ])
    );
    onNotify('Đã xuất file CSV danh sách Yêu cầu Tư vấn.');
  };

  const handleExportSubscribersCsv = () => {
    downloadCsv(
      `ssg-company-profile-requests-${new Date().toISOString().slice(0, 10)}.csv`,
      ['ID', 'Email', 'Ngôn ngữ', 'Trạng thái', 'Thời gian yêu cầu'],
      dataset.subscribers.map((s) => [
        s.id,
        s.email,
        s.lang.toUpperCase(),
        s.active ? 'Mới yêu cầu' : 'Đã chăm sóc',
        formatDateTime(s.createdAt),
      ])
    );
    onNotify('Đã xuất file CSV danh sách Yêu cầu Hồ sơ Năng lực.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0e1d2a]">
            Hộp thư Tư vấn & Hồ sơ Năng lực
          </h1>
          <p className="text-[13.5px] text-[#5C646E] mt-0.5">
            Tự động tiếp nhận dữ liệu từ Form Liên hệ (RFP) và Form Nhận Hồ sơ Năng lực (PDF) ở Footer website.
          </p>
        </div>

        <button
          type="button"
          onClick={
            activeTab === 'leads'
              ? handleExportLeadsCsv
              : handleExportSubscribersCsv
          }
          className="inline-flex items-center gap-2 h-9 px-3.5 text-[13px] font-medium text-[#0e1d2a] bg-white border border-[#CBD5E1] hover:border-[#0e1d2a] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Xuất CSV</span>
        </button>
      </div>

      {/* Sub-tabs */}
      <div className="flex items-center gap-1 border-b border-[#E2E8F0]">
        <button
          type="button"
          onClick={() => setActiveTab('leads')}
          className={`px-4 py-2.5 text-[13.5px] border-b-2 transition-colors cursor-pointer ${
            activeTab === 'leads'
              ? 'border-[#007B94] text-[#0e1d2a] font-semibold'
              : 'border-transparent text-[#64748B] hover:text-[#0e1d2a]'
          }`}
        >
          Yêu cầu Tư vấn RFP ({dataset.leads.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('subscribers')}
          className={`px-4 py-2.5 text-[13.5px] border-b-2 transition-colors cursor-pointer ${
            activeTab === 'subscribers'
              ? 'border-[#007B94] text-[#0e1d2a] font-semibold'
              : 'border-transparent text-[#64748B] hover:text-[#0e1d2a]'
          }`}
        >
          Yêu cầu Hồ sơ Năng lực ({dataset.subscribers.length})
        </button>
      </div>

      {/* TAB 1: RFP LEADS */}
      {activeTab === 'leads' && (
        <div className="space-y-4">
          {/* Filter Bar */}
          <div className="bg-white border border-[#E2E8F0] p-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm theo tên công ty, người liên hệ, email..."
                className="w-full h-9 pl-9 pr-3 text-[13px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            <div className="inline-flex flex-wrap items-center p-0.5 bg-[#F1F5F9] border border-[#E2E8F0]">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`px-3 py-1 text-[12px] font-medium cursor-pointer ${
                  statusFilter === 'all'
                    ? 'bg-white text-[#0e1d2a] shadow-2xs'
                    : 'text-[#64748B] hover:text-[#0e1d2a]'
                }`}
              >
                Tất cả ({dataset.leads.length})
              </button>
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setStatusFilter(opt.value)}
                  className={`px-3 py-1 text-[12px] font-medium cursor-pointer ${
                    statusFilter === opt.value
                      ? 'bg-white text-[#0e1d2a] shadow-2xs'
                      : 'text-[#64748B] hover:text-[#0e1d2a]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Lead List */}
            <div className="lg:col-span-5 bg-white border border-[#E2E8F0] divide-y divide-[#F1F5F9]">
              {filteredLeads.length === 0 ? (
                <div className="p-8 text-center text-[13.5px] text-[#64748B]">
                  Không có yêu cầu tư vấn nào phù hợp bộ lọc.
                </div>
              ) : (
                filteredLeads.map((lead) => {
                  const statusMeta =
                    STATUS_OPTIONS.find((s) => s.value === lead.status) ||
                    STATUS_OPTIONS[0];
                  const isSelected = selectedLead?.id === lead.id;
                  return (
                    <button
                      key={lead.id}
                      type="button"
                      onClick={() => selectLead(lead.id)}
                      className={`w-full p-4 text-left transition-colors cursor-pointer space-y-1 ${
                        isSelected ? 'bg-[#EEF7FA]' : 'hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-semibold text-[#0e1d2a] truncate">
                          {lead.companyName}
                        </span>
                        <span className={`text-[11.5px] shrink-0 ${statusMeta.color}`}>
                          {statusMeta.label}
                        </span>
                      </div>
                      <div className="text-[12.5px] text-[#475569]">
                        {lead.fullName}
                        {lead.titleRole ? ` · ${lead.titleRole}` : ''}
                      </div>
                      <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#64748B] pt-1">
                        <span className="truncate">{lead.inquiryType}</span>
                        <span className="tabular-nums shrink-0">
                          {formatDateTime(lead.createdAt)}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Lead Detail & Workflow Panel */}
            <div className="lg:col-span-7 bg-white border border-[#E2E8F0] p-6">
              {!selectedLead ? (
                <div className="py-12 text-center text-[13.5px] text-[#64748B]">
                  Chọn một yêu cầu bên trái để xem chi tiết và cập nhật trạng thái xử lý.
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                    <div>
                      <div className="text-[12px] font-mono text-[#64748B]">
                        {selectedLead.sourcePage} · {formatDateTime(selectedLead.createdAt)}
                      </div>
                      <h2 className="text-[19px] font-semibold text-[#0e1d2a] mt-1">
                        {selectedLead.companyName}
                      </h2>
                      <div className="text-[13.5px] text-[#475569] mt-0.5">
                        {selectedLead.fullName}
                        {selectedLead.titleRole
                          ? ` — ${selectedLead.titleRole}`
                          : ''}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={selectedLead.status}
                        onChange={async (e) => {
                          await updateLead(selectedLead.id, {
                            status: e.target.value as LeadStatus,
                          });
                          onNotify('Đã cập nhật trạng thái xử lý Lead.');
                        }}
                        className="h-9 px-3 text-[13px] font-medium border border-[#CBD5E1] bg-white focus:border-[#007B94] focus:outline-hidden cursor-pointer"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteLead(selectedLead.id);
                          setSelectedLeadId(null);
                          onNotify('Đã xóa bản ghi Lead.');
                        }}
                        title="Xóa bản ghi"
                        className="h-9 w-9 inline-flex items-center justify-center border border-[#CBD5E1] text-[#64748B] hover:text-[#C74634] hover:border-[#C74634] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Direct Contact Links */}
                  <div className="flex flex-wrap gap-6 text-[13.5px]">
                    <a
                      href={`mailto:${selectedLead.email}`}
                      className="inline-flex items-center gap-2 text-[#007B94] font-medium hover:underline"
                    >
                      <Mail className="w-4 h-4" />
                      <span>{selectedLead.email}</span>
                    </a>
                    <a
                      href={`tel:${selectedLead.phone.replace(/[^+\d]/g, '')}`}
                      className="inline-flex items-center gap-2 text-[#0e1d2a] font-medium hover:text-[#007B94] tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#007B94]" />
                      <span>{selectedLead.phone}</span>
                    </a>
                  </div>

                  {/* Inquiry Details */}
                  <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                    <div className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#007B94]">
                      Nhóm nhu cầu: {selectedLead.inquiryType}
                    </div>
                    <p className="text-[13.5px] text-[#1E293B] leading-relaxed whitespace-pre-line">
                      {selectedLead.details ||
                        '(Khách hàng không để lại mô tả chi tiết bổ sung)'}
                    </p>
                  </div>

                  {/* Internal Sales Notes */}
                  <div className="space-y-2 pt-2">
                    <label className="block text-[12px] font-semibold text-[#334155]">
                      Ghi chú nội bộ đội ngũ kinh doanh / tư vấn SSG
                    </label>
                    <textarea
                      rows={3}
                      value={notesDraft}
                      onChange={(e) => setNotesDraft(e.target.value)}
                      placeholder="Ghi nhận lịch hẹn khảo sát, chuyên gia phụ trách, phạm vi đề xuất..."
                      className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                    />
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={async () => {
                          await updateLead(selectedLead.id, {
                            notes: notesDraft,
                          });
                          onNotify('Đã lưu ghi chú xử lý Lead.');
                        }}
                        className="inline-flex items-center gap-2 h-8 px-4 text-[12.5px] font-semibold text-white bg-[#0e1d2a] hover:bg-[#14233a] cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Lưu ghi chú</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: COMPANY PROFILE REQUESTS */}
      {activeTab === 'subscribers' && (
        <div className="bg-white border border-[#E2E8F0] overflow-x-auto">
          {dataset.subscribers.length === 0 ? (
            <div className="p-10 text-center text-[13.5px] text-[#64748B]">
              Chưa có yêu cầu nhận Hồ sơ Năng lực (PDF) từ Footer website.
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11.5px] font-semibold text-[#64748B]">
                  <th className="py-3 px-4">Email doanh nghiệp</th>
                  <th className="py-3 px-4">Ngôn ngữ</th>
                  <th className="py-3 px-4">Trạng thái</th>
                  <th className="py-3 px-4 text-right">Thời gian yêu cầu</th>
                  <th className="py-3 px-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] text-[13px]">
                {dataset.subscribers.map((sub) => (
                  <tr key={sub.id} className="hover:bg-[#F8FAFC]">
                    <td className="py-3 px-4 font-medium text-[#0e1d2a]">
                      {sub.email}
                    </td>
                    <td className="py-3 px-4 uppercase font-mono text-[12px] text-[#475569]">
                      {sub.lang}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => toggleSubscriberActive(sub.id)}
                        className={`text-[12.5px] font-medium hover:underline cursor-pointer ${
                          sub.active ? 'text-[#C74634]' : 'text-[#15803D]'
                        }`}
                      >
                        {sub.active ? 'Mới yêu cầu' : 'Đã chăm sóc'}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right text-[12px] text-[#64748B] tabular-nums">
                      {formatDateTime(sub.createdAt)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteSubscriber(sub.id);
                          onNotify('Đã xóa email khỏi danh sách yêu cầu Hồ sơ Năng lực.');
                        }}
                        className="p-1.5 text-[#64748B] hover:text-[#C74634] cursor-pointer"
                        aria-label="Xóa email"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};
