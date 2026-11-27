import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Copy,
  Eye,
  EyeOff,
  HelpCircle,
  Image as ImageIcon,
  Lock,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Search,
  Trash2,
  Unlock,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { BUNDLED_MEDIA_ASSETS } from '../../services/cmsAdapter';
import { CmsCaseStudyItem, PublishStatus } from '../../services/cmsTypes';
import { CaseStudySectorId } from '../../data/caseStudies';
import { Language } from '../../data/translations';

const SECTORS: {
  id: Exclude<CaseStudySectorId, 'all'>;
  vi: string;
  en: string;
}[] = [
  { id: 'banking', vi: 'Ngân hàng & Tài chính', en: 'Banking & Finance' },
  { id: 'manufacturing', vi: 'Sản xuất & VLXD', en: 'Manufacturing & Steel' },
  { id: 'fmcg', vi: 'FMCG & Bán lẻ', en: 'FMCG & Retail' },
  { id: 'energy', vi: 'Năng lượng & Hạ tầng', en: 'Energy & Infrastructure' },
  { id: 'logistics', vi: 'Logistics & Dịch vụ', en: 'Logistics & Services' },
];

function slugifyVietnamese(input: string): string {
  return input
    .replace(/[đĐ]/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64)
    .replace(/-+$/, '');
}

function ensureUniqueSlug(
  baseSlug: string,
  existingIds: string[],
  ignoreId?: string
): string {
  const cleanBase = baseSlug || `case-study-${Date.now().toString(36)}`;
  const taken = new Set(existingIds.filter((id) => id !== ignoreId));
  if (!taken.has(cleanBase)) return cleanBase;
  let counter = 2;
  while (taken.has(`${cleanBase}-${counter}`)) {
    counter += 1;
  }
  return `${cleanBase}-${counter}`;
}

interface AdminCaseStudiesEditorProps {
  autoCreateSignal?: number;
  onNotify: (message: string) => void;
}

interface FieldLabelProps {
  label: string;
  hint: string;
  className?: string;
}

const FieldLabel: React.FC<FieldLabelProps> = ({
  label,
  hint,
  className = 'mb-1.5',
}) => (
  <div className={`flex items-center gap-1.5 ${className}`}>
    <label className="text-[12px] font-semibold text-[#334155]">{label}</label>
    <span className="relative inline-flex items-center group/hint">
      <button
        type="button"
        tabIndex={0}
        aria-label={hint}
        className="inline-flex items-center justify-center text-[#94A3B8] hover:text-[#007B94] focus:text-[#007B94] focus:outline-hidden transition-colors cursor-help"
      >
        <HelpCircle className="w-3.5 h-3.5" />
      </button>
      <span
        role="tooltip"
        className="pointer-events-none opacity-0 invisible group-hover/hint:opacity-100 group-hover/hint:visible group-focus-within/hint:opacity-100 group-focus-within/hint:visible transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-30 w-64 max-w-[75vw] px-3 py-2 text-[11.5px] font-normal leading-[1.45] text-white bg-[#0e1d2a] shadow-lg border border-white/10"
      >
        {hint}
      </span>
    </span>
  </div>
);

function padMetricSlots(
  metrics: { value: string; label: string }[]
): { value: string; label: string }[] {
  const padded = metrics.map((m) => ({ ...m }));
  while (padded.length < 3) {
    padded.push({ value: '', label: '' });
  }
  return padded;
}

function createBlankCasePair(id: string): {
  vi: CmsCaseStudyItem;
  en: CmsCaseStudyItem;
} {
  const defaultImg = BUNDLED_MEDIA_ASSETS[0].url;
  const now = new Date().toISOString();
  return {
    vi: {
      id,
      sectorId: 'banking',
      sectorLabel: 'Ngân hàng & Tài chính',
      clientProfile: '',
      clientReference: '',
      platform: '',
      deploymentScale: '',
      title: '',
      summary: '',
      image: defaultImg,
      imageAlt: '',
      metrics: [
        { value: '', label: '' },
        { value: '', label: '' },
        { value: '', label: '' },
      ],
      challenge: [],
      solution: [],
      architectureModules: [],
      outcomes: [],
      status: 'draft',
      updatedAt: now,
    },
    en: {
      id,
      sectorId: 'banking',
      sectorLabel: 'Banking & Finance',
      clientProfile: '',
      clientReference: '',
      platform: '',
      deploymentScale: '',
      title: '',
      summary: '',
      image: defaultImg,
      imageAlt: '',
      metrics: [
        { value: '', label: '' },
        { value: '', label: '' },
        { value: '', label: '' },
      ],
      challenge: [],
      solution: [],
      architectureModules: [],
      outcomes: [],
      status: 'draft',
      updatedAt: now,
    },
  };
}

