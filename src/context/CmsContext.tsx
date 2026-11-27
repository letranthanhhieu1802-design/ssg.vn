import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { CorporateDictionary, Language } from '../data/translations';
import { HeroSlideConfig } from '../data/heroSlides';
import {
  buildDefaultCmsDataset,
  CMS_SESSION_KEY,
  createCmsAdapter,
  loadServerConfig,
  saveServerConfig,
} from '../services/cmsAdapter';
import {
  CmsActivityEntry,
  CmsCaseStudyItem,
  CmsDataset,
  LeadRecord,
  LeadStatus,
  PortalUserSession,
  SelfHostedServerConfig,
} from '../services/cmsTypes';

interface SubmitLeadInput {
  fullName: string;
  titleRole: string;
  companyName: string;
  email: string;
  phone: string;
  inquiryType: string;
  details: string;
  sourcePage?: string;
}

interface CmsContextValue {
  dataset: CmsDataset;
  isLoaded: boolean;
  serverConfig: SelfHostedServerConfig;
  session: PortalUserSession | null;
  signIn: (email: string, name: string, role: 'admin' | 'editor') => void;
  signOut: () => void;
  updateContent: (
    updater: (
      prev: Record<Language, CorporateDictionary>
    ) => Record<Language, CorporateDictionary>,
    logAction: string,
    section: string
  ) => Promise<void>;
  updateHeroSlides: (
    nextSlides: Record<Language, HeroSlideConfig[]>,
    logAction?: string
  ) => Promise<void>;
  updateCaseStudies: (
    nextCases: Record<Language, CmsCaseStudyItem[]>,
    logAction?: string
  ) => Promise<void>;
  submitLead: (input: SubmitLeadInput) => Promise<LeadRecord>;
  updateLead: (
    leadId: string,
    patch: { status?: LeadStatus; notes?: string }
  ) => Promise<void>;
  deleteLead: (leadId: string) => Promise<void>;
  addSubscriber: (email: string, lang: Language) => Promise<void>;
  toggleSubscriberActive: (subscriberId: string) => Promise<void>;
  deleteSubscriber: (subscriberId: string) => Promise<void>;
  updateServerConfig: (config: SelfHostedServerConfig) => void;
  exportJsonSnapshot: () => string;
  importJsonSnapshot: (jsonText: string) => Promise<{ ok: boolean; error?: string }>;
  resetAllToDefault: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | null>(null);

function loadStoredSession(): PortalUserSession | null {
  try {
    const raw = window.sessionStorage.getItem(CMS_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PortalUserSession;
  } catch {
    return null;
  }
}

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [serverConfig, setServerConfig] = useState<SelfHostedServerConfig>(() =>
    loadServerConfig()
  );
  const [dataset, setDataset] = useState<CmsDataset>(() =>
    buildDefaultCmsDataset()
  );
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [session, setSession] = useState<PortalUserSession | null>(() =>
    loadStoredSession()
  );

  const adapter = useMemo(() => createCmsAdapter(serverConfig), [serverConfig]);

  useEffect(() => {
    let active = true;
    adapter.loadDataset().then((loaded) => {
      if (!active) return;
      setDataset(loaded);
      setIsLoaded(true);
    });
    return () => {
      active = false;
    };
  }, [adapter]);

  const persistDataset = useCallback(
    async (
      updater: (prev: CmsDataset) => CmsDataset,
      activity?: { action: string; section: string; actorOverride?: string }
    ) => {
      const now = new Date().toISOString();
      const actorName =
        activity?.actorOverride || session?.name || session?.email || 'Admin SSG';
      const actorRole = session?.role || 'admin';

      let computedNext: CmsDataset | null = null;
      setDataset((prev) => {
        const updated = updater(prev);
        const nextLog: CmsActivityEntry[] = activity
          ? [
              {
                id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                actor: actorName,
                role: actorRole,
                action: activity.action,
                section: activity.section,
                timestamp: now,
              },
              ...updated.activityLog,
            ].slice(0, 40)
          : updated.activityLog;

        computedNext = {
          ...updated,
          updatedAt: now,
          updatedBy: actorName,
          activityLog: nextLog,
        };
        return computedNext;
      });

      if (computedNext) {
        await adapter.saveDataset(computedNext);
      }
    },
    [adapter, session]
  );

  const signIn = useCallback(
    (email: string, name: string, role: 'admin' | 'editor') => {
      const next: PortalUserSession = {
        email: email.trim(),
        name: name.trim() || email.split('@')[0],
        role,
        signedInAt: new Date().toISOString(),
      };
      setSession(next);
      try {
        window.sessionStorage.setItem(CMS_SESSION_KEY, JSON.stringify(next));
      } catch {
        // Ignore session storage errors
      }
    },
    []
  );

  const signOut = useCallback(() => {
    setSession(null);
    try {
      window.sessionStorage.removeItem(CMS_SESSION_KEY);
    } catch {
      // Ignore session storage errors
    }
  }, []);

  const updateContent = useCallback(
    async (
      updater: (
        prev: Record<Language, CorporateDictionary>
      ) => Record<Language, CorporateDictionary>,
      logAction: string,
      section: string
    ) => {
      await persistDataset(
        (prev) => ({
          ...prev,
          content: updater(prev.content),
        }),
        { action: logAction, section }
      );
    },
    [persistDataset]
  );

  const updateHeroSlides = useCallback(
    async (
      nextSlides: Record<Language, HeroSlideConfig[]>,
      logAction = 'Cập nhật danh sách Hero Slides trang chủ'
    ) => {
      await persistDataset(
        (prev) => ({
          ...prev,
          heroSlides: nextSlides,
        }),
        { action: logAction, section: 'Trang chủ · Hero' }
      );
    },
    [persistDataset]
  );

  const updateCaseStudies = useCallback(
    async (
      nextCases: Record<Language, CmsCaseStudyItem[]>,
      logAction = 'Cập nhật danh mục Case Study'
    ) => {
      await persistDataset(
        (prev) => ({
          ...prev,
          caseStudies: nextCases,
        }),
        { action: logAction, section: 'Case Study' }
      );
    },
    [persistDataset]
  );

  const submitLead = useCallback(
    async (input: SubmitLeadInput): Promise<LeadRecord> => {
      const record: LeadRecord = {
        id: `lead-${Date.now()}`,
        fullName: input.fullName.trim(),
        titleRole: input.titleRole.trim(),
        companyName: input.companyName.trim(),
        email: input.email.trim(),
        phone: input.phone.trim(),
        inquiryType: input.inquiryType,
        details: input.details.trim(),
        status: 'new',
        notes: '',
        sourcePage: input.sourcePage || 'Website · Trang Liên hệ',
        createdAt: new Date().toISOString(),
      };
      await persistDataset(
        (prev) => ({
          ...prev,
          leads: [record, ...prev.leads],
        }),
        {
          action: `Tiếp nhận yêu cầu tư vấn mới từ ${record.companyName}`,
          section: 'Hộp thư Leads',
          actorOverride: 'Website Public Form',
        }
      );
      return record;
    },
    [persistDataset]
  );

  const updateLead = useCallback(
    async (
      leadId: string,
      patch: { status?: LeadStatus; notes?: string }
    ) => {
      await persistDataset(
        (prev) => ({
          ...prev,
          leads: prev.leads.map((l) =>
            l.id === leadId ? { ...l, ...patch } : l
          ),
        }),
        {
          action: patch.status
            ? `Cập nhật trạng thái Lead sang "${patch.status}"`
            : 'Cập nhật ghi chú xử lý Lead',
          section: 'Hộp thư Leads',
        }
      );
    },
    [persistDataset]
  );

  const deleteLead = useCallback(
    async (leadId: string) => {
      await persistDataset(
        (prev) => ({
          ...prev,
          leads: prev.leads.filter((l) => l.id !== leadId),
        }),
        {
          action: 'Xóa bản ghi yêu cầu tư vấn',
          section: 'Hộp thư Leads',
        }
      );
    },
    [persistDataset]
  );

  const addSubscriber = useCallback(
    async (email: string, lang: Language) => {
      const normalized = email.trim().toLowerCase();
      if (!normalized) return;
      await persistDataset(
        (prev) => {
          const exists = prev.subscribers.some(
            (s) => s.email.toLowerCase() === normalized
          );
          if (exists) {
            return {
              ...prev,
              subscribers: prev.subscribers.map((s) =>
                s.email.toLowerCase() === normalized
                  ? { ...s, active: true, lang }
                  : s
              ),
            };
          }
          return {
            ...prev,
            subscribers: [
              {
                id: `sub-${Date.now()}`,
                email: normalized,
                lang,
                active: true,
                createdAt: new Date().toISOString(),
              },
              ...prev.subscribers,
            ],
          };
        },
        {
          action: `Yêu cầu nhận Hồ sơ Năng lực: ${normalized}`,
          section: 'Hồ sơ Năng lực (PDF)',
          actorOverride: 'Website Footer Form',
        }
      );
    },
    [persistDataset]
  );

  const toggleSubscriberActive = useCallback(
    async (subscriberId: string) => {
      await persistDataset(
        (prev) => ({
          ...prev,
          subscribers: prev.subscribers.map((s) =>
            s.id === subscriberId ? { ...s, active: !s.active } : s
          ),
        }),
        {
          action: 'Cập nhật trạng thái chăm sóc yêu cầu Hồ sơ Năng lực',
          section: 'Hồ sơ Năng lực (PDF)',
        }
      );
    },
    [persistDataset]
  );

  const deleteSubscriber = useCallback(
    async (subscriberId: string) => {
      await persistDataset(
        (prev) => ({
          ...prev,
          subscribers: prev.subscribers.filter((s) => s.id !== subscriberId),
        }),
        {
          action: 'Xóa email khỏi danh sách yêu cầu Hồ sơ Năng lực',
          section: 'Hồ sơ Năng lực (PDF)',
        }
      );
    },
    [persistDataset]
  );

  const updateServerConfigHandler = useCallback(
    (config: SelfHostedServerConfig) => {
      saveServerConfig(config);
      setServerConfig(config);
    },
    []
  );

  const exportJsonSnapshot = useCallback(() => {
    return JSON.stringify(dataset, null, 2);
  }, [dataset]);

  const importJsonSnapshot = useCallback(
    async (jsonText: string): Promise<{ ok: boolean; error?: string }> => {
      try {
        const parsed = JSON.parse(jsonText) as Partial<CmsDataset>;
        if (!parsed.content?.vi || !parsed.content?.en) {
          return {
            ok: false,
            error:
              'File JSON thiếu cấu trúc nội dung song ngữ (content.vi / content.en).',
          };
        }
        const fallback = buildDefaultCmsDataset();
        const merged: CmsDataset = {
          ...fallback,
          ...parsed,
          content: {
            vi: { ...fallback.content.vi, ...parsed.content.vi },
            en: { ...fallback.content.en, ...parsed.content.en },
          },
          heroSlides: parsed.heroSlides ?? fallback.heroSlides,
          caseStudies: parsed.caseStudies ?? fallback.caseStudies,
          leads: Array.isArray(parsed.leads) ? parsed.leads : fallback.leads,
          subscribers: Array.isArray(parsed.subscribers)
            ? parsed.subscribers
            : fallback.subscribers,
          activityLog: Array.isArray(parsed.activityLog)
            ? parsed.activityLog
            : fallback.activityLog,
        };
        await persistDataset(() => merged, {
          action: 'Nhập (Import) bản sao lưu dữ liệu CMS từ file JSON',
          section: 'Cấu hình & Đồng bộ',
        });
        return { ok: true };
      } catch (err) {
        return {
          ok: false,
          error:
            err instanceof Error
              ? `Lỗi cú pháp JSON: ${err.message}`
              : 'Không thể đọc file JSON.',
        };
      }
    },
    [persistDataset]
  );

  const resetAllToDefault = useCallback(async () => {
    const fresh = await adapter.resetDataset();
    setDataset(fresh);
  }, [adapter]);

  const value = useMemo<CmsContextValue>(
    () => ({
      dataset,
      isLoaded,
      serverConfig,
      session,
      signIn,
      signOut,
      updateContent,
      updateHeroSlides,
      updateCaseStudies,
      submitLead,
      updateLead,
      deleteLead,
      addSubscriber,
      toggleSubscriberActive,
      deleteSubscriber,
      updateServerConfig: updateServerConfigHandler,
      exportJsonSnapshot,
      importJsonSnapshot,
      resetAllToDefault,
    }),
    [
      dataset,
      isLoaded,
      serverConfig,
      session,
      signIn,
      signOut,
      updateContent,
      updateHeroSlides,
      updateCaseStudies,
      submitLead,
      updateLead,
      deleteLead,
      addSubscriber,
      toggleSubscriberActive,
      deleteSubscriber,
      updateServerConfigHandler,
      exportJsonSnapshot,
      importJsonSnapshot,
      resetAllToDefault,
    ]
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
};

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used inside CmsProvider');
  }
  return ctx;
}
