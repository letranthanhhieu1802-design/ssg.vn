import { corporateContent } from '../data/translations';
import { getHeroSlides } from '../data/heroSlides';
import { caseStudiesContent } from '../data/caseStudies';
import caseBankingImg from '../assets/images/case_banking_hq_1795420319398.jpg';
import caseSteelImg from '../assets/images/case_steel_manufacturing_1795420319154.jpg';
import caseFmcgImg from '../assets/images/case_fmcg_supply_1795420319668.jpg';
import casePortImg from '../assets/images/case_energy_port_1795420319241.jpg';
import {
  CmsDataset,
  CmsStorageAdapter,
  MediaAssetOption,
  SelfHostedServerConfig,
} from './cmsTypes';

export const CMS_STORAGE_KEY = 'ssg_cms_dataset_v1';
export const CMS_CONFIG_KEY = 'ssg_cms_server_config_v1';
export const CMS_SESSION_KEY = 'ssg_cms_portal_session_v1';

export const BUNDLED_MEDIA_ASSETS: MediaAssetOption[] = [
  {
    id: 'case-banking',
    label: 'Trụ sở Ngân hàng & Tài chính',
    category: 'Case Study',
    url: caseBankingImg,
  },
  {
    id: 'case-steel',
    label: 'Nhà máy Thép & Sản xuất Công nghiệp',
    category: 'Case Study',
    url: caseSteelImg,
  },
  {
    id: 'case-fmcg',
    label: 'Trung tâm Kho vận FMCG & Bán lẻ',
    category: 'Case Study',
    url: caseFmcgImg,
  },
  {
    id: 'case-port',
    label: 'Cảng Năng lượng & Hạ tầng Logistics',
    category: 'Case Study',
    url: casePortImg,
  },
  {
    id: 'banner-home',
    label: 'Hero Trang chủ · Data Streams',
    category: 'Hero Banner',
    url: '/assets/aistudio/banner3_826fb0c7.jpg',
  },
  {
    id: 'banner-case',
    label: 'Hero Case Study · Optical Trails',
    category: 'Hero Banner',
    url: '/assets/aistudio/banner2_62141d3b.jpg',
  },
  {
    id: 'banner-services',
    label: 'Banner Dịch vụ & Chuyển đổi số',
    category: 'Hero Banner',
    url: '/assets/aistudio/banner1__1__309985a8.jpg',
  },
  {
    id: 'banner-solutions',
    label: 'Banner Giải pháp Doanh nghiệp',
    category: 'Hero Banner',
    url: '/assets/aistudio/banner1_a56ee58d.jpg',
  },
  {
    id: 'banner-tech',
    label: 'Banner Công nghệ Oracle & AI',
    category: 'Hero Banner',
    url: '/assets/aistudio/banner4_264012fd.jpg',
  },
];

function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

export function buildDefaultCmsDataset(): CmsDataset {
  const viContent = deepClone(corporateContent.vi);
  const enContent = deepClone(corporateContent.en);

  const viSlides = deepClone(
    getHeroSlides(
      true,
      viContent.home.heroKicker,
      viContent.home.heroHeading,
      viContent.home.primaryAction,
      viContent.home.secondaryAction
    )
  );
  const enSlides = deepClone(
    getHeroSlides(
      false,
      enContent.home.heroKicker,
      enContent.home.heroHeading,
      enContent.home.primaryAction,
      enContent.home.secondaryAction
    )
  );

  const viCases = deepClone(caseStudiesContent.vi.items).map((item) => ({
    ...item,
    status: 'published' as const,
    updatedAt: new Date().toISOString(),
  }));
  const enCases = deepClone(caseStudiesContent.en.items).map((item) => ({
    ...item,
    status: 'published' as const,
    updatedAt: new Date().toISOString(),
  }));

  return {
    schemaVersion: 1,
    updatedAt: new Date().toISOString(),
    updatedBy: 'SSG Content Portal',
    content: {
      vi: viContent,
      en: enContent,
    },
    heroSlides: {
      vi: viSlides,
      en: enSlides,
    },
    caseStudies: {
      vi: viCases,
      en: enCases,
    },
    leads: [],
    subscribers: [],
    activityLog: [],
  };
}

export function loadServerConfig(): SelfHostedServerConfig {
  const envUrl =
    (import.meta as unknown as { env?: Record<string, string | undefined> })
      ?.env?.VITE_CMS_API_URL || '';
  try {
    const raw = window.localStorage.getItem(CMS_CONFIG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SelfHostedServerConfig>;
      return {
        mode: parsed.mode === 'api' ? 'api' : 'local',
        apiBaseUrl: parsed.apiBaseUrl ?? envUrl,
        authHeaderName: parsed.authHeaderName || 'Authorization',
      };
    }
  } catch {
    // Ignore storage parse failures and fall back to defaults
  }
  return {
    mode: envUrl ? 'api' : 'local',
    apiBaseUrl: envUrl,
    authHeaderName: 'Authorization',
  };
}

