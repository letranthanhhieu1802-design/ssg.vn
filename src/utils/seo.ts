import { CorporateDictionary, Language, PageId } from '../data/translations';
import { CmsCaseStudyItem } from '../services/cmsTypes';

export const SITE_ORIGIN = 'https://ssg.vn';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/assets/aistudio/banner1_a56ee58d.jpg`;

export interface ParsedRoute {
  isAdmin: boolean;
  lang: Language;
  page: PageId;
  subTabId?: string;
}

const VI_PAGE_TO_PATH: Record<PageId, string> = {
  home: '/',
  solutions: '/giai-phap',
  services: '/dich-vu',
  technology: '/cong-nghe',
  'case-studies': '/du-an',
  about: '/ve-ssg',
  industries: '/giai-phap/nganh-nghe',
  contact: '/ve-ssg/lien-he',
};

const EN_PAGE_TO_PATH: Record<PageId, string> = {
  home: '/en',
  solutions: '/en/solutions',
  services: '/en/services',
  technology: '/en/technology',
  'case-studies': '/en/case-studies',
  about: '/en/about',
  industries: '/en/solutions/industries',
  contact: '/en/about/contact',
};

const SUB_TAB_TO_VI_SLUG: Record<string, string> = {
  contact: 'lien-he',
  industries: 'nganh-nghe',
  products: 'san-pham',
  clients: 'khach-hang',
};

const VI_SLUG_TO_SUB_TAB: Record<string, string> = {
  'lien-he': 'contact',
  'nganh-nghe': 'industries',
  'san-pham': 'products',
  'khach-hang': 'clients',
};

const ENGLISH_TOP_LEVEL_SLUGS = new Set([
  'solutions',
  'services',
  'technology',
  'case-studies',
  'about',
  'industries',
  'contact',
]);

function isCleanSlug(value: string): boolean {
  return /^[a-z0-9-]+$/i.test(value);
}

export function buildPathForRoute(
  page: PageId,
  subTabId?: string,
  lang: Language = 'vi'
): string {
  const isEn = lang === 'en';
  if (page === 'home') return isEn ? '/en' : '/';
  if (page === 'industries') {
    return isEn ? '/en/solutions/industries' : '/giai-phap/nganh-nghe';
  }
  if (page === 'contact') {
    return isEn ? '/en/about/contact' : '/ve-ssg/lien-he';
  }

  const base = (isEn ? EN_PAGE_TO_PATH[page] : VI_PAGE_TO_PATH[page]) || (isEn ? '/en' : '/');
  if (!subTabId) return base;

  // If HomePage challenge inquiry text is passed into 'about', keep the URL clean as contact
  if (page === 'about' && !isCleanSlug(subTabId)) {
    return isEn ? '/en/about/contact' : '/ve-ssg/lien-he';
  }

  const normalizedSub = VI_SLUG_TO_SUB_TAB[subTabId] || subTabId;
  const localizedSub = isEn
    ? normalizedSub
    : SUB_TAB_TO_VI_SLUG[normalizedSub] || normalizedSub;

  return `${base}/${encodeURIComponent(localizedSub)}`;
}

export function parseRouteFromPathname(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/admin' || clean.startsWith('/admin/')) {
    return { isAdmin: true, lang: 'vi', page: 'home' };
  }

  const rawSegments = clean.split('/').filter(Boolean);
  let lang: Language = 'vi';
  let segments = rawSegments;

  const head = (rawSegments[0] || '').toLowerCase();
  if (head === 'en') {
    lang = 'en';
    segments = rawSegments.slice(1);
  } else if (head === 'vi') {
    lang = 'vi';
    segments = rawSegments.slice(1);
  } else if (ENGLISH_TOP_LEVEL_SLUGS.has(head)) {
    lang = 'en';
  }

  const first = (segments[0] || '').toLowerCase();
  const rawSecond = segments[1] ? decodeURIComponent(segments[1]) : undefined;
  const second = rawSecond
    ? VI_SLUG_TO_SUB_TAB[rawSecond.toLowerCase()] || rawSecond
    : undefined;

  switch (first) {
    case '':
      return { isAdmin: false, lang, page: 'home' };
    case 'giai-phap':
    case 'solutions':
      return { isAdmin: false, lang, page: 'solutions', subTabId: second };
    case 'nganh-nghe':
    case 'industries':
      return {
        isAdmin: false,
        lang,
        page: 'solutions',
        subTabId: second || 'industries',
      };
    case 'dich-vu':
    case 'services':
      return { isAdmin: false, lang, page: 'services', subTabId: second };
    case 'cong-nghe':
    case 'technology':
      return { isAdmin: false, lang, page: 'technology', subTabId: second };
    case 'du-an':
    case 'case-studies':
      return { isAdmin: false, lang, page: 'case-studies', subTabId: second };
    case 've-ssg':
    case 'about':
      return { isAdmin: false, lang, page: 'about', subTabId: second };
    case 'lien-he':
    case 'contact':
      return { isAdmin: false, lang, page: 'about', subTabId: 'contact' };
    default:
      return { isAdmin: false, lang, page: 'home' };
  }
}

function toAbsoluteUrl(urlOrPath?: string): string {
  if (!urlOrPath) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  if (urlOrPath.startsWith('/')) return `${SITE_ORIGIN}${urlOrPath}`;
  return DEFAULT_OG_IMAGE;
}

function upsertMeta(
  attr: 'name' | 'property',
  key: string,
  content: string
): void {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertHreflangLink(hreflang: string, href: string | null): void {
  const selector = `link[rel="alternate"][hreflang="${hreflang}"]`;
  const existing = document.head.querySelector<HTMLLinkElement>(selector);
  if (!href) {
    existing?.remove();
    return;
  }
  let link = existing;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', hreflang);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertDynamicJsonLd(payload: Record<string, unknown> | null): void {
  const id = 'ssg-dynamic-jsonld';
  const existing = document.getElementById(id);
  if (!payload) {
    existing?.remove();
    return;
  }
  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

interface ApplySeoOptions {
  isAdmin: boolean;
  lang: Language;
  page: PageId;
  subTabId?: string;
  t: CorporateDictionary;
  publishedCaseStudies: CmsCaseStudyItem[];
}

export function applyPageSeo({
  isAdmin,
  lang,
  page,
  subTabId,
  t,
  publishedCaseStudies,
}: ApplySeoOptions): void {
  if (typeof document === 'undefined') return;

  const isVi = lang === 'vi';
  document.documentElement.lang = isVi ? 'vi' : 'en';

  // Admin portal should never be indexed by search engines or AI crawlers
  if (isAdmin) {
    document.title = 'Cổng Quản trị Nội dung SSG | Admin Portal';
    upsertMeta('name', 'robots', 'noindex, nofollow, noarchive');
    upsertMeta(
      'name',
      'description',
      'Hệ thống quản trị nội dung nội bộ của Công ty Cổ phần Giải pháp Quản lý SSG.'
    );
    upsertCanonical(`${SITE_ORIGIN}/admin`);
    upsertHreflangLink('vi', null);
    upsertHreflangLink('en', null);
    upsertHreflangLink('x-default', null);
    upsertDynamicJsonLd(null);
    return;
  }

  upsertMeta(
    'name',
    'robots',
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );

  let title = isVi
    ? 'SSG JSC – Đối tác Tư vấn & Triển khai Oracle ERP tại Việt Nam'
    : 'SSG JSC – Enterprise Oracle ERP & Digital Transformation Partner';
  let description = isVi
    ? 'Công ty Cổ phần Giải pháp Quản lý SSG (từ 2007) chuyên tư vấn & triển khai Oracle ERP, Hyperion EPM, SCM, FSS, tích hợp hệ thống và giải pháp AI doanh nghiệp.'
    : 'SSG Management Solution JSC (est. 2007) delivers Oracle ERP, Hyperion EPM, SCM, system integration, and enterprise AI solutions for leading organizations in Vietnam.';
  let ogType: 'website' | 'article' = 'website';
  let ogImage = DEFAULT_OG_IMAGE;

  let effectiveSubTab = subTabId;
  let canonicalPath = buildPathForRoute(page, effectiveSubTab, lang);

  const breadcrumbs: { name: string; item: string }[] = [
    {
      name: isVi ? 'Trang chủ' : 'Home',
      item: `${SITE_ORIGIN}${buildPathForRoute('home', undefined, lang)}`,
    },
  ];

  let pageEntity: Record<string, unknown> | null = null;

  if (page === 'services') {
    const activeService = subTabId
      ? t.servicesPage.tabs.find((s) => s.id === subTabId)
      : undefined;
    title = activeService
      ? `${activeService.title} | ${isVi ? 'Dịch vụ SSG' : 'SSG Services'}`
      : isVi
        ? 'Dịch vụ Tư vấn, Triển khai ERP & Tích hợp Hệ thống | SSG'
        : 'Enterprise ERP Implementation, Outsourcing & Integration | SSG';
    description = activeService
      ? activeService.overview
      : isVi
        ? '4 dịch vụ cốt lõi của SSG: Triển khai giải pháp quản trị doanh nghiệp ERP, phát triển ứng dụng theo yêu cầu, thuê ngoài CNTT và tích hợp hệ thống.'
        : 'SSG’s 4 core services: Enterprise ERP implementation, custom application development, IT outsourcing, and enterprise system integration.';
    breadcrumbs.push({
      name: t.nav.services,
      item: `${SITE_ORIGIN}${buildPathForRoute('services', undefined, lang)}`,
    });
    if (activeService) {
      breadcrumbs.push({
        name: activeService.title,
        item: `${SITE_ORIGIN}${buildPathForRoute('services', activeService.id, lang)}`,
      });
    }
    pageEntity = {
      '@type': 'CollectionPage',
      name: title,
      description,
      inLanguage: isVi ? 'vi' : 'en',
      url: `${SITE_ORIGIN}${canonicalPath}`,
      mainEntity: {
        '@type': 'OfferCatalog',
        name: isVi ? 'Dịch vụ Cốt lõi SSG' : 'SSG Core Services',
        itemListElement: t.servicesPage.tabs.map((srv, idx) => ({
          '@type': 'Service',
          position: idx + 1,
          name: srv.title,
          description: srv.overview,
          provider: { '@id': `${SITE_ORIGIN}/#organization` },
        })),
      },
    };
  } else if (page === 'solutions') {
    const activeSol = subTabId
      ? t.solutionsPage.tabs.find((s) => s.id === subTabId)
      : undefined;
    title = activeSol
      ? `${activeSol.name.replace(/^\d+\.\s*/, '')} | ${isVi ? 'Giải pháp SSG' : 'SSG Solutions'}`
      : isVi
        ? 'Hệ sinh thái Giải pháp ERP, EPM, SCM & Sản phẩm SSG'
        : 'Enterprise Solutions Architecture & Proprietary Products | SSG';
    description = activeSol
      ? activeSol.overview
      : isVi
        ? '6 nhóm giải pháp quản trị doanh nghiệp chuẩn quốc tế cùng 7 sản phẩm tự phát triển của SSG (Digital Office, Payment Hub, MDM, Procurement Suite, POS).'
        : '6 integrated enterprise management solution pillars and 7 proprietary SSG products extending Core ERP ecosystems.';
    breadcrumbs.push({
      name: t.nav.solutions,
      item: `${SITE_ORIGIN}${buildPathForRoute('solutions', undefined, lang)}`,
    });
    pageEntity = {
      '@type': 'CollectionPage',
      name: title,
      description,
      inLanguage: isVi ? 'vi' : 'en',
      url: `${SITE_ORIGIN}${canonicalPath}`,
      mainEntity: {
        '@type': 'ItemList',
        name: isVi ? 'Hệ sinh thái Giải pháp & Sản phẩm SSG' : 'SSG Solutions & Products',
        itemListElement: t.home.ssgProducts.map((prod, idx) => ({
          '@type': 'SoftwareApplication',
          position: idx + 1,
          name: prod.name,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          description: prod.tag,
        })),
      },
    };
  } else if (page === 'technology') {
    title = isVi
      ? 'Nền tảng Công nghệ & 12 Đối tác Giải pháp Quốc tế | SSG'
      : 'Enterprise Technology Stack & 12 Global Platforms | SSG';
    description = isVi
      ? 'Triển khai và tích hợp 12 nền tảng hàng đầu: Oracle ERP, Hyperion, NetSuite, Siemens, Kinaxis, Microsoft, ManageEngine cùng công nghệ Low-Code & AI.'
      : 'Implementation and integration across 12 global enterprise platforms: Oracle, Microsoft, Siemens, Kinaxis, ManageEngine, SAS, Low-Code, and Enterprise AI.';
    breadcrumbs.push({
      name: t.nav.technology,
      item: `${SITE_ORIGIN}${buildPathForRoute('technology', undefined, lang)}`,
    });
    pageEntity = {
      '@type': 'WebPage',
      name: title,
      description,
      inLanguage: isVi ? 'vi' : 'en',
      url: `${SITE_ORIGIN}${canonicalPath}`,
    };
  } else if (page === 'case-studies') {
    const matchedCase = subTabId
      ? publishedCaseStudies.find((item) => item.id === subTabId)
      : undefined;

    breadcrumbs.push({
      name: t.nav.caseStudies,
      item: `${SITE_ORIGIN}${buildPathForRoute('case-studies', undefined, lang)}`,
    });

    if (matchedCase) {
      effectiveSubTab = matchedCase.id;
      canonicalPath = buildPathForRoute('case-studies', matchedCase.id, lang);
      ogType = 'article';
      ogImage = toAbsoluteUrl(matchedCase.image);
      title = `${matchedCase.title} | ${isVi ? 'Case Study SSG' : 'SSG Case Study'}`;
      description = matchedCase.summary || description;
      breadcrumbs.push({
        name: matchedCase.title,
        item: `${SITE_ORIGIN}${canonicalPath}`,
      });
      pageEntity = {
        '@type': 'Article',
        headline: matchedCase.title,
        description: matchedCase.summary,
        image: ogImage,
        inLanguage: isVi ? 'vi' : 'en',
        dateModified: matchedCase.updatedAt || '2026-11-26',
        author: { '@id': `${SITE_ORIGIN}/#organization` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        mainEntityOfPage: `${SITE_ORIGIN}${canonicalPath}`,
        about: [matchedCase.sectorLabel, matchedCase.platform].filter(Boolean),
      };
    } else {
      effectiveSubTab = undefined;
      canonicalPath = buildPathForRoute('case-studies', undefined, lang);
      title = isVi
        ? 'Dự án Tiêu biểu (Case Study) Triển khai ERP & Chuyển đổi số | SSG'
        : 'Enterprise ERP & Digital Transformation Case Studies | SSG';
      description = isVi
        ? 'Khám phá các dự án triển khai Oracle ERP, Hyperion EPM, SCM, Payment Hub và IFRS thực tế của SSG tại các ngân hàng và tập đoàn lớn tại Việt Nam.'
        : 'Explore verified Oracle ERP, Hyperion EPM, SCM, Payment Hub, and IFRS case studies delivered by SSG across Vietnamese banks and enterprise groups.';
      pageEntity = {
        '@type': 'CollectionPage',
        name: title,
        description,
        inLanguage: isVi ? 'vi' : 'en',
        url: `${SITE_ORIGIN}${canonicalPath}`,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: publishedCaseStudies.map((cs, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: cs.title,
            url: `${SITE_ORIGIN}${buildPathForRoute('case-studies', cs.id, lang)}`,
          })),
        },
      };
    }
  } else if (page === 'about') {
    const isContact = subTabId === 'contact' || (Boolean(subTabId) && !isCleanSlug(subTabId!));
    title = isContact
      ? isVi
        ? 'Liên hệ Tư vấn & Văn phòng TP.HCM, Hà Nội | SSG JSC'
        : 'Contact SSG Consulting & Vietnam Offices | SSG JSC'
      : isVi
        ? 'Về SSG JSC – 19+ Năm Tư vấn & Triển khai ERP (Từ 2007)'
        : 'About SSG JSC – 19+ Years of IT & ERP Consulting (Est. 2007)';
    description = isContact
      ? isVi
        ? 'Gửi yêu cầu tư vấn / hồ sơ mời thầu (RFP) trực tiếp cho đội ngũ chuyên gia SSG tại Trụ sở TP.HCM và Văn phòng Hà Nội. Hotline: (84-28) 3547 2425.'
        : 'Submit consultation or RFP inquiries directly to SSG’s Ho Chi Minh City HQ and Hanoi Branch. Email: contact@ssg.vn.'
      : isVi
        ? 'Tìm hiểu lịch sử phát triển từ 2007, đội ngũ 50+ chuyên gia tư vấn và 30+ kỹ thuật viên cùng văn hóa hợp tác của Công ty Cổ phần Giải pháp Quản lý SSG.'
        : 'Discover SSG JSC’s journey since 2007, our 50+ solution consultants and 30+ engineers, and our commitment to enterprise clients in Vietnam.';
    breadcrumbs.push({
      name: isContact ? (isVi ? 'Liên hệ' : 'Contact') : t.nav.about,
      item: `${SITE_ORIGIN}${canonicalPath}`,
    });
    pageEntity = {
      '@type': isContact ? 'ContactPage' : 'AboutPage',
      name: title,
      description,
      inLanguage: isVi ? 'vi' : 'en',
      url: `${SITE_ORIGIN}${canonicalPath}`,
    };
  }

  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;
  const viAlternateUrl = `${SITE_ORIGIN}${buildPathForRoute(page, effectiveSubTab, 'vi')}`;
  const enAlternateUrl = `${SITE_ORIGIN}${buildPathForRoute(page, effectiveSubTab, 'en')}`;

  document.title = title;
  upsertCanonical(canonicalUrl);
  upsertHreflangLink('vi', viAlternateUrl);
  upsertHreflangLink('en', enAlternateUrl);
  upsertHreflangLink('x-default', viAlternateUrl);
  upsertMeta('name', 'description', description);

  // OpenGraph metadata
  upsertMeta('property', 'og:type', ogType);
  upsertMeta('property', 'og:site_name', 'SSG JSC');
  upsertMeta('property', 'og:locale', isVi ? 'vi_VN' : 'en_US');
  upsertMeta('property', 'og:locale:alternate', isVi ? 'en_US' : 'vi_VN');
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', ogImage);
  upsertMeta('property', 'og:image:alt', title);

  // Twitter / X metadata
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', ogImage);

  // Dynamic JSON-LD (Breadcrumbs + Current Page / Article Schema)
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: crumb.item,
      })),
    },
  ];
  if (pageEntity) {
    graph.push(pageEntity);
  }

  upsertDynamicJsonLd({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}
