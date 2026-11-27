import React, { useEffect, useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { AboutTab, Language } from '../../data/translations';

type CompanyEditorTab = 'offices' | 'about';

interface AdminCompanyEditorProps {
  onNotify: (message: string) => void;
}

export const AdminCompanyEditor: React.FC<AdminCompanyEditorProps> = ({
  onNotify,
}) => {
  const { dataset, updateContent } = useCms();

  const [activeTab, setActiveTab] = useState<CompanyEditorTab>('offices');
  const [editLang, setEditLang] = useState<Language>('vi');

  const DEFAULT_PROFILE_PDF = '/assets/aistudio/SSG_Profile_9694e57a.pdf';

  const [contactDraft, setContactDraft] = useState(() => ({
    vi: {
      contactPage: JSON.parse(JSON.stringify(dataset.content.vi.contactPage)),
      copyright: dataset.content.vi.footer.copyright,
      companyProfilePdfUrl:
        dataset.content.vi.footer.companyProfilePdfUrl || DEFAULT_PROFILE_PDF,
    },
    en: {
      contactPage: JSON.parse(JSON.stringify(dataset.content.en.contactPage)),
      copyright: dataset.content.en.footer.copyright,
      companyProfilePdfUrl:
        dataset.content.en.footer.companyProfilePdfUrl || DEFAULT_PROFILE_PDF,
    },
  }));

  const [aboutTabsDraft, setAboutTabsDraft] = useState<
    Record<Language, AboutTab[]>
  >(() => ({
    vi: JSON.parse(JSON.stringify(dataset.content.vi.aboutPage.tabs)),
    en: JSON.parse(JSON.stringify(dataset.content.en.aboutPage.tabs)),
  }));
  const [selectedAboutIdx, setSelectedAboutIdx] = useState(0);

  useEffect(() => {
    setContactDraft({
      vi: {
        contactPage: JSON.parse(JSON.stringify(dataset.content.vi.contactPage)),
        copyright: dataset.content.vi.footer.copyright,
        companyProfilePdfUrl:
          dataset.content.vi.footer.companyProfilePdfUrl || DEFAULT_PROFILE_PDF,
      },
      en: {
        contactPage: JSON.parse(JSON.stringify(dataset.content.en.contactPage)),
        copyright: dataset.content.en.footer.copyright,
        companyProfilePdfUrl:
          dataset.content.en.footer.companyProfilePdfUrl || DEFAULT_PROFILE_PDF,
      },
    });
    setAboutTabsDraft({
      vi: JSON.parse(JSON.stringify(dataset.content.vi.aboutPage.tabs)),
      en: JSON.parse(JSON.stringify(dataset.content.en.aboutPage.tabs)),
    });
  }, [dataset.updatedAt]);

  const currentContact = contactDraft[editLang].contactPage;
  const activeAboutTab =
    aboutTabsDraft[editLang][selectedAboutIdx] || aboutTabsDraft[editLang][0];

  const handleSaveOffices = async () => {
    await updateContent(
      (prev) => ({
        vi: {
          ...prev.vi,
          contactPage: contactDraft.vi.contactPage,
          footer: {
            ...prev.vi.footer,
            copyright: contactDraft.vi.copyright,
            companyProfilePdfUrl: contactDraft.vi.companyProfilePdfUrl.trim(),
          },
        },
        en: {
          ...prev.en,
          contactPage: contactDraft.en.contactPage,
          footer: {
            ...prev.en.footer,
            copyright: contactDraft.en.copyright,
            companyProfilePdfUrl: contactDraft.en.companyProfilePdfUrl.trim(),
          },
        },
      }),
      'Cập nhật thông tin văn phòng, liên hệ và Hồ sơ Năng lực PDF',
      'Công ty & Liên hệ'
    );
    onNotify('Đã lưu thông tin Văn phòng, Liên hệ & Hồ sơ Năng lực (Footer).');
  };

  const handleSaveAboutTabs = async () => {
    await updateContent(
      (prev) => ({
        vi: {
          ...prev.vi,
          aboutPage: { ...prev.vi.aboutPage, tabs: aboutTabsDraft.vi },
        },
        en: {
          ...prev.en,
          aboutPage: { ...prev.en.aboutPage, tabs: aboutTabsDraft.en },
        },
      }),
      'Cập nhật nội dung Hồ sơ công ty & Cột mốc phát triển',
      'Về SSG'
    );
    onNotify('Đã lưu nội dung trang Về SSG & Cột mốc phát triển.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0e1d2a]">
            Hồ sơ Công ty & Thông tin Liên hệ
          </h1>
          <p className="text-[13.5px] text-[#5C646E] mt-0.5">
            Quản lý địa chỉ văn phòng TP.HCM / Hà Nội, thông tin pháp lý, lịch sử phát triển và giới thiệu SSG.
          </p>
        </div>

        <div className="inline-flex items-center p-1 bg-[#E2E8F0]/70 self-start">
          {(['vi', 'en'] as Language[]).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setEditLang(l)}
              className={`px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                editLang === l
                  ? 'bg-white text-[#0e1d2a] shadow-xs'
                  : 'text-[#475569] hover:text-[#0e1d2a]'
              }`}
            >
              {l === 'vi' ? 'Tiếng Việt (VI)' : 'English (EN)'}
            </button>
          ))}
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap items-center gap-1 border-b border-[#E2E8F0]">
        {[
          { id: 'offices' as CompanyEditorTab, label: 'Văn phòng, Liên hệ & Footer' },
          {
            id: 'about' as CompanyEditorTab,
            label: `Hồ sơ & Cột mốc phát triển (${aboutTabsDraft.vi.length})`,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 text-[13.5px] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? 'border-[#007B94] text-[#0e1d2a] font-semibold'
                : 'border-transparent text-[#64748B] hover:text-[#0e1d2a]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OFFICES & LEGAL */}
      {activeTab === 'offices' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* HCM Office */}
            <div className="bg-white border border-[#E2E8F0] p-6 space-y-4">
              <div className="text-[13px] font-semibold text-[#007B94] border-b border-[#F1F5F9] pb-2">
                01. Trụ sở chính TP. Hồ Chí Minh ({editLang.toUpperCase()})
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                  Tên văn phòng
                </label>
                <input
                  type="text"
                  value={currentContact.hcmOffice.name}
                  onChange={(e) => {
                    const val = e.target.value;
                    setContactDraft((prev) => ({
                      ...prev,
                      [editLang]: {
                        ...prev[editLang],
                        contactPage: {
                          ...prev[editLang].contactPage,
                          hcmOffice: {
                            ...prev[editLang].contactPage.hcmOffice,
                            name: val,
                          },
                        },
                      },
                    }));
                  }}
                  className="w-full px-3 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                  Địa chỉ
                </label>
                <textarea
                  rows={2}
                  value={currentContact.hcmOffice.address}
                  onChange={(e) => {
                    const val = e.target.value;
                    setContactDraft((prev) => ({
                      ...prev,
                      [editLang]: {
                        ...prev[editLang],
                        contactPage: {
                          ...prev[editLang].contactPage,
                          hcmOffice: {
                            ...prev[editLang].contactPage.hcmOffice,
                            address: val,
                          },
                        },
                      },
                    }));
                  }}
                  className="w-full px-3 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden resize-none"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                    Số điện thoại
                  </label>
                  <input
                    type="text"
                    value={currentContact.hcmOffice.phone}
                    onChange={(e) => {
                      const val = e.target.value;
                      setContactDraft((prev) => ({
                        ...prev,
                        [editLang]: {
                          ...prev[editLang],
                          contactPage: {
                            ...prev[editLang].contactPage,
                            hcmOffice: {
                              ...prev[editLang].contactPage.hcmOffice,
                              phone: val,
                            },
                          },
                        },
                      }));
                    }}
                    className="w-full px-3 py-2 text-[13.5px] tabular-nums border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                    Email liên hệ
                  </label>
                  <input
                    type="email"
                    value={currentContact.hcmOffice.email}
                    onChange={(e) => {
                      const val = e.target.value;
                      setContactDraft((prev) => ({
                        ...prev,
                        [editLang]: {
                          ...prev[editLang],
                          contactPage: {
                            ...prev[editLang].contactPage,
                            hcmOffice: {
                              ...prev[editLang].contactPage.hcmOffice,
                              email: val,
                            },
                          },
                        },
                      }));
                    }}
                    className="w-full px-3 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                  />
                </div>
              </div>
            </div>

            {/* Hanoi Office */}
            <div className="bg-white border border-[#E2E8F0] p-6 space-y-4">
              <div className="text-[13px] font-semibold text-[#007B94] border-b border-[#F1F5F9] pb-2">
                02. Văn phòng Hà Nội ({editLang.toUpperCase()})
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                  Tên văn phòng
                </label>
                <input
                  type="text"
                  value={currentContact.hnOffice.name}
                  onChange={(e) => {
                    const val = e.target.value;
                    setContactDraft((prev) => ({
                      ...prev,
                      [editLang]: {
                        ...prev[editLang],
                        contactPage: {
                          ...prev[editLang].contactPage,
                          hnOffice: {
                            ...prev[editLang].contactPage.hnOffice,
                            name: val,
                          },
                        },
                      },
                    }));
                  }}
                  className="w-full px-3 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                  Địa chỉ
                </label>
                <textarea
                  rows={2}
                  value={currentContact.hnOffice.address}
                  onChange={(e) => {
                    const val = e.target.value;
                    setContactDraft((prev) => ({
                      ...prev,
                      [editLang]: {
                        ...prev[editLang],
                        contactPage: {
                          ...prev[editLang].contactPage,
                          hnOffice: {
                            ...prev[editLang].contactPage.hnOffice,
                            address: val,
                          },
                        },
                      },
                    }));
                  }}
                  className="w-full px-3 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden resize-none"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                    Số điện thoại
                  </label>
                  <input
                    type="text"
                    value={currentContact.hnOffice.phone}
                    onChange={(e) => {
                      const val = e.target.value;
                      setContactDraft((prev) => ({
                        ...prev,
                        [editLang]: {
                          ...prev[editLang],
                          contactPage: {
                            ...prev[editLang].contactPage,
                            hnOffice: {
                              ...prev[editLang].contactPage.hnOffice,
                              phone: val,
                            },
                          },
                        },
                      }));
                    }}
                    className="w-full px-3 py-2 text-[13.5px] tabular-nums border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                    Email liên hệ
                  </label>
                  <input
                    type="email"
                    value={currentContact.hnOffice.email}
                    onChange={(e) => {
                      const val = e.target.value;
                      setContactDraft((prev) => ({
                        ...prev,
                        [editLang]: {
                          ...prev[editLang],
                          contactPage: {
                            ...prev[editLang].contactPage,
                            hnOffice: {
                              ...prev[editLang].contactPage.hnOffice,
                              email: val,
                            },
                          },
                        },
                      }));
                    }}
                    className="w-full px-3 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Working Hours & Copyright */}
          <div className="bg-white border border-[#E2E8F0] p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                  Giờ làm việc ({editLang.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={currentContact.workingHoursValue}
                  onChange={(e) => {
                    const val = e.target.value;
                    setContactDraft((prev) => ({
                      ...prev,
                      [editLang]: {
                        ...prev[editLang],
                        contactPage: {
                          ...prev[editLang].contactPage,
                          workingHoursValue: val,
                        },
                      },
                    }));
                  }}
                  className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                  Bản quyền Footer (Copyright · {editLang.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={contactDraft[editLang].copyright}
                  onChange={(e) => {
                    const val = e.target.value;
                    setContactDraft((prev) => ({
                      ...prev,
                      [editLang]: {
                        ...prev[editLang],
                        copyright: val,
                      },
                    }));
                  }}
                  className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                />
              </div>
            </div>

            <div className="pt-2">
              <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                Đường dẫn File PDF Hồ sơ Năng lực ({editLang.toUpperCase()})
              </label>
              <input
                type="text"
                placeholder="/assets/ssg-company-profile.pdf"
                value={contactDraft[editLang].companyProfilePdfUrl}
                onChange={(e) => {
                  const val = e.target.value;
                  setContactDraft((prev) => ({
                    ...prev,
                    [editLang]: {
                      ...prev[editLang],
                      companyProfilePdfUrl: val,
                    },
                  }));
                }}
                className="w-full px-3.5 py-2 text-[13px] font-mono border border-[#CBD5E1] placeholder:text-[#94A3B8] focus:border-[#007B94] focus:outline-hidden"
              />
              <p className="text-[11.5px] text-[#64748B] mt-1">
                Khách hàng nhập email tại Footer sẽ tự động tải file PDF này về thiết bị (kèm nút tải lại dự phòng).
              </p>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] flex justify-end">
              <button
                type="button"
                onClick={handleSaveOffices}
                className="inline-flex items-center gap-2 h-9 px-5 text-[13px] font-semibold text-white bg-[#C74634] hover:bg-[#A93828] cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Lưu Thông tin Văn phòng & Liên hệ</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ABOUT TABS & MILESTONES */}
      {activeTab === 'about' && activeAboutTab && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 bg-white border border-[#E2E8F0] divide-y divide-[#F1F5F9]">
            {aboutTabsDraft[editLang].map((tab, idx) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedAboutIdx(idx)}
                className={`w-full p-3.5 text-left transition-colors cursor-pointer ${
                  idx === selectedAboutIdx
                    ? 'bg-[#EEF7FA] text-[#0e1d2a]'
                    : 'hover:bg-[#F8FAFC] text-[#334155]'
                }`}
              >
                <div className="text-[11px] font-mono text-[#007B94]">
                  TAB 0{idx + 1} · {tab.id}
                </div>
                <div className="text-[13.5px] font-medium mt-0.5">
                  {tab.title}
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 bg-white border border-[#E2E8F0] p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                  Nhãn Tab ({editLang.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={activeAboutTab.title}
                  onChange={(e) => {
                    const val = e.target.value;
                    setAboutTabsDraft((prev) => ({
                      ...prev,
                      [editLang]: prev[editLang].map((t, i) =>
                        i === selectedAboutIdx ? { ...t, title: val } : t
                      ),
                    }));
                  }}
                  className="w-full px-3 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                  Tiêu đề mục (Heading)
                </label>
                <input
                  type="text"
                  value={activeAboutTab.heading}
                  onChange={(e) => {
                    const val = e.target.value;
                    setAboutTabsDraft((prev) => ({
                      ...prev,
                      [editLang]: prev[editLang].map((t, i) =>
                        i === selectedAboutIdx ? { ...t, heading: val } : t
                      ),
                    }));
                  }}
                  className="w-full px-3 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                Các đoạn nội dung chính (mỗi dòng 1 ý)
              </label>
              <textarea
                rows={4}
                value={activeAboutTab.paragraphs.join('\n')}
                onChange={(e) => {
                  const lines = e.target.value
                    .split('\n')
                    .filter((l) => l.trim());
                  setAboutTabsDraft((prev) => ({
                    ...prev,
                    [editLang]: prev[editLang].map((t, i) =>
                      i === selectedAboutIdx ? { ...t, paragraphs: lines } : t
                    ),
                  }));
                }}
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            {/* Structured Items / Milestones */}
            <div className="pt-3 border-t border-[#F1F5F9] space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-[12.5px] font-semibold text-[#0e1d2a]">
                  {activeAboutTab.id === 'milestones'
                    ? 'Các cột mốc phát triển (2007 — Nay)'
                    : 'Các điểm nổi bật có cấu trúc'}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setAboutTabsDraft((prev) => ({
                      ...prev,
                      [editLang]: prev[editLang].map((t, i) =>
                        i === selectedAboutIdx
                          ? {
                              ...t,
                              structuredItems: [
                                ...(t.structuredItems || []),
                                {
                                  label:
                                    activeAboutTab.id === 'milestones'
                                      ? '2026'
                                      : '04',
                                  title: 'Mục mới',
                                  description: 'Mô tả ngắn gọn nội dung mục mới.',
                                },
                              ],
                            }
                          : t
                      ),
                    }))
                  }
                  className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#007B94] hover:underline cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm mục</span>
                </button>
              </div>

              {(activeAboutTab.structuredItems || []).map((item, sIdx) => (
                <div
                  key={sIdx}
                  className="p-3.5 border border-[#E2E8F0] bg-[#FAFBFD] space-y-2"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                    <input
                      type="text"
                      value={item.label}
                      onChange={(e) => {
                        const val = e.target.value;
                        setAboutTabsDraft((prev) => ({
                          ...prev,
                          [editLang]: prev[editLang].map((t, i) =>
                            i === selectedAboutIdx
                              ? {
                                  ...t,
                                  structuredItems: (t.structuredItems || []).map(
                                    (si, j) =>
                                      j === sIdx ? { ...si, label: val } : si
                                  ),
                                }
                              : t
                          ),
                        }));
                      }}
                      className="sm:col-span-3 px-2.5 py-1.5 text-[12.5px] font-semibold tabular-nums bg-white border border-[#CBD5E1]"
                    />
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        setAboutTabsDraft((prev) => ({
                          ...prev,
                          [editLang]: prev[editLang].map((t, i) =>
                            i === selectedAboutIdx
                              ? {
                                  ...t,
                                  structuredItems: (t.structuredItems || []).map(
                                    (si, j) =>
                                      j === sIdx ? { ...si, title: val } : si
                                  ),
                                }
                              : t
                          ),
                        }));
                      }}
                      className="sm:col-span-8 px-2.5 py-1.5 text-[13px] font-medium bg-white border border-[#CBD5E1]"
                    />
                    <div className="sm:col-span-1 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          setAboutTabsDraft((prev) => ({
                            ...prev,
                            [editLang]: prev[editLang].map((t, i) =>
                              i === selectedAboutIdx
                                ? {
                                    ...t,
                                    structuredItems: (
                                      t.structuredItems || []
                                    ).filter((_, j) => j !== sIdx),
                                  }
                                : t
                            ),
                          }))
                        }
                        className="p-1 text-[#64748B] hover:text-[#C74634] cursor-pointer"
                        aria-label="Xóa mục"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    value={item.description}
                    onChange={(e) => {
                      const val = e.target.value;
                      setAboutTabsDraft((prev) => ({
                        ...prev,
                        [editLang]: prev[editLang].map((t, i) =>
                          i === selectedAboutIdx
                            ? {
                                ...t,
                                structuredItems: (t.structuredItems || []).map(
                                  (si, j) =>
                                    j === sIdx
                                      ? { ...si, description: val }
                                      : si
                                ),
                              }
                            : t
                        ),
                      }));
                    }}
                    className="w-full px-2.5 py-1.5 text-[12.5px] bg-white border border-[#CBD5E1] resize-none"
                  />
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] flex justify-end">
              <button
                type="button"
                onClick={handleSaveAboutTabs}
                className="inline-flex items-center gap-2 h-9 px-5 text-[13px] font-semibold text-white bg-[#C74634] hover:bg-[#A93828] cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Lưu Hồ sơ & Cột mốc</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
