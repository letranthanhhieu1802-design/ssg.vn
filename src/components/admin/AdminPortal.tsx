import React, { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Check,
  ExternalLink,
  FileText,
  Inbox,
  Layers,
  LayoutDashboard,
  LayoutTemplate,
  Lock,
  LogOut,
  Menu,
  Settings,
  X,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { SsgLogo } from '../SsgBrandElements';
import { AdminOverview, AdminSectionId } from './AdminOverview';
import { AdminHomeEditor } from './AdminHomeEditor';
import { AdminCaseStudiesEditor } from './AdminCaseStudiesEditor';
import { AdminCatalogEditor } from './AdminCatalogEditor';
import { AdminCompanyEditor } from './AdminCompanyEditor';
import { AdminLeadsInbox } from './AdminLeadsInbox';
import { AdminSettingsView } from './AdminSettingsView';

interface AdminPortalProps {
  onExitToWebsite: () => void;
}

const SECTION_META: Record<
  AdminSectionId,
  { label: string; icon: React.ElementType }
> = {
  overview: { label: 'Tổng quan', icon: LayoutDashboard },
  home: { label: 'Trang chủ & Hero', icon: LayoutTemplate },
  'case-studies': { label: 'Case Study', icon: FileText },
  catalog: { label: 'Dịch vụ & Giải pháp', icon: Layers },
  company: { label: 'Hồ sơ & Liên hệ', icon: Building2 },
  leads: { label: 'Hộp thư Leads', icon: Inbox },
  settings: { label: 'Cấu hình & Server', icon: Settings },
};

export const AdminPortal: React.FC<AdminPortalProps> = ({
  onExitToWebsite,
}) => {
  const { dataset, session, signIn, signOut, exportJsonSnapshot } = useCms();

  const [activeSection, setActiveSection] =
    useState<AdminSectionId>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [caseCreateSignal, setCaseCreateSignal] = useState(0);

  // Portal Access Gate state
  const [loginEmail, setLoginEmail] = useState('admin@ssg.vn');
  const [loginName, setLoginName] = useState('Quản trị viên SSG');
  const [loginRole, setLoginRole] = useState<'admin' | 'editor'>('admin');

  const notify = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3400);
  };

  const handleExportSnapshot = () => {
    const json = exportJsonSnapshot();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ssg-cms-snapshot-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    notify('Đã tải xuống file sao lưu dữ liệu JSON.');
  };

  const newLeadsCount = dataset.leads.filter((l) => l.status === 'new').length;

  // =========================================================================
  // INTERNAL PORTAL SIGN-IN SCREEN (Ready for Company SSO / JWT API)
  // =========================================================================
  if (!session) {
    return (
      <div className="min-h-screen bg-[#0e1d2a] flex flex-col justify-between px-5 py-8">
        <div className="max-w-6xl w-full mx-auto flex items-center justify-between">
          <SsgLogo variant="negative" height={30} />
          <button
            type="button"
            onClick={onExitToWebsite}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#B8C7D6] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại Website ssg.vn</span>
          </button>
        </div>

        <div className="max-w-md w-full mx-auto bg-white border border-[#E2E8F0] p-7 sm:p-9 my-10">
          <div className="flex items-center gap-2 text-[#007B94] text-[12px] font-semibold uppercase tracking-[0.1em] mb-2">
            <Lock className="w-3.5 h-3.5" />
            <span>SSG Content Portal</span>
          </div>
          <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0e1d2a]">
            Đăng nhập Quản trị Website
          </h1>
          <p className="text-[13.5px] text-[#5C646E] mt-1.5 leading-relaxed">
            Phiên làm việc cục bộ dùng để rà soát và điều chỉnh nội dung website. Khi kết nối máy chủ công ty, màn hình này sẽ xác thực qua tài khoản SSO / JWT nội bộ của SSG.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!loginEmail.trim()) return;
              signIn(loginEmail, loginName, loginRole);
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                Email công vụ SSG
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full h-10 px-3.5 text-[14px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                Tên hiển thị trong Nhật ký chỉnh sửa
              </label>
              <input
                type="text"
                required
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                className="w-full h-10 px-3.5 text-[14px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                Vai trò truy cập
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'admin', label: 'Quản trị viên (Admin)' },
                    { id: 'editor', label: 'Biên tập viên (Editor)' },
                  ] as const
                ).map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setLoginRole(r.id)}
                    className={`h-10 px-3 text-[13px] font-medium border transition-colors cursor-pointer ${
                      loginRole === r.id
                        ? 'border-[#007B94] bg-[#EEF7FA] text-[#0e1d2a]'
                        : 'border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0e1d2a]'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-11 mt-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
            >
              Truy cập Portal Quản trị
            </button>
          </form>
        </div>

        <div className="text-center text-[12px] text-[#7E93AA]">
          Công ty Cổ phần Giải pháp Quản lý SSG · Hệ thống Quản trị Nội dung Song ngữ (VI / EN)
        </div>
      </div>
    );
  }

  // =========================================================================
  // MAIN PORTAL SHELL (256px SIDEBAR + TOP BREADCRUMB BAR + WORKSPACE)
  // =========================================================================
  const navOrder: AdminSectionId[] = [
    'overview',
    'home',
    'case-studies',
    'catalog',
    'company',
    'leads',
    'settings',
  ];

  const renderSidebarNav = () => (
    <div className="flex flex-col h-full">
      <div className="h-14 px-5 flex items-center justify-between border-b border-white/10 shrink-0">
        <button
          type="button"
          onClick={() => {
            setActiveSection('overview');
            setMobileNavOpen(false);
          }}
          className="cursor-pointer"
          aria-label="SSG Portal Home"
        >
          <SsgLogo variant="negative" height={24} />
        </button>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="lg:hidden p-1.5 text-white/75 hover:text-white cursor-pointer"
          aria-label="Đóng menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navOrder.map((id) => {
          const item = SECTION_META[id];
          const Icon = item.icon;
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setActiveSection(id);
                setMobileNavOpen(false);
              }}
              className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-[13.5px] transition-colors cursor-pointer ${
                isActive
                  ? 'bg-white/12 text-white font-semibold'
                  : 'text-[#B8C7D6] hover:text-white hover:bg-white/[0.06] font-normal'
              }`}
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-[#70CDDD]' : 'text-[#7E93AA]'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </span>
              {id === 'leads' && newLeadsCount > 0 && (
                <span className="text-[11.5px] font-mono font-semibold text-[#70CDDD] tabular-nums">
                  {newLeadsCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Account Footer */}
      <div className="p-4 border-t border-white/10 space-y-3 shrink-0">
        <div className="min-w-0">
          <div className="text-[13px] font-medium text-white truncate">
            {session.name}
          </div>
          <div className="text-[11.5px] text-[#8EA4BA] truncate">
            {session.email} · {session.role === 'admin' ? 'Admin' : 'Editor'}
          </div>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="w-full inline-flex items-center justify-center gap-2 h-8 text-[12px] font-medium text-[#D5E1EC] bg-white/[0.06] hover:bg-white/12 transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Đăng xuất phiên</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F9FB] text-[#0e1d2a] flex">
      {/* Desktop Fixed Sidebar (256px) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-[#0e1d2a] text-white z-30">
        {renderSidebarNav()}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileNavOpen(false)}
            className="fixed inset-0 bg-[#0e1d2a]/60"
          />
          <aside className="relative w-64 max-w-[82vw] bg-[#0e1d2a] text-white z-10 flex flex-col">
            {renderSidebarNav()}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Contextual Top Bar (Breadcrumb Left + Primary Actions Right) */}
        <header className="sticky top-0 z-20 h-14 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-1.5 -ml-1.5 text-[#334155] hover:text-[#0e1d2a] cursor-pointer"
              aria-label="Mở menu quản trị"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-[13px] min-w-0">
              <button
                type="button"
                onClick={() => setActiveSection('overview')}
                className="text-[#64748B] hover:text-[#0e1d2a] cursor-pointer whitespace-nowrap"
              >
                SSG Portal
              </button>
              <span className="text-[#CBD5E1]" aria-hidden="true">
                /
              </span>
              <span className="font-semibold text-[#0e1d2a] truncate">
                {SECTION_META[activeSection].label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onExitToWebsite}
              className="inline-flex items-center gap-1.5 h-8 px-3.5 text-[12.5px] font-semibold text-white bg-[#0e1d2a] hover:bg-[#14233a] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Xem Website</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#70CDDD]" />
            </button>
          </div>
        </header>

        {/* Workspace Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {activeSection === 'overview' && (
            <AdminOverview
              onSelectSection={setActiveSection}
              onQuickCreateCaseStudy={() => {
                setActiveSection('case-studies');
                setCaseCreateSignal((n) => n + 1);
              }}
              onExportSnapshot={handleExportSnapshot}
            />
          )}

          {activeSection === 'home' && <AdminHomeEditor onNotify={notify} />}

          {activeSection === 'case-studies' && (
            <AdminCaseStudiesEditor
              autoCreateSignal={caseCreateSignal}
              onNotify={notify}
            />
          )}

          {activeSection === 'catalog' && (
            <AdminCatalogEditor onNotify={notify} />
          )}

          {activeSection === 'company' && (
            <AdminCompanyEditor onNotify={notify} />
          )}

          {activeSection === 'leads' && <AdminLeadsInbox onNotify={notify} />}

          {activeSection === 'settings' && (
            <AdminSettingsView
              onNotify={notify}
              onExportSnapshot={handleExportSnapshot}
            />
          )}
        </main>
      </div>

      {/* Crisp Floating Save Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 bg-[#0e1d2a] text-white border border-[#70CDDD]/40 px-4 py-3 shadow-lg flex items-center gap-2.5 text-[13px]"
        >
          <Check className="w-4 h-4 text-[#00FFFF] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