export const AdminCaseStudiesEditor: React.FC<AdminCaseStudiesEditorProps> = ({
  autoCreateSignal,
  onNotify,
}) => {
  const { dataset, updateCaseStudies, updateHeroSlides } = useCms();

  const [searchQuery, setSearchQuery] = useState('');
  const [sectorFilter, setSectorFilter] = useState<CaseStudySectorId>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | PublishStatus>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [editLang, setEditLang] = useState<Language>('vi');
  const [showMediaPicker, setShowMediaPicker] = useState(false);
  const [isSlugUnlocked, setIsSlugUnlocked] = useState(false);
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const [draftPair, setDraftPair] = useState<{
    vi: CmsCaseStudyItem;
    en: CmsCaseStudyItem;
  } | null>(null);

  const existingIds = useMemo(
    () => dataset.caseStudies.vi.map((item) => item.id),
    [dataset.caseStudies.vi]
  );

  React.useEffect(() => {
    if (autoCreateSignal && autoCreateSignal > 0) {
      startCreateNew();
    }
  }, [autoCreateSignal]);

  const startCreateNew = () => {
    const newId = ensureUniqueSlug('du-an-moi', existingIds);
    setDraftPair(createBlankCasePair(newId));
    setEditingId(newId);
    setIsCreatingNew(true);
    setEditLang('vi');
    setShowMediaPicker(false);
    setIsSlugUnlocked(false);
    setIsSlugManuallyEdited(false);
    setValidationError(null);
  };

  const startEdit = (id: string) => {
    const viItem = dataset.caseStudies.vi.find((i) => i.id === id);
    const enItem = dataset.caseStudies.en.find((i) => i.id === id);
    if (!viItem) return;
    const viClone: CmsCaseStudyItem = JSON.parse(JSON.stringify(viItem));
    const enClone: CmsCaseStudyItem = JSON.parse(JSON.stringify(enItem || viItem));
    viClone.metrics = padMetricSlots(viClone.metrics || []);
    enClone.metrics = padMetricSlots(enClone.metrics || []);
    setDraftPair({
      vi: viClone,
      en: enClone,
    });
    setEditingId(id);
    setIsCreatingNew(false);
    setEditLang('vi');
    setShowMediaPicker(false);
    setIsSlugUnlocked(false);
    setIsSlugManuallyEdited(true);
    setValidationError(null);
  };

  const handleToggleStatus = async (id: string) => {
    const target = dataset.caseStudies.vi.find((c) => c.id === id);
    if (!target) return;
    const nextStatus: PublishStatus =
      (target.status ?? 'published') === 'published' ? 'draft' : 'published';
    const next = {
      vi: dataset.caseStudies.vi.map((item) =>
        item.id === id
          ? { ...item, status: nextStatus, updatedAt: new Date().toISOString() }
          : item
      ),
      en: dataset.caseStudies.en.map((item) =>
        item.id === id
          ? { ...item, status: nextStatus, updatedAt: new Date().toISOString() }
          : item
      ),
    };
    await updateCaseStudies(
      next,
      `${nextStatus === 'published' ? 'Xuất bản' : 'Chuyển về bản nháp'} Case Study "${target.title}"`
    );
    onNotify(
      nextStatus === 'published'
        ? 'Đã xuất bản Case Study lên website.'
        : 'Đã chuyển Case Study về trạng thái Nháp (ẩn khỏi website).'
    );
  };

  const handleDuplicate = async (id: string) => {
    const viItem = dataset.caseStudies.vi.find((c) => c.id === id);
    const enItem = dataset.caseStudies.en.find((c) => c.id === id);
    if (!viItem) return;
    const cloneId = ensureUniqueSlug(`${viItem.id}-ban-sao`, existingIds);
    const now = new Date().toISOString();
    const next = {
      vi: [
        {
          ...JSON.parse(JSON.stringify(viItem)),
          id: cloneId,
          title: `${viItem.title} (Bản sao)`,
          status: 'draft' as const,
          updatedAt: now,
        },
        ...dataset.caseStudies.vi,
      ],
      en: [
        {
          ...JSON.parse(JSON.stringify(enItem || viItem)),
          id: cloneId,
          title: `${(enItem || viItem).title} (Copy)`,
          status: 'draft' as const,
          updatedAt: now,
        },
        ...dataset.caseStudies.en,
      ],
    };
    await updateCaseStudies(next, `Nhân bản Case Study "${viItem.title}"`);
    onNotify('Đã nhân bản Case Study (trạng thái Nháp).');
  };

  const handleDelete = async (id: string) => {
    const target = dataset.caseStudies.vi.find((c) => c.id === id);
    if (!target) return;
    const next = {
      vi: dataset.caseStudies.vi.filter((c) => c.id !== id),
      en: dataset.caseStudies.en.filter((c) => c.id !== id),
    };
    await updateCaseStudies(next, `Xóa Case Study "${target.title}"`);
    onNotify('Đã xóa Case Study.');
  };

  const isDuplicateSlug = useMemo(() => {
    if (!draftPair || !editingId) return false;
    const candidate = slugifyVietnamese(draftPair.vi.id);
    if (!candidate) return false;
    return existingIds.some(
      (id) => id === candidate && (isCreatingNew || id !== editingId)
    );
  }, [draftPair, editingId, existingIds, isCreatingNew]);

  const handleSaveEditor = async () => {
    if (!draftPair || !editingId) return;
    setValidationError(null);

    const primaryTitle = draftPair.vi.title.trim() || draftPair.en.title.trim();
    if (!primaryTitle) {
      setValidationError('Vui lòng nhập Tiêu đề dự án trước khi lưu.');
      return;
    }

    if (isDuplicateSlug) {
      setValidationError(
        'Mã định danh (Slug URL) đang bị trùng với một Case Study khác. Vui lòng đổi mã khác.'
      );
      return;
    }

    const now = new Date().toISOString();
    const rawSlug = slugifyVietnamese(draftPair.vi.id);
    const cleanId = rawSlug
      ? rawSlug
      : ensureUniqueSlug(
          slugifyVietnamese(primaryTitle),
          existingIds,
          isCreatingNew ? undefined : editingId
        );

    const cleanLines = (lines: string[]) =>
      lines.map((l) => l.trim()).filter(Boolean);
    const cleanMetrics = (metrics: { value: string; label: string }[]) =>
      metrics
        .map((m) => ({ value: m.value.trim(), label: m.label.trim() }))
        .filter((m) => m.value || m.label);

    const viTitle = draftPair.vi.title.trim() || primaryTitle;
    const enTitle = draftPair.en.title.trim() || primaryTitle;

    const viFinal: CmsCaseStudyItem = {
      ...draftPair.vi,
      id: cleanId,
      title: viTitle,
      summary: draftPair.vi.summary.trim(),
      clientProfile: draftPair.vi.clientProfile.trim(),
      clientReference: draftPair.vi.clientReference.trim(),
      platform: draftPair.vi.platform.trim(),
      deploymentScale: draftPair.vi.deploymentScale.trim(),
      imageAlt: draftPair.vi.imageAlt.trim() || viTitle,
      metrics: cleanMetrics(draftPair.vi.metrics),
      challenge: cleanLines(draftPair.vi.challenge),
      solution: cleanLines(draftPair.vi.solution),
      outcomes: cleanLines(draftPair.vi.outcomes),
      architectureModules: cleanLines(draftPair.vi.architectureModules),
      updatedAt: now,
    };
    const enFinal: CmsCaseStudyItem = {
      ...draftPair.en,
      id: cleanId,
      title: enTitle,
      summary: draftPair.en.summary.trim(),
      clientProfile: draftPair.en.clientProfile.trim(),
      clientReference: draftPair.en.clientReference.trim(),
      platform: draftPair.en.platform.trim(),
      deploymentScale: draftPair.en.deploymentScale.trim(),
      imageAlt: draftPair.en.imageAlt.trim() || enTitle,
      metrics: cleanMetrics(draftPair.en.metrics),
      challenge: cleanLines(draftPair.en.challenge),
      solution: cleanLines(draftPair.en.solution),
      outcomes: cleanLines(draftPair.en.outcomes),
      architectureModules: cleanLines(draftPair.en.architectureModules),
      sectorId: viFinal.sectorId,
      image: viFinal.image,
      status: viFinal.status,
      updatedAt: now,
    };

    const next = isCreatingNew
      ? {
          vi: [viFinal, ...dataset.caseStudies.vi],
          en: [enFinal, ...dataset.caseStudies.en],
        }
      : {
          vi: dataset.caseStudies.vi.map((item) =>
            item.id === editingId ? viFinal : item
          ),
          en: dataset.caseStudies.en.map((item) =>
            item.id === editingId ? enFinal : item
          ),
        };

    await updateCaseStudies(
      next,
      isCreatingNew
        ? `Tạo mới Case Study "${viFinal.title}"`
        : `Cập nhật Case Study "${viFinal.title}"`
    );

    // Cascade-update Hero Slide CTA references if an existing slug was renamed
    let syncedLinksCount = 0;
    if (!isCreatingNew && cleanId !== editingId) {
      const updateSlidesForLang = (slides: typeof dataset.heroSlides.vi) =>
        slides.map((slide) => {
          let changed = false;
          const nextPrimary =
            slide.primaryAction.page === 'case-studies' &&
            slide.primaryAction.subTabId === editingId
              ? ((changed = true),
                { ...slide.primaryAction, subTabId: cleanId })
              : slide.primaryAction;
          const nextSecondary =
            slide.secondaryAction.page === 'case-studies' &&
            slide.secondaryAction.subTabId === editingId
              ? ((changed = true),
                { ...slide.secondaryAction, subTabId: cleanId })
              : slide.secondaryAction;
          if (changed) syncedLinksCount += 1;
          return changed
            ? {
                ...slide,
                primaryAction: nextPrimary,
                secondaryAction: nextSecondary,
              }
            : slide;
        });

      const nextViSlides = updateSlidesForLang(dataset.heroSlides.vi);
      const nextEnSlides = updateSlidesForLang(dataset.heroSlides.en);
      if (syncedLinksCount > 0) {
        await updateHeroSlides(
          { vi: nextViSlides, en: nextEnSlides },
          `Tự động đồng bộ liên kết Hero Slide sang mã mới "${cleanId}"`
        );
      }
    }

    setEditingId(null);
    setDraftPair(null);
    setIsCreatingNew(false);
    setIsSlugUnlocked(false);
    onNotify(
      isCreatingNew
        ? 'Đã tạo mới Case Study thành công.'
        : syncedLinksCount > 0
          ? 'Đã lưu Case Study và tự động cập nhật liên kết trên Hero Slide.'
          : 'Đã lưu cập nhật Case Study.'
    );
  };

  const filteredList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dataset.caseStudies.vi.filter((item) => {
      const status = item.status ?? 'published';
      if (sectorFilter !== 'all' && item.sectorId !== sectorFilter) return false;
      if (statusFilter !== 'all' && status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.platform.toLowerCase().includes(q) ||
        item.clientProfile.toLowerCase().includes(q)
      );
    });
  }, [dataset.caseStudies.vi, searchQuery, sectorFilter, statusFilter]);

  // =========================================================================
  // EDITOR MODE (CREATE / EDIT BILINGUAL CASE STUDY)
  // =========================================================================
  if (editingId && draftPair) {
    const active = draftPair[editLang];
    const shared = draftPair.vi;

    const updateLangField = (patch: Partial<CmsCaseStudyItem>) => {
      setValidationError(null);
      setDraftPair((prev) => {
        if (!prev) return prev;
        const nextLangItem = { ...prev[editLang], ...patch };
        let nextVi = editLang === 'vi' ? nextLangItem : prev.vi;
        let nextEn = editLang === 'en' ? nextLangItem : prev.en;

        // Auto-generate SEO slug from title during creation unless manually overridden
        if (
          isCreatingNew &&
          !isSlugManuallyEdited &&
          typeof patch.title === 'string'
        ) {
          const sourceTitle =
            editLang === 'vi'
              ? patch.title
              : prev.vi.title.trim() || patch.title;
          const generated = slugifyVietnamese(sourceTitle);
          if (generated) {
            const uniqueSlug = ensureUniqueSlug(generated, existingIds);
            nextVi = { ...nextVi, id: uniqueSlug };
            nextEn = { ...nextEn, id: uniqueSlug };
          }
        }

        return { vi: nextVi, en: nextEn };
      });
    };

    const updateSharedField = (
      patch: Partial<Pick<CmsCaseStudyItem, 'id' | 'sectorId' | 'image' | 'status'>>
    ) => {
      setValidationError(null);
      setDraftPair((prev) => {
        if (!prev) return prev;
        const sectorObj = patch.sectorId
          ? SECTORS.find((s) => s.id === patch.sectorId)
          : null;
        return {
          vi: {
            ...prev.vi,
            ...patch,
            ...(sectorObj ? { sectorLabel: sectorObj.vi } : {}),
          },
          en: {
            ...prev.en,
            ...patch,
            ...(sectorObj ? { sectorLabel: sectorObj.en } : {}),
          },
        };
      });
    };

    const regenerateSlugFromTitle = () => {
      const sourceTitle =
        draftPair.vi.title.trim() || draftPair.en.title.trim();
      if (!sourceTitle) return;
      const generated = ensureUniqueSlug(
        slugifyVietnamese(sourceTitle),
        existingIds,
        isCreatingNew ? undefined : editingId
      );
      updateSharedField({ id: generated });
      setIsSlugManuallyEdited(false);
    };

    const slugReadOnly = !isCreatingNew && !isSlugUnlocked;

    return (
      <div className="space-y-6">
        {/* Top Editor Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setDraftPair(null);
                setIsCreatingNew(false);
                setIsSlugUnlocked(false);
              }}
              className="inline-flex items-center gap-1.5 h-9 px-3 text-[13px] font-medium text-[#334155] bg-white border border-[#CBD5E1] hover:border-[#0e1d2a] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Danh sách</span>
            </button>
            <div>
              <h1 className="text-[19px] font-semibold text-[#0e1d2a]">
                {isCreatingNew ? 'Tạo mới Case Study' : 'Chỉnh sửa Case Study'}
              </h1>
              <div className="text-[12px] text-[#64748B] font-mono">
                Slug: {shared.id}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center p-1 bg-[#E2E8F0]/70">
              {(['vi', 'en'] as Language[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setEditLang(l)}
                  className={`px-3 py-1 text-[12px] font-semibold cursor-pointer ${
                    editLang === l
                      ? 'bg-white text-[#0e1d2a] shadow-xs'
                      : 'text-[#475569] hover:text-[#0e1d2a]'
                  }`}
                >
                  {l === 'vi' ? 'Tiếng Việt (VI)' : 'English (EN)'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSaveEditor}
              disabled={isDuplicateSlug}
              className="inline-flex items-center gap-2 h-9 px-5 text-[13px] font-semibold text-white bg-[#C74634] hover:bg-[#A93828] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Lưu Case Study</span>
            </button>
          </div>
        </div>

        {validationError && (
          <div className="p-3.5 bg-[#FEF2F2] border border-[#FECACA] text-[13px] text-[#991B1B]">
            {validationError}
          </div>
        )}

        {/* Shared Settings Row */}
        <div className="bg-white border border-[#E2E8F0] p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-4 space-y-2.5">
            <div className="aspect-[16/10] bg-[#0e1d2a] overflow-hidden border border-[#E2E8F0]">
              <img
                src={shared.image}
                alt={active.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowMediaPicker((v) => !v)}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#007B94] hover:underline cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>
                  {showMediaPicker ? 'Đóng thư viện ảnh' : 'Chọn từ thư viện SSG'}
                </span>
              </button>
            </div>
          </div>

          <div className="md:col-span-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                  Nhóm ngành nghề
                </label>
                <select
                  value={shared.sectorId}
                  onChange={(e) =>
                    updateSharedField({
                      sectorId: e.target.value as Exclude<
                        CaseStudySectorId,
                        'all'
                      >,
                    })
                  }
                  className="w-full px-3 py-2 text-[13px] border border-[#CBD5E1] bg-white focus:border-[#007B94] focus:outline-hidden"
                >
                  {SECTORS.map((sec) => (
                    <option key={sec.id} value={sec.id}>
                      {sec.vi}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                  Trạng thái hiển thị
                </label>
                <select
                  value={shared.status ?? 'published'}
                  onChange={(e) =>
                    updateSharedField({
                      status: e.target.value as PublishStatus,
                    })
                  }
                  className="w-full px-3 py-2 text-[13px] border border-[#CBD5E1] bg-white focus:border-[#007B94] focus:outline-hidden"
                >
                  <option value="published">Đã xuất bản (Hiển thị)</option>
                  <option value="draft">Bản nháp (Ẩn tạm)</option>
                </select>
              </div>
            </div>

            {/* Auto-Generated Slug URL with Read-Only Lock & Duplicate Guard */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label className="text-[12px] font-semibold text-[#334155]">
                  Mã định danh (Slug URL) ·{' '}
                  <span className="font-normal text-[#64748B]">
                    {isCreatingNew
                      ? 'Tự động tạo từ Tiêu đề'
                      : isSlugUnlocked
                        ? 'Đang mở khóa chỉnh sửa'
                        : 'Đang khóa chống sửa nhầm'}
                  </span>
                </label>

                <div className="inline-flex items-center gap-3">
                  {(!slugReadOnly) && (
                    <button
                      type="button"
                      onClick={regenerateSlugFromTitle}
                      className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#007B94] hover:underline cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Tạo lại từ tiêu đề</span>
                    </button>
                  )}

                  {!isCreatingNew && (
                    <button
                      type="button"
                      onClick={() => setIsSlugUnlocked((v) => !v)}
                      className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#334155] hover:text-[#007B94] cursor-pointer"
                    >
                      {isSlugUnlocked ? (
                        <>
                          <Lock className="w-3 h-3" />
                          <span>Khóa lại</span>
                        </>
                      ) : (
                        <>
                          <Unlock className="w-3 h-3" />
                          <span>Đổi mã</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              <input
                type="text"
                readOnly={slugReadOnly}
                value={shared.id}
                onChange={(e) => {
                  setIsSlugManuallyEdited(true);
                  updateSharedField({
                    id: e.target.value
                      .toLowerCase()
                      .replace(/[^a-z0-9-]+/g, '-'),
                  });
                }}
                className={`w-full px-3 py-2 text-[13px] font-mono border focus:outline-hidden ${
                  isDuplicateSlug
                    ? 'border-[#C74634] bg-[#FEF2F2] text-[#991B1B]'
                    : slugReadOnly
                      ? 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] cursor-not-allowed'
                      : 'border-[#CBD5E1] bg-white text-[#0e1d2a] focus:border-[#007B94]'
                }`}
              />

              {isDuplicateSlug ? (
                <p className="text-[11.5px] text-[#C74634] mt-1">
                  Mã này đã tồn tại ở một Case Study khác. Vui lòng đổi mã hoặc bấm “Tạo lại từ tiêu đề”.
                </p>
              ) : !isCreatingNew && isSlugUnlocked ? (
                <p className="text-[11.5px] text-[#007B94] mt-1">
                  Khi lưu mã mới, các nút CTA trên Hero Slides đang trỏ tới bài viết này sẽ tự động cập nhật đồng bộ.
                </p>
              ) : null}
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#334155] mb-1.5">
                Đường dẫn Ảnh đại diện (URL hoặc path tài sản)
              </label>
              <input
                type="text"
                value={shared.image}
                onChange={(e) => updateSharedField({ image: e.target.value })}
                className="w-full px-3 py-2 text-[13px] font-mono border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            {showMediaPicker && (
              <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {BUNDLED_MEDIA_ASSETS.map((asset) => (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => {
                      updateSharedField({ image: asset.url });
                      setShowMediaPicker(false);
                    }}
                    className={`text-left border p-1.5 transition-colors cursor-pointer ${
                      shared.image === asset.url
                        ? 'border-[#007B94] bg-[#EEF7FA]'
                        : 'border-[#E2E8F0] hover:border-[#0e1d2a]'
                    }`}
                  >
                    <img
                      src={asset.url}
                      alt={asset.label}
                      className="w-full h-16 object-cover mb-1"
                    />
                    <div className="text-[11px] font-medium text-[#0e1d2a] line-clamp-1">
                      {asset.label}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Language-Specific Narrative Fields */}
        <div className="bg-white border border-[#E2E8F0] p-6 space-y-5">
          <div className="text-[13px] font-semibold text-[#007B94] border-b border-[#F1F5F9] pb-2">
            Nội dung chi tiết ({editLang === 'vi' ? 'Tiếng Việt' : 'English'})
          </div>

          <div>
            <FieldLabel
              label="Tiêu đề dự án"
              hint="Tên dự án hiển thị trên trang chủ và danh sách. Slug URL sẽ tự động tạo theo tiêu đề."
            />
            <input
              type="text"
              placeholder={
                editLang === 'vi'
                  ? 'Nhập tiêu đề dự án...'
                  : 'Enter project case study title...'
              }
              value={active.title}
              onChange={(e) => updateLangField({ title: e.target.value })}
              className="w-full px-3.5 py-2 text-[14px] font-medium border border-[#CBD5E1] placeholder:text-[#94A3B8] placeholder:font-normal focus:border-[#007B94] focus:outline-hidden"
            />
          </div>

          <div>
            <FieldLabel
              label="Tóm tắt dự án"
              hint="1–2 câu ngắn gọn mô tả mục tiêu, phạm vi triển khai và giá trị nổi bật đạt được."
            />
            <textarea
              rows={2}
              placeholder={
                editLang === 'vi'
                  ? 'Tóm tắt mục tiêu, phạm vi và kết quả nổi bật...'
                  : 'Brief summary of scope, architecture, and key results...'
              }
              value={active.summary}
              onChange={(e) => updateLangField({ summary: e.target.value })}
              className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] placeholder:text-[#94A3B8] focus:border-[#007B94] focus:outline-hidden resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <FieldLabel
                label="Nhóm khách hàng (Client Profile)"
                hint="Mô tả loại hình hoặc quy mô doanh nghiệp triển khai (VD: Tập đoàn sản xuất tại Việt Nam)."
              />
              <input
                type="text"
                placeholder={
                  editLang === 'vi'
                    ? 'VD: Tập đoàn / Doanh nghiệp đầu ngành tại Việt Nam'
                    : 'e.g., Leading Enterprise Group in Vietnam'
                }
                value={active.clientProfile}
                onChange={(e) =>
                  updateLangField({ clientProfile: e.target.value })
                }
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] placeholder:text-[#94A3B8] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>
            <div>
              <FieldLabel
                label="Khách hàng tham chiếu"
                hint="Tên khách hàng hoặc ghi chú nhóm ngành đại diện nếu dự án cần bảo mật danh tính."
              />
              <input
                type="text"
                placeholder={
                  editLang === 'vi'
                    ? 'VD: Khách hàng tiêu biểu khối Ngân hàng'
                    : 'e.g., Tier-1 Banking Sector Client'
                }
                value={active.clientReference}
                onChange={(e) =>
                  updateLangField({ clientReference: e.target.value })
                }
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] placeholder:text-[#94A3B8] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>
            <div>
              <FieldLabel
                label="Nền tảng công nghệ (Technology Stack)"
                hint="Các giải pháp công nghệ cốt lõi của dự án, ngăn cách nhau bằng dấu ·"
              />
              <input
                type="text"
                placeholder="VD: Oracle ERP · Hyperion EPM"
                value={active.platform}
                onChange={(e) => updateLangField({ platform: e.target.value })}
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] placeholder:text-[#94A3B8] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>
            <div>
              <FieldLabel
                label="Quy mô triển khai"
                hint="Phạm vi áp dụng thực tế của dự án (số công ty thành viên, chi nhánh, nhà máy...)."
              />
              <input
                type="text"
                placeholder={
                  editLang === 'vi'
                    ? 'VD: Hội sở & 20+ đơn vị thành viên toàn quốc'
                    : 'e.g., HQ & 20+ Nationwide Subsidiaries'
                }
                value={active.deploymentScale}
                onChange={(e) =>
                  updateLangField({ deploymentScale: e.target.value })
                }
                className="w-full px-3.5 py-2 text-[13.5px] border border-[#CBD5E1] placeholder:text-[#94A3B8] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>
          </div>

          {/* 3 Quantified KPI Metrics */}
          <div className="pt-3 border-t border-[#F1F5F9]">
            <FieldLabel
              label="3 Chỉ số Tác động Đo lường (KPI)"
              hint="Nhập tối đa 3 con số nổi bật (ô trên) kèm mô tả ngắn (ô dưới). Các ô để trống sẽ tự ẩn."
              className="mb-2.5"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {active.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="p-3 border border-[#E2E8F0] bg-[#FAFBFD] space-y-2"
                >
                  <input
                    type="text"
                    placeholder={
                      idx === 0
                        ? 'VD: -45%'
                        : idx === 1
                          ? 'VD: 100%'
                          : 'VD: 20+'
                    }
                    value={m.value}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateLangField({
                        metrics: active.metrics.map((item, i) =>
                          i === idx ? { ...item, value: val } : item
                        ),
                      });
                    }}
                    className="w-full px-2.5 py-1.5 text-[14px] font-semibold bg-white border border-[#CBD5E1] placeholder:text-[#94A3B8] placeholder:font-normal tabular-nums focus:border-[#007B94] focus:outline-hidden"
                  />
                  <input
                    type="text"
                    placeholder={
                      editLang === 'vi' ? 'Mô tả chỉ số' : 'Metric label'
                    }
                    value={m.label}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateLangField({
                        metrics: active.metrics.map((item, i) =>
                          i === idx ? { ...item, label: val } : item
                        ),
                      });
                    }}
                    className="w-full px-2.5 py-1.5 text-[12.5px] bg-white border border-[#CBD5E1] placeholder:text-[#94A3B8] focus:border-[#007B94] focus:outline-hidden"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Multi-line Narrative Lists */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-3 border-t border-[#F1F5F9]">
            <div>
              <FieldLabel
                label="01. Bối cảnh & Thách thức"
                hint="Liệt kê các bài toán hoặc điểm nghẽn vận hành trước khi triển khai. Nhấn Enter để xuống dòng cho mỗi ý."
              />
              <textarea
                rows={4}
                placeholder={
                  editLang === 'vi'
                    ? 'Nhập từng thách thức, mỗi dòng 1 ý...'
                    : 'Enter each challenge on a new line...'
                }
                value={active.challenge.join('\n')}
                onChange={(e) =>
                  updateLangField({
                    challenge: e.target.value ? e.target.value.split('\n') : [],
                  })
                }
                className="w-full px-3.5 py-2 text-[13px] border border-[#CBD5E1] placeholder:text-[#94A3B8] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            <div>
              <FieldLabel
                label="02. Kiến trúc Giải pháp SSG"
                hint="Các giải pháp và cách tiếp cận kỹ thuật đội ngũ SSG đã triển khai. Nhấn Enter để xuống dòng cho mỗi ý."
              />
              <textarea
                rows={4}
                placeholder={
                  editLang === 'vi'
                    ? 'Nhập từng điểm giải pháp, mỗi dòng 1 ý...'
                    : 'Enter each solution highlight on a new line...'
                }
                value={active.solution.join('\n')}
                onChange={(e) =>
                  updateLangField({
                    solution: e.target.value ? e.target.value.split('\n') : [],
                  })
                }
                className="w-full px-3.5 py-2 text-[13px] border border-[#CBD5E1] placeholder:text-[#94A3B8] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            <div>
              <FieldLabel
                label="03. Giá trị Vận hành Thực tế"
                hint="Các kết quả đạt được sau go-live về hiệu suất, kiểm soát và ra quyết định. Mỗi dòng 1 ý."
              />
              <textarea
                rows={4}
                placeholder={
                  editLang === 'vi'
                    ? 'Nhập từng giá trị mang lại, mỗi dòng 1 ý...'
                    : 'Enter each operational outcome on a new line...'
                }
                value={active.outcomes.join('\n')}
                onChange={(e) =>
                  updateLangField({
                    outcomes: e.target.value ? e.target.value.split('\n') : [],
                  })
                }
                className="w-full px-3.5 py-2 text-[13px] border border-[#CBD5E1] placeholder:text-[#94A3B8] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>

            <div>
              <FieldLabel
                label="Phạm vi & Hệ thống Tích hợp"
                hint="Danh sách phân hệ hoặc hệ thống đã triển khai & tích hợp (VD: Oracle ERP Financials). Mỗi dòng 1 phân hệ."
              />
              <textarea
                rows={4}
                placeholder={
                  editLang === 'vi'
                    ? 'VD: Oracle ERP Financials (mỗi dòng 1 phân hệ)...'
                    : 'e.g., Oracle ERP Financials (one module per line)...'
                }
                value={active.architectureModules.join('\n')}
                onChange={(e) =>
                  updateLangField({
                    architectureModules: e.target.value
                      ? e.target.value.split('\n')
                      : [],
                  })
                }
                className="w-full px-3.5 py-2 text-[13px] border border-[#CBD5E1] placeholder:text-[#94A3B8] focus:border-[#007B94] focus:outline-hidden"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LIST / TABLE MODE
  // =========================================================================
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0e1d2a]">
            Quản lý Case Study
          </h1>
          <p className="text-[13.5px] text-[#5C646E] mt-0.5">
            Thêm mới, cập nhật nội dung song ngữ VI / EN và kiểm soát trạng thái hiển thị của từng dự án.
          </p>
        </div>

        <button
          type="button"
          onClick={startCreateNew}
          className="inline-flex items-center gap-2 h-9 px-4 text-[13px] font-semibold text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Tạo Case Study mới</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-white border border-[#E2E8F0] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo tên dự án, nền tảng công nghệ..."
            className="w-full h-9 pl-9 pr-3 text-[13px] border border-[#CBD5E1] focus:border-[#007B94] focus:outline-hidden"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={sectorFilter}
            onChange={(e) =>
              setSectorFilter(e.target.value as CaseStudySectorId)
            }
            className="h-9 px-3 text-[13px] border border-[#CBD5E1] bg-white focus:border-[#007B94] focus:outline-hidden"
          >
            <option value="all">Tất cả lĩnh vực</option>
            {SECTORS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.vi}
              </option>
            ))}
          </select>

          <div className="inline-flex items-center p-0.5 bg-[#F1F5F9] border border-[#E2E8F0]">
            {(
              [
                { id: 'all', label: 'Tất cả' },
                { id: 'published', label: 'Đã xuất bản' },
                { id: 'draft', label: 'Bản nháp' },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatusFilter(st.id)}
                className={`px-3 py-1 text-[12px] font-medium cursor-pointer transition-colors ${
                  statusFilter === st.id
                    ? 'bg-white text-[#0e1d2a] shadow-2xs'
                    : 'text-[#64748B] hover:text-[#0e1d2a]'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* High-Density Data Table */}
      <div className="bg-white border border-[#E2E8F0] overflow-x-auto">
        {filteredList.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <div className="text-[14px] text-[#64748B]">
              Không tìm thấy Case Study phù hợp bộ lọc hiện tại.
            </div>
            <button
              type="button"
              onClick={startCreateNew}
              className="inline-flex items-center gap-1.5 h-9 px-4 text-[13px] font-semibold text-white bg-[#0e1d2a] hover:bg-[#14233a] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Tạo Case Study mới</span>
            </button>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11.5px] font-semibold text-[#64748B]">
                <th className="py-3 px-4">Dự án</th>
                <th className="py-3 px-4">Lĩnh vực & Nền tảng</th>
                <th className="py-3 px-4">Chỉ số KPI</th>
                <th className="py-3 px-4">Trạng thái</th>
                <th className="py-3 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9] text-[13px]">
              {filteredList.map((item) => {
                const isPublished = (item.status ?? 'published') === 'published';
                return (
                  <tr
                    key={item.id}
                    className="hover:bg-[#F8FAFC] transition-colors"
                  >
                    <td className="py-3.5 px-4 max-w-md">
                      <div className="flex items-start gap-3">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          referrerPolicy="no-referrer"
                          className="w-16 h-11 object-cover bg-[#0e1d2a] shrink-0"
                        />
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => startEdit(item.id)}
                            className="font-medium text-[#0e1d2a] hover:text-[#007B94] text-left line-clamp-2 cursor-pointer"
                          >
                            {item.title}
                          </button>
                          <div className="text-[11.5px] text-[#64748B] font-mono mt-0.5">
                            {item.id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="font-medium text-[#007B94]">
                        {item.sectorLabel}
                      </div>
                      <div className="text-[12px] text-[#64748B] max-w-[210px] truncate">
                        {item.platform}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="text-[12.5px] text-[#0e1d2a] tabular-nums">
                        {item.metrics
                          .map((m) => m.value.trim())
                          .filter(Boolean)
                          .join(' · ') || '—'}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(item.id)}
                        className={`inline-flex items-center gap-1.5 text-[12.5px] font-medium cursor-pointer hover:underline ${
                          isPublished ? 'text-[#15803D]' : 'text-[#B45309]'
                        }`}
                      >
                        {isPublished ? (
                          <Eye className="w-3.5 h-3.5" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5" />
                        )}
                        <span>{isPublished ? 'Đã xuất bản' : 'Bản nháp'}</span>
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => startEdit(item.id)}
                          title="Chỉnh sửa"
                          className="p-1.5 text-[#334155] hover:text-[#007B94] cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDuplicate(item.id)}
                          title="Nhân bản"
                          className="p-1.5 text-[#334155] hover:text-[#007B94] cursor-pointer"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          title="Xóa"
                          className="p-1.5 text-[#334155] hover:text-[#C74634] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
