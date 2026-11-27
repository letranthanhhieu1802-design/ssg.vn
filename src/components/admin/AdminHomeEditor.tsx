import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Plus,
  Save,
  Trash2,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { HeroSlideConfig } from '../../data/heroSlides';
import { ChallengeTopic, Language, PageId } from '../../data/translations';

type HomeEditorTab = 'hero' | 'metrics' | 'challenges' | 'cta';

const PAGE_TARGET_OPTIONS: { value: PageId; label: string }[] = [
  { value: 'solutions', label: 'Trang Giải pháp' },
  { value: 'services', label: 'Trang Dịch vụ' },
  { value: 'technology', label: 'Trang Công nghệ' },
  { value: 'case-studies', label: 'Trang Case Study' },
  { value: 'about', label: 'Trang Về SSG / Liên hệ' },
  { value: 'home', label: 'Trang chủ' },
];

interface AdminHomeEditorProps {
  onNotify: (message: string) => void;
}

export const AdminHomeEditor: React.FC<AdminHomeEditorProps> = ({
  onNotify,
}) => {
  const { dataset, updateHeroSlides, updateContent } = useCms();

  const [activeTab, setActiveTab] = useState<HomeEditorTab>('hero');
  const [editLang, setEditLang] = useState<Language>('vi');

  // Local draft state for Hero Slides
  const [slidesDraft, setSlidesDraft] = useState<
    Record<Language, HeroSlideConfig[]>
  >(() => JSON.parse(JSON.stringify(dataset.heroSlides)));
  const [selectedSlideIdx, setSelectedSlideIdx] = useState<number>(0);

  // Local draft state for Metrics, Challenges, Bottom Banner
  const [metricsDraft, setMetricsDraft] = useState(() => ({
    vi: JSON.parse(JSON.stringify(dataset.content.vi.home.companyHighlights)),
    en: JSON.parse(JSON.stringify(dataset.content.en.home.companyHighlights)),
  }));

  const [challengesDraft, setChallengesDraft] = useState<{
    vi: ChallengeTopic[];
    en: ChallengeTopic[];
  }>(() => ({
    vi: JSON.parse(JSON.stringify(dataset.content.vi.home.challenges)),
    en: JSON.parse(JSON.stringify(dataset.content.en.home.challenges)),
  }));

  const [ctaDraft, setCtaDraft] = useState(() => ({
    vi: {
      interactivePromptTitle: dataset.content.vi.home.interactivePromptTitle,
      interactivePromptCta: dataset.content.vi.home.interactivePromptCta,
      bottomBannerTitle: dataset.content.vi.home.bottomBannerTitle,
      bottomBannerDesc: dataset.content.vi.home.bottomBannerDesc,
      bottomBannerBtn: dataset.content.vi.home.bottomBannerBtn,
    },
    en: {
      interactivePromptTitle: dataset.content.en.home.interactivePromptTitle,
      interactivePromptCta: dataset.content.en.home.interactivePromptCta,
      bottomBannerTitle: dataset.content.en.home.bottomBannerTitle,
      bottomBannerDesc: dataset.content.en.home.bottomBannerDesc,
      bottomBannerBtn: dataset.content.en.home.bottomBannerBtn,
    },
  }));

  // Resync if dataset was imported or reset externally
  useEffect(() => {
    setSlidesDraft(JSON.parse(JSON.stringify(dataset.heroSlides)));
    setMetricsDraft({
      vi: JSON.parse(JSON.stringify(dataset.content.vi.home.companyHighlights)),
      en: JSON.parse(JSON.stringify(dataset.content.en.home.companyHighlights)),
    });
    setChallengesDraft({
      vi: JSON.parse(JSON.stringify(dataset.content.vi.home.challenges)),
      en: JSON.parse(JSON.stringify(dataset.content.en.home.challenges)),
    });
    setCtaDraft({
      vi: {
        interactivePromptTitle: dataset.content.vi.home.interactivePromptTitle,
        interactivePromptCta: dataset.content.vi.home.interactivePromptCta,
        bottomBannerTitle: dataset.content.vi.home.bottomBannerTitle,
        bottomBannerDesc: dataset.content.vi.home.bottomBannerDesc,
        bottomBannerBtn: dataset.content.vi.home.bottomBannerBtn,
      },
      en: {
        interactivePromptTitle: dataset.content.en.home.interactivePromptTitle,
        interactivePromptCta: dataset.content.en.home.interactivePromptCta,
        bottomBannerTitle: dataset.content.en.home.bottomBannerTitle,
        bottomBannerDesc: dataset.content.en.home.bottomBannerDesc,
        bottomBannerBtn: dataset.content.en.home.bottomBannerBtn,
      },
    });
  }, [dataset.updatedAt]);

  const currentSlides = slidesDraft[editLang];
  const safeSlideIdx = Math.min(selectedSlideIdx, Math.max(0, currentSlides.length - 1));
  const activeSlide = currentSlides[safeSlideIdx];

  const updateSlideField = (
    lang: Language,
    idx: number,
    patch: Partial<HeroSlideConfig>
  ) => {
    setSlidesDraft((prev) => ({
      ...prev,
      [lang]: prev[lang].map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  };

  const addNewSlide = () => {
    const newId = `slide-${Date.now()}`;
    const newVi: HeroSlideConfig = {
      id: newId,
      shortLabel: 'Slide mới',
      kicker: 'SSG ENTERPRISE SOLUTIONS',
      heading: 'Tiêu đề nổi bật cho chiến dịch hoặc giải pháp mới',
      highlights: ['ORACLE ERP', 'LOW-CODE & AI', '24/7 SUPPORT'],
      primaryAction: { label: 'Khám phá Giải pháp', page: 'solutions' },
      secondaryAction: { label: 'Liên hệ Tư vấn', page: 'about', subTabId: 'contact' },
    };
    const newEn: HeroSlideConfig = {
      id: newId,
      shortLabel: 'New Slide',
      kicker: 'SSG ENTERPRISE SOLUTIONS',
      heading: 'Featured Headline for New Enterprise Initiative',
      highlights: ['ORACLE ERP', 'LOW-CODE & AI', '24/7 SUPPORT'],
      primaryAction: { label: 'Explore Solutions', page: 'solutions' },
      secondaryAction: { label: 'Contact Advisors', page: 'about', subTabId: 'contact' },
    };
    setSlidesDraft((prev) => ({
      vi: [...prev.vi, newVi],
      en: [...prev.en, newEn],
    }));
    setSelectedSlideIdx(slidesDraft.vi.length);
  };

  const removeSlide = (idx: number) => {
    if (slidesDraft.vi.length <= 1) return;
    setSlidesDraft((prev) => ({
      vi: prev.vi.filter((_, i) => i !== idx),
      en: prev.en.filter((_, i) => i !== idx),
    }));
    setSelectedSlideIdx(Math.max(0, idx - 1));
  };

  const moveSlide = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= slidesDraft.vi.length) return;
    const swap = <T,>(arr: T[]) => {
      const next = [...arr];
      const temp = next[idx];
      next[idx] = next[target];
      next[target] = temp;
      return next;
    };
    setSlidesDraft((prev) => ({
      vi: swap(prev.vi),
      en: swap(prev.en),
    }));
    setSelectedSlideIdx(target);
  };

  const handleSaveHero = async () => {
    await updateHeroSlides(
      slidesDraft,
      `Cập nhật ${slidesDraft.vi.length} Hero Slides trang chủ (VI & EN)`
    );
    onNotify('Đã lưu & áp dụng Hero Slides lên website.');
  };

  const handleSaveMetrics = async () => {
    await updateContent(
      (prev) => ({
        vi: {
          ...prev.vi,
          home: { ...prev.vi.home, companyHighlights: metricsDraft.vi },
        },
        en: {
          ...prev.en,
          home: { ...prev.en.home, companyHighlights: metricsDraft.en },
        },
      }),
      'Cập nhật 4 chỉ số nổi bật trên Trang chủ',
      'Trang chủ · Chỉ số'
    );
    onNotify('Đã cập nhật 4 chỉ số nổi bật lên website.');
  };

  const handleSaveChallenges = async () => {
    await updateContent(
      (prev) => ({
        vi: {
          ...prev.vi,
          home: { ...prev.vi.home, challenges: challengesDraft.vi },
        },
        en: {
          ...prev.en,
          home: { ...prev.en.home, challenges: challengesDraft.en },
        },
      }),
      `Cập nhật ${challengesDraft.vi.length} bài toán doanh nghiệp (Challenges)`,
      'Trang chủ · Bài toán'
    );
    onNotify('Đã cập nhật danh sách Bài toán doanh nghiệp.');
  };

  const handleSaveCta = async () => {
    await updateContent(
      (prev) => ({
        vi: {
          ...prev.vi,
          home: { ...prev.vi.home, ...ctaDraft.vi },
        },
        en: {
          ...prev.en,
          home: { ...prev.en.home, ...ctaDraft.en },
        },
      }),
      'Cập nhật tiêu đề khối Bài toán & Banner CTA cuối Trang chủ',
      'Trang chủ · CTA'
    );
    onNotify('Đã lưu nội dung tiêu đề & Banner CTA Trang chủ.');
  };

  return (
    <div className="space-y-6">
      {/* Header + Sub-tabs + Language Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0e1d2a]">
            Quản lý Nội dung Trang chủ
          </h1>
          <p className="text-[13.5px] text-[#5C646E] mt-0.5">
            Chỉnh sửa Hero Slider, chỉ số doanh nghiệp, bài toán tư vấn và banner kêu gọi hành động.
          </p>
        </div>

        {/* Language Segmented Control */}
        <div className="inline-flex items-center p-1 bg-[#E2E8F0]/70 self-start">
          {(['vi', 'en'] as Language[]).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setEditLang(l)}
              className={`px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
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

      {/* Section Sub-tabs */}
      <div className="flex flex-wrap items-center gap-1 border-b border-[#E2E8F0]">
        {[
          { id: 'hero' as HomeEditorTab, label: `Hero Slides (${slidesDraft.vi.length})` },
          { id: 'metrics' as HomeEditorTab, label: '4 Chỉ số Nổi bật' },
          {
            id: 'challenges' as HomeEditorTab,
            label: `Bài toán Doanh nghiệp (${challengesDraft.vi.length})`,
          },
          { id: 'cta' as HomeEditorTab, label: 'Tiêu đề & Banner CTA' },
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

      {/* TAB 1: HERO SLIDES */}
      {activeTab === 'hero' && activeSlide && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Slide Index */}
          <div className="lg:col-span-4 bg-white border border-[#E2E8F0]">
            <div className="px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between">
              <span className="text-[13px] font-semibold text-[#0e1d2a]">
                Danh sách Slide ({currentSlides.length})
              </span>
              <button
                type="button"
                onClick={addNewSlide}
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#007B94] hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Thêm slide</span>
              </button>
            </div>
            <div className="divide-y divide-[#F1F5F9]">
              {currentSlides.map((slide, idx) => {
                const isSelected = idx === safeSlideIdx;
                return (
                  <div
                    key={slide.id}
                    className={`p-3.5 flex items-start justify-between gap-2 transition-colors ${
                      isSelected ? 'bg-[#EEF7FA]' : 'hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedSlideIdx(idx)}
                      className="flex-1 text-left cursor-pointer"
                    >
                      <div className="text-[11px] font-mono text-[#007B94] tabular-nums">
                        Slide 0{idx + 1}
                      </div>
                      <div className="text-[13.5px] font-medium text-[#0e1d2a] mt-0.5 line-clamp-1">
                        {slide.shortLabel}
                      </div>
                      <div className="text-[12px] text-[#64748B] line-clamp-1 mt-0.5">
                        {slide.heading}
                      </div>
                    </button>

                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => moveSlide(idx, -1)}
                        disabled={idx === 0}
                        aria-label="Di chuyển lên"
                        className="p-1 text-[#64748B] hover:text-[#0e1d2a] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSlide(idx, 1)}
                        disabled={idx === currentSlides.length - 1}
                        aria-label="Di chuyển xuống"
                        className="p-1 text-[#64748B] hover:text-[#0e1d2a] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      {currentSlides.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeSlide(idx)}
                          aria-label="Xóa slide"
                          className="p-1 text-[#64748B] hover:text-[#C74634] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Slide Editor + Live Preview */}
          <div className="lg:col-span-8 space-y-5">
            {/* Live Frosted Hero Preview */}
            <div className="bg-[#0e1d2a] p-6 sm:p-7 text-white border border-[#1E293B]">
              <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#70CDDD] mb-3">
                Xem trước trực tiếp · Slide 0{safeSlideIdx + 1} ({editLang.toUpperCase()})
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00FFFF] mb-2">
                {activeSlide.kicker}
              </div>
              <div className="text-[22px] sm:text-[26px] font-medium leading-[1.22] text-white max-w-xl">
                {activeSlide.heading}
              </div>
              {activeSlide.highlights && activeSlide.highlights.length > 0 && (
                <div className="mt-3 text-[11.5px] uppercase tracking-[0.06em] text-white/75">
                  {activeSlide.highlights.join(' · ')}
                </div>
              )}
              <div className="mt-5 flex flex-wrap gap-3">
                <span className="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] bg-[#C74634] text-white">
                  {activeSlide.primaryAction.label}
                </span>
                <span className="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] bg-white/10 border border-[#70CDDD]/35 text-white">
                  {activeSlide.secondaryAction.label}
                </span>
              </div>
            </div>

            {/* Form Fields */}
            <div className="bg-white border border-[#E2E8F0] p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                    Tên rút gọn Slide (Tooltip)
                  </label>
                  <input
                    type="text"
                    value={activeSlide.shortLabel}
                    onChange={(e) =>
                      updateSlideField(editLang, safeSlideIdx, {
                        shortLabel: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                    Dòng Kicker (Eyebrow phía trên)
                  </label>
                  <input
                    type="text"
                    value={activeSlide.kicker}
                    onChange={(e) =>
                      updateSlideField(editLang, safeSlideIdx, {
                        kicker: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                  Tiêu đề chính (H1)
                </label>
                <textarea
                  rows={2}
                  value={activeSlide.heading}
                  onChange={(e) =>
                    updateSlideField(editLang, safeSlideIdx, {
                      heading: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden resize-none"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                  Từ khóa nổi bật (phân cách bằng dấu phẩy `,`)
                </label>
                <input
                  type="text"
                  disabled={activeSlide.useInteractiveCapabilities}
                  value={(activeSlide.highlights || []).join(', ')}
                  onChange={(e) =>
                    updateSlideField(editLang, safeSlideIdx, {
                      highlights: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="CORE ERP UPGRADE, CLOUD & HYBRID, DATA HUB & AI"
                  className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden disabled:bg-[#F8FAFC] disabled:text-[#94A3B8]"
                />
                {activeSlide.useInteractiveCapabilities && (
                  <p className="text-[11.5px] text-[#64748B] mt-1">
                    Slide định vị thương hiệu sử dụng thanh liên kết năng lực tương tác mặc định của SSG.
                  </p>
                )}
              </div>

              {(() => {
                const getSubTabOptions = (
                  page: PageId
                ): { value: string; label: string }[] => {
                  if (page === 'case-studies') {
                    return [
                      { value: '', label: 'Tất cả Case Study (Mặc định)' },
                      ...dataset.caseStudies.vi.map((cs) => ({
                        value: cs.id,
                        label: `Dự án: ${cs.title}`,
                      })),
                      { value: 'banking', label: 'Nhóm ngành: Ngân hàng & Tài chính' },
                      { value: 'manufacturing', label: 'Nhóm ngành: Sản xuất & VLXD' },
                      { value: 'fmcg', label: 'Nhóm ngành: FMCG & Bán lẻ' },
                      { value: 'energy', label: 'Nhóm ngành: Năng lượng & Hạ tầng' },
                      { value: 'logistics', label: 'Nhóm ngành: Logistics & Dịch vụ' },
                    ];
                  }
                  if (page === 'services') {
                    return [
                      { value: '', label: 'Trang Dịch vụ (Mặc định)' },
                      ...dataset.content.vi.servicesPage.tabs.map((srv) => ({
                        value: srv.id,
                        label: `${srv.code} · ${srv.title}`,
                      })),
                    ];
                  }
                  if (page === 'solutions') {
                    return [
                      { value: '', label: 'Trang Giải pháp (Mặc định)' },
                      ...dataset.content.vi.solutionsPage.tabs.map((sol) => ({
                        value: sol.id,
                        label: sol.name,
                      })),
                      { value: 'products', label: 'Sản phẩm đóng gói SSG' },
                      { value: 'industries', label: 'Ngành nghề triển khai' },
                      { value: 'clients', label: 'Khách hàng tiêu biểu' },
                    ];
                  }
                  if (page === 'technology') {
                    return [
                      { value: '', label: 'Trang Công nghệ (Mặc định)' },
                      { value: 'platforms', label: 'Nền tảng Quản trị Đối tác' },
                      { value: 'development', label: 'Phát triển & Low-Code' },
                      { value: 'ai-automation', label: 'Dữ liệu, AI & Tự động hóa' },
                    ];
                  }
                  if (page === 'about') {
                    return [
                      { value: '', label: 'Trang Về SSG (Mặc định)' },
                      ...dataset.content.vi.aboutPage.tabs.map((tab) => ({
                        value: tab.id,
                        label: tab.title,
                      })),
                      { value: 'contact', label: 'Liên hệ & Form tư vấn' },
                    ];
                  }
                  return [];
                };

                const primarySubOptions = getSubTabOptions(
                  activeSlide.primaryAction.page
                );
                const secondarySubOptions = getSubTabOptions(
                  activeSlide.secondaryAction.page
                );

                return (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#F1F5F9]">
                    <div className="space-y-2.5">
                      <div className="text-[12px] font-semibold text-[#0e1d2a]">
                        Nút hành động chính (Primary CTA)
                      </div>
                      <input
                        type="text"
                        value={activeSlide.primaryAction.label}
                        onChange={(e) =>
                          updateSlideField(editLang, safeSlideIdx, {
                            primaryAction: {
                              ...activeSlide.primaryAction,
                              label: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 text-[13px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                      />
                      <select
                        value={activeSlide.primaryAction.page}
                        onChange={(e) =>
                          updateSlideField(editLang, safeSlideIdx, {
                            primaryAction: {
                              ...activeSlide.primaryAction,
                              page: e.target.value as PageId,
                              subTabId: undefined,
                            },
                          })
                        }
                        className="w-full px-3 py-2 text-[13px] border border-[#CBD5E1] bg-white focus:border-[#007B94] focus:outline-hidden"
                      >
                        {PAGE_TARGET_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            Trang đích: {opt.label}
                          </option>
                        ))}
                      </select>
                      {primarySubOptions.length > 0 && (
                        <select
                          value={activeSlide.primaryAction.subTabId || ''}
                          onChange={(e) =>
                            updateSlideField(editLang, safeSlideIdx, {
                              primaryAction: {
                                ...activeSlide.primaryAction,
                                subTabId: e.target.value || undefined,
                              },
                            })
                          }
                          className="w-full px-3 py-2 text-[12.5px] border border-[#CBD5E1] bg-white focus:border-[#007B94] focus:outline-hidden"
                        >
                          {primarySubOptions.map((opt) => (
                            <option key={opt.value || '__default'} value={opt.value}>
                              Mục cụ thể: {opt.label}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    <div className="space-y-2.5">
                      <div className="text-[12px] font-semibold text-[#0e1d2a]">
                        Nút hành động phụ (Secondary CTA)
                      </div>
                      <input
                        type="text"
                        value={activeSlide.secondaryAction.label}
                        onChange={(e) =>
                          updateSlideField(editLang, safeSlideIdx, {
                            secondaryAction: {
                              ...activeSlide.secondaryAction,
                              label: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 text-[13px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                      />
                      <select
                        value={activeSlide.secondaryAction.page}
                        onChange={(e) =>
                          updateSlideField(editLang, safeSlideIdx, {
                            secondaryAction: {
                              ...activeSlide.secondaryAction,
                              page: e.target.value as PageId,
                              subTabId: undefined,
                            },
                          })
                        }
                        className="w-full px-3 py-2 text-[13px] border border-[#CBD5E1] bg-white focus:border-[#007B94] focus:outline-hidden"
                      >
                        {PAGE_TARGET_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            Trang đích: {opt.label}
                          </option>
                        ))}
                      </select>
                      {secondarySubOptions.length > 0 && (
                        <select
                          value={activeSlide.secondaryAction.subTabId || ''}
                          onChange={(e) =>
                            updateSlideField(editLang, safeSlideIdx, {
                              secondaryAction: {
                                ...activeSlide.secondaryAction,
                                subTabId: e.target.value || undefined,
                              },
                            })
                          }
                          className="w-full px-3 py-2 text-[12.5px] border border-[#CBD5E1] bg-white focus:border-[#007B94] focus:outline-hidden"
                        >
                          {secondarySubOptions.map((opt) => (
                            <option key={opt.value || '__default'} value={opt.value}>
                              Mục cụ thể: {opt.label}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>
                );
              })()}

              <div className="pt-4 border-t border-[#E2E8F0] flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveHero}
                  className="inline-flex items-center gap-2 h-9 px-5 text-[13px] font-semibold text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Lưu & Xuất bản Hero Slides</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 4 KEY METRICS */}
      {activeTab === 'metrics' && (
        <div className="bg-white border border-[#E2E8F0] p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {metricsDraft[editLang].map(
              (
                item: { figure: string; unit: string; caption: string },
                idx: number
              ) => (
                <div
                  key={idx}
                  className="p-4 border border-[#E2E8F0] bg-[#FAFBFD] space-y-3"
                >
                  <div className="text-[11.5px] font-mono text-[#007B94] font-semibold">
                    CHỈ SỐ 0{idx + 1} ({editLang.toUpperCase()})
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11.5px] font-medium text-[#475569] mb-1">
                        Con số
                      </label>
                      <input
                        type="text"
                        value={item.figure}
                        onChange={(e) => {
                          const val = e.target.value;
                          setMetricsDraft((prev) => ({
                            ...prev,
                            [editLang]: prev[editLang].map(
                              (m: { figure: string; unit: string; caption: string }, i: number) =>
                                i === idx ? { ...m, figure: val } : m
                            ),
                          }));
                        }}
                        className="w-full px-3 py-2 text-[14px] font-semibold bg-white border border-[#CBD5E1] tabular-nums focus:border-[#007B94] focus:outline-hidden"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-[11.5px] font-medium text-[#475569] mb-1">
                        Đơn vị / Tiêu đề
                      </label>
                      <input
                        type="text"
                        value={item.unit}
                        onChange={(e) => {
                          const val = e.target.value;
                          setMetricsDraft((prev) => ({
                            ...prev,
                            [editLang]: prev[editLang].map(
                              (m: { figure: string; unit: string; caption: string }, i: number) =>
                                i === idx ? { ...m, unit: val } : m
                            ),
                          }));
                        }}
                        className="w-full px-3 py-2 text-[13.5px] bg-white border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11.5px] font-medium text-[#475569] mb-1">
                      Mô tả ngắn
                    </label>
                    <input
                      type="text"
                      value={item.caption}
                      onChange={(e) => {
                        const val = e.target.value;
                        setMetricsDraft((prev) => ({
                          ...prev,
                          [editLang]: prev[editLang].map(
                            (m: { figure: string; unit: string; caption: string }, i: number) =>
                              i === idx ? { ...m, caption: val } : m
                          ),
                        }));
                      }}
                      className="w-full px-3 py-2 text-[13px] bg-white border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                    />
                  </div>
                </div>
              )
            )}
          </div>

          <div className="pt-4 border-t border-[#E2E8F0] flex justify-end">
            <button
              type="button"
              onClick={handleSaveMetrics}
              className="inline-flex items-center gap-2 h-9 px-5 text-[13px] font-semibold text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Lưu 4 Chỉ số Nổi bật</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: ENTERPRISE CHALLENGES */}
      {activeTab === 'challenges' && (
        <div className="bg-white border border-[#E2E8F0] p-6 space-y-5">
          <div className="flex items-center justify-between">
            <p className="text-[13px] text-[#5C646E]">
              Mỗi gạch đầu dòng tư vấn được ngăn cách bằng dấu <code className="px-1 bg-[#F1F5F9]"> · </code> để hiển thị thành danh sách rõ ràng.
            </p>
            <button
              type="button"
              onClick={() => {
                const newId = `challenge-${Date.now()}`;
                setChallengesDraft((prev) => ({
                  vi: [
                    ...prev.vi,
                    {
                      id: newId,
                      question: 'Bài toán quản trị mới của doanh nghiệp?',
                      recommendedCategory: 'GIẢI PHÁP ĐỀ XUẤT SSG',
                      advisorySummary:
                        'Chuẩn hóa quy trình cốt lõi · Tích hợp dữ liệu thời gian thực',
                    },
                  ],
                  en: [
                    ...prev.en,
                    {
                      id: newId,
                      question: 'New enterprise transformation question?',
                      recommendedCategory: 'RECOMMENDED SSG SOLUTION',
                      advisorySummary:
                        'Standardize core operations · Real-time data integration',
                    },
                  ],
                }));
              }}
              className="inline-flex items-center gap-1.5 h-8 px-3 text-[12.5px] font-semibold text-[#007B94] border border-[#007B94] hover:bg-[#EEF7FA] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm câu hỏi</span>
            </button>
          </div>

          <div className="space-y-4">
            {challengesDraft[editLang].map((ch, idx) => (
              <div
                key={ch.id}
                className="p-4 border border-[#E2E8F0] bg-[#FAFBFD] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11.5px] font-mono font-semibold text-[#007B94]">
                    BÀI TOÁN 0{idx + 1} ({editLang.toUpperCase()})
                  </span>
                  {challengesDraft.vi.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setChallengesDraft((prev) => ({
                          vi: prev.vi.filter((_, i) => i !== idx),
                          en: prev.en.filter((_, i) => i !== idx),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-[12px] text-[#64748B] hover:text-[#C74634] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Xóa</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="md:col-span-2">
                    <label className="block text-[11.5px] font-medium text-[#475569] mb-1">
                      Câu hỏi bài toán
                    </label>
                    <input
                      type="text"
                      value={ch.question}
                      onChange={(e) => {
                        const val = e.target.value;
                        setChallengesDraft((prev) => ({
                          ...prev,
                          [editLang]: prev[editLang].map((item, i) =>
                            i === idx ? { ...item, question: val } : item
                          ),
                        }));
                      }}
                      className="w-full px-3 py-2 text-[13.5px] bg-white border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-[11.5px] font-medium text-[#475569] mb-1">
                      Nhóm giải pháp đề xuất
                    </label>
                    <input
                      type="text"
                      value={ch.recommendedCategory}
                      onChange={(e) => {
                        const val = e.target.value;
                        setChallengesDraft((prev) => ({
                          ...prev,
                          [editLang]: prev[editLang].map((item, i) =>
                            i === idx
                              ? { ...item, recommendedCategory: val }
                              : item
                          ),
                        }));
                      }}
                      className="w-full px-3 py-2 text-[13px] bg-white border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11.5px] font-medium text-[#475569] mb-1">
                    Tóm tắt tư vấn (ngăn cách gạch đầu dòng bằng ` · `)
                  </label>
                  <textarea
                    rows={2}
                    value={ch.advisorySummary}
                    onChange={(e) => {
                      const val = e.target.value;
                      setChallengesDraft((prev) => ({
                        ...prev,
                        [editLang]: prev[editLang].map((item, i) =>
                          i === idx ? { ...item, advisorySummary: val } : item
                        ),
                      }));
                    }}
                    className="w-full px-3 py-2 text-[13px] bg-white border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden resize-none"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E2E8F0] flex justify-end">
            <button
              type="button"
              onClick={handleSaveChallenges}
              className="inline-flex items-center gap-2 h-9 px-5 text-[13px] font-semibold text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Lưu danh sách Bài toán</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: CTA & SECTION HEADINGS */}
      {activeTab === 'cta' && (
        <div className="bg-white border border-[#E2E8F0] p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                Tiêu đề khối Bài toán Doanh nghiệp ({editLang.toUpperCase()})
              </label>
              <input
                type="text"
                value={ctaDraft[editLang].interactivePromptTitle}
                onChange={(e) =>
                  setCtaDraft((prev) => ({
                    ...prev,
                    [editLang]: {
                      ...prev[editLang],
                      interactivePromptTitle: e.target.value,
                    },
                  }))
                }
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                Nhãn nút CTA khối Bài toán ({editLang.toUpperCase()})
              </label>
              <input
                type="text"
                value={ctaDraft[editLang].interactivePromptCta}
                onChange={(e) =>
                  setCtaDraft((prev) => ({
                    ...prev,
                    [editLang]: {
                      ...prev[editLang],
                      interactivePromptCta: e.target.value,
                    },
                  }))
                }
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#F1F5F9] space-y-4">
            <div className="text-[13px] font-semibold text-[#0e1d2a]">
              Banner CTA cuối Trang chủ ({editLang.toUpperCase()})
            </div>
            <div>
              <label className="block text-[12px] font-medium text-[#475569] mb-1.5">
                Tiêu đề Banner
              </label>
              <input
                type="text"
                value={ctaDraft[editLang].bottomBannerTitle}
                onChange={(e) =>
                  setCtaDraft((prev) => ({
                    ...prev,
                    [editLang]: {
                      ...prev[editLang],
                      bottomBannerTitle: e.target.value,
                    },
                  }))
                }
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-[#475569] mb-1.5">
                Mô tả ngắn
              </label>
              <textarea
                rows={3}
                value={ctaDraft[editLang].bottomBannerDesc}
                onChange={(e) =>
                  setCtaDraft((prev) => ({
                    ...prev,
                    [editLang]: {
                      ...prev[editLang],
                      bottomBannerDesc: e.target.value,
                    },
                  }))
                }
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden resize-none"
              />
            </div>
            <div className="max-w-sm">
              <label className="block text-[12px] font-medium text-[#475569] mb-1.5">
                Nhãn nút hành động
              </label>
              <input
                type="text"
                value={ctaDraft[editLang].bottomBannerBtn}
                onChange={(e) =>
                  setCtaDraft((prev) => ({
                    ...prev,
                    [editLang]: {
                      ...prev[editLang],
                      bottomBannerBtn: e.target.value,
                    },
                  }))
                }
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#E2E8F0] flex justify-end">
            <button
              type="button"
              onClick={handleSaveCta}
              className="inline-flex items-center gap-2 h-9 px-5 text-[13px] font-semibold text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Lưu Tiêu đề & Banner CTA</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
