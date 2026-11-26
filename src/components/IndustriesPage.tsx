import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CorporateDictionary, PageId } from '../data/translations';
import { PageHeader } from './PageHeader';

interface IndustriesPageProps {
  t: CorporateDictionary;
  initialSectorId?: string;
  onNavigate: (page: PageId, subTabId?: string) => void;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const IndustriesPage: React.FC<IndustriesPageProps> = ({
  t,
  initialSectorId,
  onNavigate,
}) => {
  const [viewMode, setViewMode] = useState<'sectors' | 'projects'>('sectors');
  const [selectedSectorId, setSelectedSectorId] = useState<string>(
    initialSectorId || t.industriesPage.sectors[0].id
  );

  useEffect(() => {
    if (
      initialSectorId &&
      t.industriesPage.sectors.some((sec) => sec.id === initialSectorId)
    ) {
      setViewMode('sectors');
      setSelectedSectorId(initialSectorId);
    }
  }, [initialSectorId, t.industriesPage.sectors]);

  const currentSector =
    t.industriesPage.sectors.find((sec) => sec.id === selectedSectorId) ||
    t.industriesPage.sectors[0];

  return (
    <div className="bg-[#F5F4F2] min-h-[75vh]">
      <PageHeader
        breadcrumbHome={t.breadcrumb.home}
        currentPageLabel={t.nav.industries}
        currentSubTabLabel={
          viewMode === 'sectors'
            ? t.industriesPage.sectorsTabLabel
            : t.industriesPage.projectsTabLabel
        }
        title={t.industriesPage.pageTitle}
        subtitle={t.industriesPage.pageSubtitle}
        onNavigateHome={() => onNavigate('home')}
      />

      {/* Horizontal Mode Switcher on Clean Solid Neutral */}
      <div className="bg-[#FAF9F7] border-b border-[#E5E3DF]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-wrap">
          <button
            type="button"
            onClick={() => setViewMode('sectors')}
            className={`relative oracle-tab transition-colors cursor-pointer ${
              viewMode === 'sectors'
                ? 'text-[#161513] font-bold'
                : 'text-[#59554E] font-normal hover:text-[#161513]'
            }`}
          >
            <span>
              {t.industriesPage.sectorsTabLabel} ({t.industriesPage.sectors.length})
            </span>
            {viewMode === 'sectors' && (
              <motion.div
                layoutId="industries-mode-tab"
                className="absolute bottom-[-1px] left-0 right-0 h-[3px] bg-[#007B94]"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('projects')}
            className={`relative oracle-tab transition-colors cursor-pointer ${
              viewMode === 'projects'
                ? 'text-[#161513] font-bold'
                : 'text-[#59554E] font-normal hover:text-[#161513]'
            }`}
          >
            <span>{t.industriesPage.projectsTabLabel}</span>
            {viewMode === 'projects' && (
              <motion.div
                layoutId="industries-mode-tab"
                className="absolute bottom-[-1px] left-0 right-0 h-[3px] bg-[#007B94]"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 md:py-16">
        <AnimatePresence mode="wait">
          {/* View 1: 11 Packaged Industry Verticals Directory */}
          {viewMode === 'sectors' ? (
            <motion.div
              key="sectors-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Left Sidebar: 11 Sectors inside Clean Panel */}
              <aside className="lg:col-span-4">
                <div className="redwood-panel overflow-hidden divide-y divide-[#ECE9E2]">
                  {t.industriesPage.sectors.map((sec, idx) => {
                    const isSelected = sec.id === currentSector.id;
                    const numLabel = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => setSelectedSectorId(sec.id)}
                        className={`w-full px-5 py-3.5 text-left transition-colors cursor-pointer block border-l-[3px] ${
                          isSelected
                            ? 'bg-[#0e1d2a] text-white border-l-[#00FFFF]'
                            : 'bg-white text-[#161513] border-l-transparent hover:bg-[#FAF9F7]'
                        }`}
                      >
                        <div
                          className={`text-[15px] ${
                            isSelected
                              ? 'font-bold text-white'
                              : 'font-bold text-[#161513]'
                          }`}
                        >
                          {numLabel}. {sec.name}
                        </div>
                        <div
                          className={`text-[12.5px] mt-0.5 ${
                            isSelected ? 'text-[#D5E1EC]' : 'text-[#59554E]'
                          }`}
                        >
                          {sec.englishSub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Right Pane: Sector Detail */}
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSector.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    className="space-y-6"
                  >
                    <div className="redwood-panel p-8">
                      <div className="text-[13px] font-semibold text-[#007B94] mb-1">
                        {currentSector.englishSub}
                      </div>
                      <h2 className="oracle-h2 text-[#161513]">
                        {currentSector.name}
                      </h2>
                      <div className="w-10 h-[3px] bg-[#007B94] my-4" />
                      <p className="oracle-body text-[#3F3C38]">
                        {currentSector.summary}
                      </p>
                    </div>

                    {/* Concise Core Processes */}
                    <div className="space-y-3">
                      <h3 className="oracle-h3 text-[#161513] px-1">
                        {t.industriesPage.processesLabel}
                      </h3>
                      <div className="space-y-3">
                        {currentSector.coreProcesses.map((proc, idx) => (
                          <div
                            key={idx}
                            className="redwood-card p-5 flex items-baseline gap-3"
                          >
                            <span className="text-[14px] font-bold text-[#007B94] tabular-nums shrink-0">
                              0{idx + 1}.
                            </span>
                            <p className="oracle-body text-[#3F3C38]">{proc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Applied Solutions & Modules */}
                    <div className="redwood-panel p-6 space-y-3">
                      <h4 className="oracle-h4 text-[#161513]">
                        {t.industriesPage.deployedModulesLabel}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {currentSector.oracleModulesUsed.map((mod, i) => (
                          <span
                            key={i}
                            className="px-3.5 py-1.5 rounded-[4px] bg-[#FAF9F7] border border-[#E5E3DF] oracle-meta font-semibold text-[#161513]"
                          >
                            {mod}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            /* View 2: Featured Enterprise Clients & Projects (Page 12 of Profile) */
            <motion.div
              key="projects-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="space-y-10"
            >
              {/* Client Directory by Industry Group */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {t.industriesPage.clientGroups.map((group, idx) => (
                  <div key={idx} className="redwood-panel p-6 space-y-4">
                    <div className="text-[14px] font-bold text-[#007B94] uppercase tracking-wide">
                      {group.category}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.clients.map((client) => (
                        <span
                          key={client}
                          className="px-3 py-1.5 rounded-[4px] bg-[#FAF9F7] border border-[#E5E3DF] text-[13.5px] font-semibold text-[#161513]"
                        >
                          {client}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Project Summaries */}
              <div className="space-y-5">
                {t.industriesPage.projects.map((prj) => (
                  <div key={prj.id} className="redwood-card p-6 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#ECE9E2]">
                      <h3 className="oracle-h3 text-[#161513]">{prj.sector}</h3>
                      <div className="oracle-meta font-bold text-[#007B94] bg-[#FAF9F7] px-3.5 py-1 rounded-[4px] border border-[#E5E3DF]">
                        {prj.platform}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                      <div className="md:col-span-4 space-y-1">
                        <div className="text-[12px] font-semibold uppercase tracking-wide text-[#78716C]">
                          {t.industriesPage.tableHeaders.profile}
                        </div>
                        <p className="oracle-meta text-[#161513] font-semibold">
                          {prj.clientProfile}
                        </p>
                      </div>

                      <div className="md:col-span-4 space-y-1">
                        <div className="text-[12px] font-semibold uppercase tracking-wide text-[#78716C]">
                          {t.industriesPage.tableHeaders.scope}
                        </div>
                        <p className="oracle-meta text-[#3F3C38]">{prj.scope}</p>
                      </div>

                      <div className="md:col-span-4 space-y-1">
                        <div className="text-[12px] font-semibold uppercase tracking-wide text-[#78716C]">
                          {t.industriesPage.tableHeaders.outcome}
                        </div>
                        <p className="oracle-meta text-[#161513]">
                          {prj.operationalOutcome}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
