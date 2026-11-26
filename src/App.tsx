/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { ServicesPage } from './components/ServicesPage';
import { SolutionsPage } from './components/SolutionsPage';
import { TechnologyPage } from './components/TechnologyPage';
import { CaseStudiesPage } from './components/CaseStudiesPage';
import { corporateContent, Language, PageId } from './data/translations';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function App() {
  const [lang, setLang] = useState<Language>('vi');
  const [activePage, setActivePage] = useState<PageId>('home');
  const [activeSubTab, setActiveSubTab] = useState<string | undefined>(
    undefined
  );

  const t = corporateContent[lang];

  const handleNavigate = (page: PageId, subTabId?: string) => {
    // Route 'industries' into 'solutions' (since Industries & Clients live inside Solutions)
    if (page === 'industries') {
      setActivePage('solutions');
      setActiveSubTab(subTabId || 'industries');
      return;
    }
    // Route 'contact' into 'about' (since Contact lives inside About SSG)
    if (page === 'contact') {
      setActivePage('about');
      setActiveSubTab(subTabId || 'contact');
      return;
    }

    setActivePage(page);
    setActiveSubTab(subTabId);
  };

  return (
    <div className="min-h-screen bg-white text-[#0e1d2a] flex flex-col">
      {/* Top Corporate Header with Flexport Mega-Menu */}
      <Navbar
        lang={lang}
        onLanguageChange={setLang}
        activePage={activePage}
        onNavigate={handleNavigate}
        t={t}
      />

      {/* Multi-Page Router Container with Smooth Page Transitions */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activePage}-${lang}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          >
            {activePage === 'home' && (
              <HomePage t={t} onNavigate={handleNavigate} />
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
                initialSubTab={activeSubTab}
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
        </AnimatePresence>
      </main>

      {/* Corporate Sitemap Footer */}
      <Footer t={t} onNavigate={handleNavigate} />
    </div>
  );
}
