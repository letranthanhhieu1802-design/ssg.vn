import React, { useRef, useState } from 'react';
import {
  Check,
  Database,
  Download,
  RotateCcw,
  Save,
  Server,
  Upload,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { SelfHostedServerConfig } from '../../services/cmsTypes';

interface AdminSettingsViewProps {
  onNotify: (message: string) => void;
  onExportSnapshot: () => void;
}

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

export const AdminSettingsView: React.FC<AdminSettingsViewProps> = ({
  onNotify,
  onExportSnapshot,
}) => {
  const {
    dataset,
    serverConfig,
    updateServerConfig,
    importJsonSnapshot,
    resetAllToDefault,
  } = useCms();

  const [configDraft, setConfigDraft] =
    useState<SelfHostedServerConfig>(serverConfig);
  const [importError, setImportError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    const text = await file.text();
    const res = await importJsonSnapshot(text);
    if (res.ok) {
      onNotify('Đã nhập dữ liệu CMS thành công từ file JSON.');
    } else {
      setImportError(res.error || 'File JSON không hợp lệ.');
    }
    e.target.value = '';
  };

  const handleSaveServerConfig = () => {
    updateServerConfig(configDraft);
    onNotify(
      configDraft.mode === 'api'
        ? 'Đã lưu cấu hình kết nối REST API Server nội bộ.'
        : 'Đã chuyển về chế độ lưu trữ trình duyệt cục bộ.'
    );
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[#E2E8F0] pb-4">
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0e1d2a]">
          Cấu hình Hệ thống & Kết nối Server Nội bộ
        </h1>
        <p className="text-[13.5px] text-[#5C646E] mt-0.5">
          Sao lưu / di chuyển dữ liệu JSON và chuẩn bị kết nối tới cơ sở dữ liệu tự vận hành tại máy chủ công ty SSG.
        </p>
      </div>

      {/* 1. Self-Hosted Company Server Integration */}
      <div className="bg-white border border-[#E2E8F0] p-6 space-y-5">
        <div className="flex items-start gap-3">
          <Server className="w-5 h-5 text-[#007B94] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-[16px] font-semibold text-[#0e1d2a]">
              Kết nối Database / API Server riêng tại công ty
            </h2>
            <p className="text-[13px] text-[#5C646E] mt-0.5 leading-relaxed">
              Portal được thiết kế theo kiến trúc tách lớp lưu trữ (Storage Adapter). Hiện tại dữ liệu lưu tức thời trên trình duyệt để anh rà soát giao diện & quy trình; khi công ty dựng xong API Server (PostgreSQL / Oracle DB / SQL Server), chỉ cần điền URL API bên dưới là đồng bộ ngay mà không cần sửa giao diện.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-2">
          <div className="md:col-span-4">
            <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
              Chế độ lưu trữ dữ liệu
            </label>
            <select
              value={configDraft.mode}
              onChange={(e) =>
                setConfigDraft((prev) => ({
                  ...prev,
                  mode: e.target.value as 'local' | 'api',
                }))
              }
              className="w-full h-10 px-3 text-[13.5px] border border-[#CBD5E1] bg-white focus:border-[#007B94] focus:outline-hidden"
            >
              <option value="local">
                Trình duyệt cục bộ (Local Browser Cache)
              </option>
              <option value="api">
                Server nội bộ SSG (Self-Hosted REST API)
              </option>
            </select>
          </div>

          <div className="md:col-span-8">
            <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
              API Base URL (hoặc biến môi trường <code className="font-mono text-[11.5px]">VITE_CMS_API_URL</code>)
            </label>
            <input
              type="url"
              value={configDraft.apiBaseUrl}
              onChange={(e) =>
                setConfigDraft((prev) => ({
                  ...prev,
                  apiBaseUrl: e.target.value,
                }))
              }
              placeholder="https://cms-api.ssg.vn/api/v1"
              className="w-full h-10 px-3.5 text-[13.5px] font-mono border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
            />
          </div>
        </div>

        {/* REST API Contract Table for SSG IT Team */}
        <div className="border border-[#E2E8F0] overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B] font-semibold">
                <th className="py-2.5 px-4">Method & Endpoint</th>
                <th className="py-2.5 px-4">Mục đích tích hợp phía Server SSG</th>
                <th className="py-2.5 px-4">Xác thực</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              <tr>
                <td className="py-2.5 px-4 font-mono text-[#007B94]">
                  GET /snapshot
                </td>
                <td className="py-2.5 px-4 text-[#334155]">
                  Trả về toàn bộ dữ liệu nội dung website (VI / EN, Hero Slides, Case Studies)
                </td>
                <td className="py-2.5 px-4 text-[#64748B]">Public Read</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono text-[#007B94]">
                  PUT /snapshot
                </td>
                <td className="py-2.5 px-4 text-[#334155]">
                  Lưu cập nhật từ Portal quản trị vào Database công ty (PostgreSQL / Oracle DB)
                </td>
                <td className="py-2.5 px-4 text-[#334155] font-medium">
                  Bearer JWT / SSO
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-mono text-[#007B94]">
                  POST /leads · POST /subscribers
                </td>
                <td className="py-2.5 px-4 text-[#334155]">
                  Tiếp nhận form tư vấn RFP & yêu cầu Hồ sơ Năng lực (PDF) từ website
                </td>
                <td className="py-2.5 px-4 text-[#64748B]">Public Create + Rate-limit</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSaveServerConfig}
            className="inline-flex items-center gap-2 h-9 px-5 text-[13px] font-semibold text-white bg-[#0e1d2a] hover:bg-[#14233a] cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Lưu cấu hình kết nối</span>
          </button>
        </div>
      </div>

      {/* 2. Backup, Export / Import JSON & Reset */}
      <div className="bg-white border border-[#E2E8F0] p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Database className="w-5 h-5 text-[#007B94] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-[16px] font-semibold text-[#0e1d2a]">
              Sao lưu, Nhập dữ liệu JSON & Khôi phục bản gốc
            </h2>
            <p className="text-[13px] text-[#5C646E] mt-0.5">
              Xuất file JSON để nạp thẳng (seed) vào Database khi triển khai trên server nội bộ công ty, hoặc nhập lại bản sao lưu trước đó.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onExportSnapshot}
            className="inline-flex items-center gap-2 h-9 px-4 text-[13px] font-semibold text-white bg-[#007B94] hover:bg-[#00647A] cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Tải file JSON dữ liệu hiện tại</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleFileImport}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 h-9 px-4 text-[13px] font-medium text-[#0e1d2a] bg-white border border-[#CBD5E1] hover:border-[#0e1d2a] cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Nhập (Import) từ file JSON</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 h-9 px-4 text-[13px] font-medium text-[#C74634] bg-white border border-[#F5C2BC] hover:bg-[#FEF2F2] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Khôi phục dữ liệu gốc</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 bg-[#FEF2F2] border border-[#FECACA] px-3 py-1.5">
              <span className="text-[12.5px] text-[#991B1B] font-medium">
                Xác nhận đặt lại toàn bộ nội dung về mặc định?
              </span>
              <button
                type="button"
                onClick={async () => {
                  await resetAllToDefault();
                  setConfirmReset(false);
                  onNotify('Đã khôi phục toàn bộ dữ liệu website về bản chuẩn gốc.');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[12px] font-semibold text-white bg-[#C74634] hover:bg-[#A93828] cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Đồng ý</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1 text-[12px] font-medium text-[#475569] hover:text-[#0e1d2a] cursor-pointer"
              >
                Hủy
              </button>
            </div>
          )}
        </div>

        {importError && (
          <div className="p-3 bg-[#FEF2F2] border border-[#FECACA] text-[13px] text-[#991B1B]">
            {importError}
          </div>
        )}
      </div>

      {/* 3. Full Audit Activity Log */}
      <div className="bg-white border border-[#E2E8F0]">
        <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
          <h2 className="text-[15px] font-semibold text-[#0e1d2a]">
            Nhật ký Thay đổi Nội dung ({dataset.activityLog.length})
          </h2>
          <span className="text-[12px] text-[#64748B] tabular-nums">
            Cập nhật gần nhất: {formatDateTime(dataset.updatedAt)}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11.5px] font-semibold text-[#64748B]">
                <th className="py-2.5 px-4">Thời gian</th>
                <th className="py-2.5 px-4">Người thực hiện</th>
                <th className="py-2.5 px-4">Phân hệ</th>
                <th className="py-2.5 px-4">Nội dung thay đổi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {dataset.activityLog.map((entry) => (
                <tr key={entry.id}>
                  <td className="py-2.5 px-4 text-[12px] text-[#64748B] tabular-nums whitespace-nowrap">
                    {formatDateTime(entry.timestamp)}
                  </td>
                  <td className="py-2.5 px-4 font-medium text-[#0e1d2a] whitespace-nowrap">
                    {entry.actor}
                  </td>
                  <td className="py-2.5 px-4 text-[#007B94] whitespace-nowrap">
                    {entry.section}
                  </td>
                  <td className="py-2.5 px-4 text-[#334155]">{entry.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
