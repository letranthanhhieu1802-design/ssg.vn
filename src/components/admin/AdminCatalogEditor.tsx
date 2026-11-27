import React, { useEffect, useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import {
  IndustryRecord,
  Language,
  ServiceTab,
  SolutionTab,
} from '../../data/translations';

type CatalogTab = 'services' | 'solutions' | 'products' | 'industries';

interface AdminCatalogEditorProps {
  onNotify: (message: string) => void;
}

export const AdminCatalogEditor: React.FC<AdminCatalogEditorProps> = ({
  onNotify,
}) => {
  const { dataset, updateContent } = useCms();

  const [activeTab, setActiveTab] = useState<CatalogTab>('services');
  const [editLang, setEditLang] = useState<Language>('vi');

  const [servicesDraft, setServicesDraft] = useState<
    Record<Language, ServiceTab[]>
  >(() => ({
    vi: JSON.parse(JSON.stringify(dataset.content.vi.servicesPage.tabs)),
    en: JSON.parse(JSON.stringify(dataset.content.en.servicesPage.tabs)),
  }));
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);

  const [solutionsDraft, setSolutionsDraft] = useState<
    Record<Language, SolutionTab[]>
  >(() => ({
    vi: JSON.parse(JSON.stringify(dataset.content.vi.solutionsPage.tabs)),
    en: JSON.parse(JSON.stringify(dataset.content.en.solutionsPage.tabs)),
  }));
  const [selectedSolutionIdx, setSelectedSolutionIdx] = useState(0);

  const [productsDraft, setProductsDraft] = useState<
    Record<Language, { name: string; tag: string }[]>
  >(() => ({
    vi: JSON.parse(JSON.stringify(dataset.content.vi.home.ssgProducts)),
    en: JSON.parse(JSON.stringify(dataset.content.en.home.ssgProducts)),
  }));

  const [industriesDraft, setIndustriesDraft] = useState<
    Record<Language, IndustryRecord[]>
  >(() => ({
    vi: JSON.parse(JSON.stringify(dataset.content.vi.industriesPage.sectors)),
    en: JSON.parse(JSON.stringify(dataset.content.en.industriesPage.sectors)),
  }));
  const [selectedIndustryIdx, setSelectedIndustryIdx] = useState(0);

  useEffect(() => {
    setServicesDraft({
      vi: JSON.parse(JSON.stringify(dataset.content.vi.servicesPage.tabs)),
      en: JSON.parse(JSON.stringify(dataset.content.en.servicesPage.tabs)),
    });
    setSolutionsDraft({
      vi: JSON.parse(JSON.stringify(dataset.content.vi.solutionsPage.tabs)),
      en: JSON.parse(JSON.stringify(dataset.content.en.solutionsPage.tabs)),
    });
    setProductsDraft({
      vi: JSON.parse(JSON.stringify(dataset.content.vi.home.ssgProducts)),
      en: JSON.parse(JSON.stringify(dataset.content.en.home.ssgProducts)),
    });
    setIndustriesDraft({
      vi: JSON.parse(JSON.stringify(dataset.content.vi.industriesPage.sectors)),
      en: JSON.parse(JSON.stringify(dataset.content.en.industriesPage.sectors)),
    });
  }, [dataset.updatedAt]);

  const activeService =
    servicesDraft[editLang][selectedServiceIdx] || servicesDraft[editLang][0];
  const activeSolution =
    solutionsDraft[editLang][selectedSolutionIdx] ||
    solutionsDraft[editLang][0];
  const activeIndustry =
    industriesDraft[editLang][selectedIndustryIdx] ||
    industriesDraft[editLang][0];

  const handleSaveServices = async () => {
    await updateContent(
      (prev) => ({
        vi: {
          ...prev.vi,
          servicesPage: { ...prev.vi.servicesPage, tabs: servicesDraft.vi },
        },
        en: {
          ...prev.en,
          servicesPage: { ...prev.en.servicesPage, tabs: servicesDraft.en },
        },
      }),
      `Cập nhật danh mục ${servicesDraft.vi.length} Dịch vụ SSG`,
      'Danh mục · Dịch vụ'
    );
    onNotify('Đã lưu danh mục Dịch vụ lên website.');
  };

  const handleSaveSolutions = async () => {
    await updateContent(
      (prev) => ({
        vi: {
          ...prev.vi,
          solutionsPage: { ...prev.vi.solutionsPage, tabs: solutionsDraft.vi },
        },
        en: {
          ...prev.en,
          solutionsPage: { ...prev.en.solutionsPage, tabs: solutionsDraft.en },
        },
      }),
      `Cập nhật ${solutionsDraft.vi.length} Nhóm giải pháp`,
      'Danh mục · Giải pháp'
    );
    onNotify('Đã lưu danh mục Nhóm giải pháp.');
  };

  const handleSaveProducts = async () => {
    await updateContent(
      (prev) => ({
        vi: {
          ...prev.vi,
          home: { ...prev.vi.home, ssgProducts: productsDraft.vi },
          solutionsPage: {
            ...prev.vi.solutionsPage,
            ssgProducts: productsDraft.vi.map((p) => p.name),
          },
        },
        en: {
          ...prev.en,
          home: { ...prev.en.home, ssgProducts: productsDraft.en },
          solutionsPage: {
            ...prev.en.solutionsPage,
            ssgProducts: productsDraft.en.map((p) => p.name),
          },
        },
      }),
      `Cập nhật ${productsDraft.vi.length} Sản phẩm đóng gói SSG`,
      'Danh mục · Sản phẩm SSG'
    );
    onNotify('Đã lưu danh mục Sản phẩm đóng gói SSG.');
  };

  const handleSaveIndustries = async () => {
    await updateContent(
      (prev) => ({
        vi: {
          ...prev.vi,
          industriesPage: {
            ...prev.vi.industriesPage,
            sectors: industriesDraft.vi,
          },
        },
        en: {
          ...prev.en,
          industriesPage: {
            ...prev.en.industriesPage,
            sectors: industriesDraft.en,
          },
        },
      }),
      `Cập nhật ${industriesDraft.vi.length} Ngành nghề triển khai`,
      'Danh mục · Ngành nghề'
    );
    onNotify('Đã lưu danh mục Ngành nghề.');
  };

  return (
    <div className="space-y-6">
      {/* Header + Language Switch */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0e1d2a]">
            Dịch vụ, Giải pháp, Sản phẩm SSG & Ngành nghề
          </h1>
          <p className="text-[13.5px] text-[#5C646E] mt-0.5">
            Điều chỉnh nội dung chuyên môn của toàn bộ hệ sinh thái năng lực SSG song ngữ VI / EN.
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

      {/* Catalog Sub-tabs */}
      <div className="flex flex-wrap items-center gap-1 border-b border-[#E2E8F0]">
        {[
          { id: 'services' as CatalogTab, label: `Dịch vụ (${servicesDraft.vi.length})` },
          { id: 'solutions' as CatalogTab, label: `Nhóm Giải pháp (${solutionsDraft.vi.length})` },
          { id: 'products' as CatalogTab, label: `Sản phẩm SSG (${productsDraft.vi.length})` },
          { id: 'industries' as CatalogTab, label: `Ngành nghề (${industriesDraft.vi.length})` },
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

      {/* 1. SERVICES EDITOR */}
      {activeTab === 'services' && activeService && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 bg-white border border-[#E2E8F0] divide-y divide-[#F1F5F9]">
            {servicesDraft[editLang].map((srv, idx) => (
              <button
                key={srv.id}
                type="button"
                onClick={() => setSelectedServiceIdx(idx)}
                className={`w-full p-3.5 text-left transition-colors cursor-pointer ${
                  idx === selectedServiceIdx
                    ? 'bg-[#EEF7FA] text-[#0e1d2a]'
                    : 'hover:bg-[#F8FAFC] text-[#334155]'
                }`}
              >
                <div className="text-[11px] font-mono text-[#007B94] tabular-nums">
                  {srv.code}
                </div>
                <div className="text-[13.5px] font-medium mt-0.5">
                  {srv.title}
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 bg-white border border-[#E2E8F0] p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                  Tên dịch vụ ({editLang.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={activeService.title}
                  onChange={(e) => {
                    const val = e.target.value;
                    setServicesDraft((prev) => ({
                      ...prev,
                      [editLang]: prev[editLang].map((s, i) =>
                        i === selectedServiceIdx ? { ...s, title: val } : s
                      ),
                    }));
                  }}
                  className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                  Mã dịch vụ
                </label>
                <input
                  type="text"
                  value={activeService.code}
                  onChange={(e) => {
                    const val = e.target.value;
                    setServicesDraft((prev) => ({
                      ...prev,
                      [editLang]: prev[editLang].map((s, i) =>
                        i === selectedServiceIdx ? { ...s, code: val } : s
                      ),
                    }));
                  }}
                  className="w-full px-3.5 py-2 text-[13px] font-mono border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                Phụ đề ngắn (Subtitle)
              </label>
              <input
                type="text"
                value={activeService.subtitle}
                onChange={(e) => {
                  const val = e.target.value;
                  setServicesDraft((prev) => ({
                    ...prev,
                    [editLang]: prev[editLang].map((s, i) =>
                      i === selectedServiceIdx ? { ...s, subtitle: val } : s
                    ),
                  }));
                }}
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                Tổng quan dịch vụ (Overview)
              </label>
              <textarea
                rows={3}
                value={activeService.overview}
                onChange={(e) => {
                  const val = e.target.value;
                  setServicesDraft((prev) => ({
                    ...prev,
                    [editLang]: prev[editLang].map((s, i) =>
                      i === selectedServiceIdx ? { ...s, overview: val } : s
                    ),
                  }));
                }}
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                Mô hình triển khai (Engagement Model)
              </label>
              <input
                type="text"
                value={activeService.engagementModel}
                onChange={(e) => {
                  const val = e.target.value;
                  setServicesDraft((prev) => ({
                    ...prev,
                    [editLang]: prev[editLang].map((s, i) =>
                      i === selectedServiceIdx
                        ? { ...s, engagementModel: val }
                        : s
                    ),
                  }));
                }}
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                Sản phẩm bàn giao (Deliverables — mỗi dòng 1 mục)
              </label>
              <textarea
                rows={4}
                value={activeService.deliverables.join('\n')}
                onChange={(e) => {
                  const lines = e.target.value
                    .split('\n')
                    .filter((l) => l.trim());
                  setServicesDraft((prev) => ({
                    ...prev,
                    [editLang]: prev[editLang].map((s, i) =>
                      i === selectedServiceIdx
                        ? { ...s, deliverables: lines }
                        : s
                    ),
                  }));
                }}
                className="w-full px-3.5 py-2 text-[13px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            {/* Scope of work items */}
            <div className="pt-3 border-t border-[#F1F5F9] space-y-3">
              <div className="text-[12.5px] font-semibold text-[#0e1d2a]">
                Phạm vi công việc ({activeService.scopeOfWork.length} hạng mục)
              </div>
              {activeService.scopeOfWork.map((sc, scIdx) => (
                <div
                  key={scIdx}
                  className="p-3 border border-[#E2E8F0] bg-[#FAFBFD] space-y-2"
                >
                  <input
                    type="text"
                    value={sc.heading}
                    onChange={(e) => {
                      const val = e.target.value;
                      setServicesDraft((prev) => ({
                        ...prev,
                        [editLang]: prev[editLang].map((s, i) =>
                          i === selectedServiceIdx
                            ? {
                                ...s,
                                scopeOfWork: s.scopeOfWork.map((item, j) =>
                                  j === scIdx ? { ...item, heading: val } : item
                                ),
                              }
                            : s
                        ),
                      }));
                    }}
                    className="w-full px-3 py-1.5 text-[13px] font-medium bg-white border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                  />
                  <textarea
                    rows={2}
                    value={sc.detail}
                    onChange={(e) => {
                      const val = e.target.value;
                      setServicesDraft((prev) => ({
                        ...prev,
                        [editLang]: prev[editLang].map((s, i) =>
                          i === selectedServiceIdx
                            ? {
                                ...s,
                                scopeOfWork: s.scopeOfWork.map((item, j) =>
                                  j === scIdx ? { ...item, detail: val } : item
                                ),
                              }
                            : s
                        ),
                      }));
                    }}
                    className="w-full px-3 py-1.5 text-[12.5px] bg-white border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden resize-none"
                  />
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] flex justify-end">
              <button
                type="button"
                onClick={handleSaveServices}
                className="inline-flex items-center gap-2 h-9 px-5 text-[13px] font-semibold text-white bg-[#C74634] hover:bg-[#A93828] cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Lưu danh mục Dịch vụ</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. SOLUTIONS EDITOR */}
      {activeTab === 'solutions' && activeSolution && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 bg-white border border-[#E2E8F0] divide-y divide-[#F1F5F9]">
            {solutionsDraft[editLang].map((sol, idx) => (
              <button
                key={sol.id}
                type="button"
                onClick={() => setSelectedSolutionIdx(idx)}
                className={`w-full p-3.5 text-left transition-colors cursor-pointer ${
                  idx === selectedSolutionIdx
                    ? 'bg-[#EEF7FA] text-[#0e1d2a]'
                    : 'hover:bg-[#F8FAFC] text-[#334155]'
                }`}
              >
                <div className="text-[11px] font-mono text-[#007B94]">
                  {sol.code}
                </div>
                <div className="text-[13.5px] font-medium mt-0.5">
                  {sol.name}
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 bg-white border border-[#E2E8F0] p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                  Tên nhóm giải pháp ({editLang.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={activeSolution.name}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSolutionsDraft((prev) => ({
                      ...prev,
                      [editLang]: prev[editLang].map((s, i) =>
                        i === selectedSolutionIdx ? { ...s, name: val } : s
                      ),
                    }));
                  }}
                  className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                  Nền tảng công nghệ
                </label>
                <input
                  type="text"
                  value={activeSolution.platform}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSolutionsDraft((prev) => ({
                      ...prev,
                      [editLang]: prev[editLang].map((s, i) =>
                        i === selectedSolutionIdx ? { ...s, platform: val } : s
                      ),
                    }));
                  }}
                  className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                Mô tả tổng quan
              </label>
              <textarea
                rows={3}
                value={activeSolution.overview}
                onChange={(e) => {
                  const val = e.target.value;
                  setSolutionsDraft((prev) => ({
                    ...prev,
                    [editLang]: prev[editLang].map((s, i) =>
                      i === selectedSolutionIdx ? { ...s, overview: val } : s
                    ),
                  }));
                }}
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                Đối tượng doanh nghiệp phù hợp
              </label>
              <input
                type="text"
                value={activeSolution.targetEnterprises}
                onChange={(e) => {
                  const val = e.target.value;
                  setSolutionsDraft((prev) => ({
                    ...prev,
                    [editLang]: prev[editLang].map((s, i) =>
                      i === selectedSolutionIdx
                        ? { ...s, targetEnterprises: val }
                        : s
                    ),
                  }));
                }}
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            <div className="pt-3 border-t border-[#F1F5F9] space-y-3">
              <div className="text-[12.5px] font-semibold text-[#0e1d2a]">
                Các phân hệ chức năng ({activeSolution.functionalModules.length})
              </div>
              {activeSolution.functionalModules.map((mod, mIdx) => (
                <div
                  key={mIdx}
                  className="p-3 border border-[#E2E8F0] bg-[#FAFBFD] space-y-2"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={mod.code}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSolutionsDraft((prev) => ({
                          ...prev,
                          [editLang]: prev[editLang].map((s, i) =>
                            i === selectedSolutionIdx
                              ? {
                                  ...s,
                                  functionalModules: s.functionalModules.map(
                                    (fm, j) =>
                                      j === mIdx ? { ...fm, code: val } : fm
                                  ),
                                }
                              : s
                          ),
                        }));
                      }}
                      className="px-2.5 py-1.5 text-[12px] font-mono bg-white border border-[#CBD5E1]"
                    />
                    <input
                      type="text"
                      value={mod.name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSolutionsDraft((prev) => ({
                          ...prev,
                          [editLang]: prev[editLang].map((s, i) =>
                            i === selectedSolutionIdx
                              ? {
                                  ...s,
                                  functionalModules: s.functionalModules.map(
                                    (fm, j) =>
                                      j === mIdx ? { ...fm, name: val } : fm
                                  ),
                                }
                              : s
                          ),
                        }));
                      }}
                      className="sm:col-span-2 px-2.5 py-1.5 text-[13px] font-medium bg-white border border-[#CBD5E1]"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={mod.description}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSolutionsDraft((prev) => ({
                        ...prev,
                        [editLang]: prev[editLang].map((s, i) =>
                          i === selectedSolutionIdx
                            ? {
                                ...s,
                                functionalModules: s.functionalModules.map(
                                  (fm, j) =>
                                    j === mIdx
                                      ? { ...fm, description: val }
                                      : fm
                                ),
                              }
                            : s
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
                onClick={handleSaveSolutions}
                className="inline-flex items-center gap-2 h-9 px-5 text-[13px] font-semibold text-white bg-[#C74634] hover:bg-[#A93828] cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Lưu Nhóm Giải pháp</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. SSG PACKAGED PRODUCTS EDITOR */}
      {activeTab === 'products' && (
        <div className="bg-white border border-[#E2E8F0] p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="text-[13.5px] text-[#5C646E]">
              Danh sách sản phẩm phần mềm đóng gói do SSG tự phát triển ({editLang.toUpperCase()}).
            </div>
            <button
              type="button"
              onClick={() =>
                setProductsDraft((prev) => ({
                  vi: [
                    ...prev.vi,
                    { name: 'Sản phẩm SSG mới', tag: 'Giải pháp mở rộng ERP' },
                  ],
                  en: [
                    ...prev.en,
                    { name: 'New SSG Product', tag: 'Enterprise ERP Add-on' },
                  ],
                }))
              }
              className="inline-flex items-center gap-1.5 h-8 px-3 text-[12.5px] font-semibold text-[#007B94] border border-[#007B94] hover:bg-[#EEF7FA] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm sản phẩm</span>
            </button>
          </div>

          <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0]">
            {productsDraft[editLang].map((prod, idx) => (
              <div
                key={idx}
                className="p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
              >
                <div className="sm:col-span-1 text-[12px] font-mono text-[#007B94] tabular-nums">
                  0{idx + 1}
                </div>
                <div className="sm:col-span-5">
                  <input
                    type="text"
                    value={prod.name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setProductsDraft((prev) => ({
                        ...prev,
                        [editLang]: prev[editLang].map((p, i) =>
                          i === idx ? { ...p, name: val } : p
                        ),
                      }));
                    }}
                    className="w-full px-3 py-1.5 text-[13.5px] font-medium border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                  />
                </div>
                <div className="sm:col-span-5">
                  <input
                    type="text"
                    value={prod.tag}
                    onChange={(e) => {
                      const val = e.target.value;
                      setProductsDraft((prev) => ({
                        ...prev,
                        [editLang]: prev[editLang].map((p, i) =>
                          i === idx ? { ...p, tag: val } : p
                        ),
                      }));
                    }}
                    className="w-full px-3 py-1.5 text-[13px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                  />
                </div>
                <div className="sm:col-span-1 text-right">
                  <button
                    type="button"
                    onClick={() =>
                      setProductsDraft((prev) => ({
                        vi: prev.vi.filter((_, i) => i !== idx),
                        en: prev.en.filter((_, i) => i !== idx),
                      }))
                    }
                    className="p-1.5 text-[#64748B] hover:text-[#C74634] cursor-pointer"
                    aria-label="Xóa sản phẩm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={handleSaveProducts}
              className="inline-flex items-center gap-2 h-9 px-5 text-[13px] font-semibold text-white bg-[#C74634] hover:bg-[#A93828] cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Lưu Sản phẩm SSG</span>
            </button>
          </div>
        </div>
      )}

      {/* 4. INDUSTRIES EDITOR */}
      {activeTab === 'industries' && activeIndustry && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 bg-white border border-[#E2E8F0] divide-y divide-[#F1F5F9]">
            {industriesDraft[editLang].map((sec, idx) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSelectedIndustryIdx(idx)}
                className={`w-full p-3.5 text-left transition-colors cursor-pointer ${
                  idx === selectedIndustryIdx
                    ? 'bg-[#EEF7FA] text-[#0e1d2a]'
                    : 'hover:bg-[#F8FAFC] text-[#334155]'
                }`}
              >
                <div className="text-[11px] font-mono text-[#007B94]">
                  {sec.code}
                </div>
                <div className="text-[13.5px] font-medium mt-0.5">
                  {sec.name}
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 bg-white border border-[#E2E8F0] p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                  Tên ngành nghề ({editLang.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={activeIndustry.name}
                  onChange={(e) => {
                    const val = e.target.value;
                    setIndustriesDraft((prev) => ({
                      ...prev,
                      [editLang]: prev[editLang].map((s, i) =>
                        i === selectedIndustryIdx ? { ...s, name: val } : s
                      ),
                    }));
                  }}
                  className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                  Nền tảng triển khai
                </label>
                <input
                  type="text"
                  value={activeIndustry.platform}
                  onChange={(e) => {
                    const val = e.target.value;
                    setIndustriesDraft((prev) => ({
                      ...prev,
                      [editLang]: prev[editLang].map((s, i) =>
                        i === selectedIndustryIdx ? { ...s, platform: val } : s
                      ),
                    }));
                  }}
                  className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                Tóm tắt bài toán ngành
              </label>
              <textarea
                rows={3}
                value={activeIndustry.summary}
                onChange={(e) => {
                  const val = e.target.value;
                  setIndustriesDraft((prev) => ({
                    ...prev,
                    [editLang]: prev[editLang].map((s, i) =>
                      i === selectedIndustryIdx ? { ...s, summary: val } : s
                    ),
                  }));
                }}
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                Giá trị mang lại (Value Outcome)
              </label>
              <textarea
                rows={2}
                value={activeIndustry.valueOutcome}
                onChange={(e) => {
                  const val = e.target.value;
                  setIndustriesDraft((prev) => ({
                    ...prev,
                    [editLang]: prev[editLang].map((s, i) =>
                      i === selectedIndustryIdx
                        ? { ...s, valueOutcome: val }
                        : s
                    ),
                  }));
                }}
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                  Quy trình trọng tâm (mỗi dòng 1 mục)
                </label>
                <textarea
                  rows={4}
                  value={activeIndustry.coreProcesses.join('\n')}
                  onChange={(e) => {
                    const lines = e.target.value
                      .split('\n')
                      .filter((l) => l.trim());
                    setIndustriesDraft((prev) => ({
                      ...prev,
                      [editLang]: prev[editLang].map((s, i) =>
                        i === selectedIndustryIdx
                          ? { ...s, coreProcesses: lines }
                          : s
                      ),
                    }));
                  }}
                  className="w-full px-3 py-2 text-[13px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                  Phân hệ ứng dụng (mỗi dòng 1 mục)
                </label>
                <textarea
                  rows={4}
                  value={activeIndustry.oracleModulesUsed.join('\n')}
                  onChange={(e) => {
                    const lines = e.target.value
                      .split('\n')
                      .filter((l) => l.trim());
                    setIndustriesDraft((prev) => ({
                      ...prev,
                      [editLang]: prev[editLang].map((s, i) =>
                        i === selectedIndustryIdx
                          ? { ...s, oracleModulesUsed: lines }
                          : s
                      ),
                    }));
                  }}
                  className="w-full px-3 py-2 text-[13px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] flex justify-end">
              <button
                type="button"
                onClick={handleSaveIndustries}
                className="inline-flex items-center gap-2 h-9 px-5 text-[13px] font-semibold text-white bg-[#C74634] hover:bg-[#A93828] cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Lưu danh mục Ngành nghề</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