export function saveServerConfig(config: SelfHostedServerConfig): void {
  try {
    window.localStorage.setItem(CMS_CONFIG_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors
  }
}

export class LocalStorageCmsAdapter implements CmsStorageAdapter {
  readonly mode = 'local' as const;

  async loadDataset(): Promise<CmsDataset> {
    const fallback = buildDefaultCmsDataset();
    try {
      const raw = window.localStorage.getItem(CMS_STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw) as Partial<CmsDataset>;
      if (!parsed || !parsed.content?.vi || !parsed.content?.en) {
        return fallback;
      }

      const cleanedLeads = Array.isArray(parsed.leads)
        ? parsed.leads.filter((l) => !l.id.startsWith('lead-seed-'))
        : [];
      const cleanedSubscribers = Array.isArray(parsed.subscribers)
        ? parsed.subscribers.filter((s) => !s.id.startsWith('sub-seed-'))
        : [];
      const cleanedActivity = Array.isArray(parsed.activityLog)
        ? parsed.activityLog.filter((a) => !a.id.startsWith('act-init-'))
        : [];

      const merged: CmsDataset = {
        ...fallback,
        ...parsed,
        content: {
          vi: { ...fallback.content.vi, ...parsed.content.vi },
          en: { ...fallback.content.en, ...parsed.content.en },
        },
        heroSlides: {
          vi:
            parsed.heroSlides?.vi && parsed.heroSlides.vi.length > 0
              ? parsed.heroSlides.vi
              : fallback.heroSlides.vi,
          en:
            parsed.heroSlides?.en && parsed.heroSlides.en.length > 0
              ? parsed.heroSlides.en
              : fallback.heroSlides.en,
        },
        caseStudies: {
          vi: parsed.caseStudies?.vi ?? fallback.caseStudies.vi,
          en: parsed.caseStudies?.en ?? fallback.caseStudies.en,
        },
        leads: cleanedLeads,
        subscribers: cleanedSubscribers,
        activityLog: cleanedActivity,
      };

      // Persist stripped state if any legacy seed records were removed
      if (
        (parsed.leads?.length || 0) !== cleanedLeads.length ||
        (parsed.subscribers?.length || 0) !== cleanedSubscribers.length ||
        (parsed.activityLog?.length || 0) !== cleanedActivity.length
      ) {
        window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(merged));
      }

      return merged;
    } catch {
      return fallback;
    }
  }

  async saveDataset(dataset: CmsDataset): Promise<void> {
    window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(dataset));
  }

  async resetDataset(): Promise<CmsDataset> {
    const fresh = buildDefaultCmsDataset();
    window.localStorage.removeItem(CMS_STORAGE_KEY);
    return fresh;
  }
}

/**
 * Self-hosted REST API Adapter for SSG's future on-premise / private-cloud server.
 * Expects standard JSON endpoints:
 *   GET  {apiBaseUrl}/snapshot -> CmsDataset
 *   PUT  {apiBaseUrl}/snapshot -> 200 OK
 * Falls back gracefully to local cache if the internal server is unreachable.
 */
export class SelfHostedApiCmsAdapter implements CmsStorageAdapter {
  readonly mode = 'api' as const;
  private readonly fallback = new LocalStorageCmsAdapter();

  constructor(private readonly config: SelfHostedServerConfig) {}

  private get baseUrl(): string {
    return this.config.apiBaseUrl.replace(/\/+$/, '');
  }

  async loadDataset(): Promise<CmsDataset> {
    if (!this.baseUrl) return this.fallback.loadDataset();
    try {
      const res = await fetch(`${this.baseUrl}/snapshot`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as CmsDataset;
      await this.fallback.saveDataset(data);
      return data;
    } catch {
      return this.fallback.loadDataset();
    }
  }

  async saveDataset(dataset: CmsDataset): Promise<void> {
    await this.fallback.saveDataset(dataset);
    if (!this.baseUrl) return;
    const res = await fetch(`${this.baseUrl}/snapshot`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dataset),
    });
    if (!res.ok) {
      throw new Error(`API server trả về mã lỗi HTTP ${res.status}`);
    }
  }

  async resetDataset(): Promise<CmsDataset> {
    const fresh = await this.fallback.resetDataset();
    if (this.baseUrl) {
      await fetch(`${this.baseUrl}/snapshot`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fresh),
      });
    }
    return fresh;
  }
}

export function createCmsAdapter(
  config: SelfHostedServerConfig
): CmsStorageAdapter {
  if (config.mode === 'api' && config.apiBaseUrl.trim()) {
    return new SelfHostedApiCmsAdapter(config);
  }
  return new LocalStorageCmsAdapter();
}
