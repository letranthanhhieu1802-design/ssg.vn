/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { ServicesPage } from './components/ServicesPage';
import { SolutionsPage } from './components/SolutionsPage';
import { TechnologyPage } from './components/TechnologyPage';
import { CaseStudiesPage } from './components/CaseStudiesPage';
import { CmsProvider, useCms } from './context/CmsContext';
import { Language, PageId } from './data/translations';
import {
  applyPageSeo,
  buildPathForRoute,
  parseRouteFromPathname,
} from './utils/seo';

const AdminPortal = lazy(() =>
  import('./components/admin/AdminPortal').then((m) => ({
    default: m.AdminPortal,
  }))
);

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

function getInitialRoute() {
  if (typeof window === 'undefined') {
    return {
      isAdmin: false,
      lang: 'vi' as Language,
      page: 'home' as PageId,
      subTabId: undefined,
    };
  }
  return parseRouteFromPathname(window.location.pathname);
}

function pushCleanPath(nextPath: string, replace = false) {
  try {
    if (
      typeof window !== 'undefined' &&
      window.location.pathname !== nextPath
    ) {
      if (replace) {
        window.history.replaceState({}, '', nextPath);
      } else {
        window.history.pushState({}, '', nextPath);
      }
    }
  } catch {
    // Ignore history restrictions inside sandboxed iframes
  }
}

function AppShell() {
  const { dataset } = useCms();
  const initial = useMemo(() => getInitialRoute(), []);
  const [lang, setLang] = useState<Language>(initial.lang);
  const [activePage, setActivePage] = useState<PageId>(initial.page);
  const [activeSubTab, setActiveSubTab] = useState<string | undefined>(
    initial.subTabId
  );
  const [showPortal, setShowPortal] = useState<boolean>(initial.isAdmin);
  const [routePulseKey, setRoutePulseKey] = useState<number>(0);
  const isFirstRenderRef = useRef<boolean>(true);

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      // Normalize alias paths (e.g. /technology -> /en/technology) on initial mount
      if (!initial.isAdmin) {
        pushCleanPath(
          buildPathForRoute(initial.page, initial.subTabId, initial.lang),
          true
        );
      }
      return;
    }
    setRoutePulseKey((k) => k + 1);
  }, [activePage, activeSubTab, lang, initial.isAdmin, initial.page, initial.subTabId, initial.lang]);

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseRouteFromPathname(window.location.pathname);
      setShowPortal(parsed.isAdmin);
      if (!parsed.isAdmin) {
        setLang(parsed.lang);
        setActivePage(parsed.page);
        setActiveSubTab(parsed.subTabId);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openPortal = () => {
    setShowPortal(true);
    pushCleanPath('/admin');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const exitPortal = () => {
    setShowPortal(false);
    pushCleanPath(buildPathForRoute(activePage, activeSubTab, lang));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const t = dataset.content[lang];
  const publishedCaseStudies = useMemo(
    () =>
      dataset.caseStudies[lang].filter(
        (item) => (item.status ?? 'published') === 'published'
      ),
    [dataset.caseStudies, lang]
  );

  // Sync document title, meta tags, OpenGraph, canonical URL, and Schema.org JSON-LD
  useEffect(() => {
    applyPageSeo({
      isAdmin: showPortal,
      lang,
      page: activePage,
      subTabId: activeSubTab,
      t,
      publishedCaseStudies,
    });
  }, [showPortal, lang, activePage, activeSubTab, t, publishedCaseStudies]);

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
    if (!showPortal) {
      pushCleanPath(buildPathForRoute(activePage, activeSubTab, nextLang));
    }
  };

  const handleNavigate = (page: PageId, subTabId?: string) => {
    let targetPage = page;
    let targetSubTab = subTabId;

    // Route 'industries' into 'solutions' (since Industries & Clients live inside Solutions)
    if (page === 'industries') {
      targetPage = 'solutions';
      targetSubTab = subTabId || 'industries';
    }
    // Route 'contact' into 'about' (since Contact lives inside About SSG)
    if (page === 'contact') {
      targetPage = 'about';
      targetSubTab = subTabId || 'contact';
    }

    setActivePage(targetPage);
    setActiveSubTab(targetSubTab);
    pushCleanPath(buildPathForRoute(targetPage, targetSubTab, lang));
  };

  const handleCaseUrlSync = (caseId?: string) => {
    setActiveSubTab(caseId);
    pushCleanPath(buildPathForRoute('case-studies', caseId, lang));
  };

  if (showPortal) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#0e1d2a] flex flex-col items-center justify-center text-white">
            <div className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#70CDDD]">
              SSG CONTENT PORTAL
            </div>
            <div className="mt-3 w-32 h-[2px] bg-white/15 overflow-hidden relative">
              <div className="absolute inset-y-0 left-0 w-1/2 bg-[#70CDDD] animate-pulse" />
            </div>
          </div>
        }
      >
        <AdminPortal onExitToWebsite={exitPortal} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-[#0e1d2a] text-[#0e1d2a] flex flex-col">
      {/* Hairline 2px GPU-accelerated top progress accent on route transitions */}
      {routePulseKey > 0 && (
        <motion.div
          key={routePulseKey}
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: [0, 0.78, 1], opacity: [1, 1, 0] }}
          transition={{
            duration: 0.65,
            times: [0, 0.58, 1],
            ease: EASE_OUT_EXPO,
          }}
          className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[100] pointer-events-none bg-gradient-to-r from-[#007B94] via-[#70CDDD] to-[#00FFFF]"
        />
      )}

      {/* Top Corporate Header with Flexport Mega-Menu */}
      <Navbar
        lang={lang}
        onLanguageChange={handleLanguageChange}
        activePage={activePage}
        onNavigate={handleNavigate}
        t={t}
      />

      {/* Instant Zero-Flash Page Container (calm GPU reveal, no white exit gap) */}
      <main className="flex-1 bg-[#FAF9F7]">
        <motion.div
          key={`${activePage}-${lang}`}
          initial={{ opacity: 0.84, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
        >
          {activePage === 'home' && (
            <HomePage
              t={t}
              customHeroSlides={dataset.heroSlides[lang]}
              onNavigate={handleNavigate}
            />
          )}
          {activePage === 'services' && (
            <ServicesPage
              t={t}
              initialTabId={activeSubTab}
              onNavigate={handleNavigate}
            />
          )}
          {activePage === 'solutions' && (
            <SolutionsPage
              t={t}
              initialTabId={activeSubTab}
              onNavigate={handleNavigate}
            />
          )}
          {activePage === 'technology' && (
            <TechnologyPage
              t={t}
              initialTabId={activeSubTab}
              onNavigate={handleNavigate}
            />
          )}
          {activePage === 'case-studies' && (
            <CaseStudiesPage
              lang={lang}
              t={t}
              customItems={publishedCaseStudies}
              initialSubTab={activeSubTab}
              onCaseUrlSync={handleCaseUrlSync}
              onNavigate={handleNavigate}
            />
          )}
          {activePage === 'about' && (
            <AboutPage
              t={t}
              initialTabId={activeSubTab}
              onNavigate={handleNavigate}
            />
          )}
        </motion.div>
      </main>

      {/* Corporate Sitemap Footer */}
      <Footer t={t} onNavigate={handleNavigate} onOpenPortal={openPortal} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CmsProvider>
        <AppShell />
      </CmsProvider>
    </MotionConfig>
  );
}
