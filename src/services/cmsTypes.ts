import { CorporateDictionary, Language } from '../data/translations';
import { HeroSlideConfig } from '../data/heroSlides';
import { CaseStudyItem } from '../data/caseStudies';

export type PublishStatus = 'published' | 'draft';

export interface CmsCaseStudyItem extends CaseStudyItem {
  status?: PublishStatus;
  updatedAt?: string;
}

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'closed';

export interface LeadRecord {
  id: string;
  fullName: string;
  titleRole: string;
  companyName: string;
  email: string;
  phone: string;
  inquiryType: string;
  details: string;
  status: LeadStatus;
  notes: string;
  sourcePage: string;
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  lang: Language;
  active: boolean;
  createdAt: string;
}

export interface CmsActivityEntry {
  id: string;
  actor: string;
  role: 'admin' | 'editor';
  action: string;
  section: string;
  timestamp: string;
}

export interface SelfHostedServerConfig {
  mode: 'local' | 'api';
  apiBaseUrl: string;
  authHeaderName: string;
}

export interface CmsDataset {
  schemaVersion: number;
  updatedAt: string;
  updatedBy: string;
  content: Record<Language, CorporateDictionary>;
  heroSlides: Record<Language, HeroSlideConfig[]>;
  caseStudies: Record<Language, CmsCaseStudyItem[]>;
  leads: LeadRecord[];
  subscribers: NewsletterSubscriber[];
  activityLog: CmsActivityEntry[];
}

export interface PortalUserSession {
  email: string;
  name: string;
  role: 'admin' | 'editor';
  signedInAt: string;
}

export interface CmsStorageAdapter {
  readonly mode: 'local' | 'api';
  loadDataset(): Promise<CmsDataset>;
  saveDataset(dataset: CmsDataset): Promise<void>;
  resetDataset(): Promise<CmsDataset>;
}

export interface MediaAssetOption {
  id: string;
  label: string;
  category: string;
  url: string;
}
