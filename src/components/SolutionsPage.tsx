import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CorporateDictionary, PageId } from '../data/translations';
import { solutionModuleDetails } from '../data/solutionModuleDetails';
import { ssgProductDetails } from '../data/ssgProductDetails';
import { ClientLogoCell } from './ClientLogoSprite';
import { OracleSolutionsExplorer } from './OracleSolutionsExplorer';
import { DeliveryWorkflowSection } from './DeliveryWorkflowSection';
import { MobileMasterSelector } from './MobileMasterSelector';
import { MobileSwipeDeck } from './MobileSwipeDeck';

interface SolutionsPageProps {
  t: CorporateDictionary;
  initialTabId?: string;
  onNavigate: (page: PageId, subTabId?: string) => void;
}

const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];
const TECH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type SolutionsSectionMode = 'solutions' | 'products' | 'industries' | 'clients';

export const SolutionsPage: React.FC<SolutionsPageProps> = ({
  t,
  initialTabId,
  onNavigate,
}) => {
  const isVi = t.nav.home === 'Trang chủ';

  const [sectionMode, setSectionMode] =
    useState<SolutionsSectionMode>('solutions');
  const [activeSolId, setActiveSolId] = useState<string>(
    t.solutionsPage.tabs[0].id
  );
  const [activeModuleCode, setActiveModuleCode] = useState<string>(
    t.solutionsPage.tabs[0].functionalModules[0].code
  );
  const [activeProductName, setActiveProductName] = useState<string>(
    t.home.ssgProducts[0].name
  );
  const [selectedSectorId, setSelectedSectorId] = useState<string>(
    t.industriesPage.sectors[0].id
  );

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroBgLayerRef = useRef<HTMLDivElement | null>(null);
  const heroCardLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!initialTabId) return;

    if (initialTabId === 'products') {
      setSectionMode('products');
      return;
    }
    if (initialTabId === 'industries') {
      setSectionMode('industries');
      return;
    }
    if (initialTabId === 'clients' || initialTabId === 'projects') {
      setSectionMode('clients');
      return;
    }

    if (t.solutionsPage.tabs.some((tab) => tab.id === initialTabId)) {
      setSectionMode('solutions');
      setActiveSolId(initialTabId);
      return;
    }

    if (t.industriesPage.sectors.some((sec) => sec.id === initialTabId)) {
      setSectionMode('industries');
      setSelectedSectorId(initialTabId);
      return;
    }
  }, [initialTabId, t.solutionsPage.tabs, t.industriesPage.sectors]);

  // Subtle GPU-composited mouse & scroll parallax matching HomePage, ServicesPage & TechnologyPage Hero
  useEffect(() => {
    const section = heroSectionRef.current;
    if (!section) return;
    if (!window.matchMedia('(hover: hover)').matches) return;

    let animationFrameId = 0;
    const parallax = {
      targetX: 0,
      targetY: 0,
      currentX: 0,
      currentY: 0,
      scrollY: 0,
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      parallax.targetX =
        (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      parallax.targetY =
        (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    };

    const handleMouseLeave = () => {
      parallax.targetX = 0;
      parallax.targetY = 0;
    };

    const handleScroll = () => {
      parallax.scrollY = Math.min(window.scrollY, 700);
    };

    section.addEventListener('mousemove', handleMouseMove);
    section.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const render = () => {
      parallax.currentX += (parallax.targetX - parallax.currentX) * 0.06;
      parallax.currentY += (parallax.targetY - parallax.currentY) * 0.06;

      if (heroBgLayerRef.current) {
        const bgX = -parallax.currentX * 14;
        const bgY = -parallax.currentY * 10 + parallax.scrollY * 0.14;
        heroBgLayerRef.current.style.transform = `translate3d(${bgX.toFixed(
          2
        )}px, ${bgY.toFixed(2)}px, 0) scale(1.04)`;
      }

      if (heroCardLayerRef.current) {
        const cardX = parallax.currentX * 4.5;
        const cardY = parallax.currentY * 3.5;
        heroCardLayerRef.current.style.transform = `translate3d(${cardX.toFixed(
          2
        )}px, ${cardY.toFixed(2)}px, 0)`;
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('scroll', handleScroll);
      section.removeEventListener('mousemove', handleMouseMove);
      section.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const currentSol =
    t.solutionsPage.tabs.find((tab) => tab.id === activeSolId) ||
    t.solutionsPage.tabs[0];

  const currentModule =
    currentSol.functionalModules.find((m) => m.code === activeModuleCode) ||
    currentSol.functionalModules[0];

  const langKey = isVi ? 'vi' : 'en';
  const currentModuleDetail =
    solutionModuleDetails[langKey][currentModule.code];

  const handleSelectSolutionGroup = (
    groupId: string,
    subSolutionName?: string
  ) => {
    setActiveSolId(groupId);
    const targetGroup =
      t.solutionsPage.tabs.find((tab) => tab.id === groupId) ||
      t.solutionsPage.tabs[0];

    if (subSolutionName) {
      const normalized = subSolutionName.toLowerCase().trim();
      const matched = targetGroup.functionalModules.find((mod) => {
        const modName = mod.name.toLowerCase();
        return modName.includes(normalized) || normalized.includes(modName);
      });
      setActiveModuleCode(
        matched ? matched.code : targetGroup.functionalModules[0].code
      );
    } else {
      setActiveModuleCode(targetGroup.functionalModules[0].code);
    }
  };

  const currentProduct =
    t.home.ssgProducts.find((p) => p.name === activeProductName) ||
    t.home.ssgProducts[0];

  const currentProductDetail =
    ssgProductDetails[langKey][currentProduct.name];

  const currentSector =
    t.industriesPage.sectors.find((sec) => sec.id === selectedSectorId) ||
    t.industriesPage.sectors[0];

  const modeTabs: {
    id: SolutionsSectionMode;
    label: string;
  }[] = [
    {
      id: 'solutions',
      label: isVi ? 'Nhóm Giải pháp' : 'Solution Groups',
    },
    {
      id: 'products',
      label: isVi ? 'Sản phẩm SSG' : 'SSG Products',
    },
    {
      id: 'industries',
      label: isVi ? 'Ngành nghề' : 'Industries',
    },
    {
      id: 'clients',
      label: isVi ? 'Khách hàng & Dự án' : 'Clients & Projects',
    },
  ];

  const scrollToSolutions = (mode?: SolutionsSectionMode) => {
    if (mode) {
      setSectionMode(mode);
    }
    const el = document.getElementById('solutions-content');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#F5F4F2] min-h-[75vh]">
      {/* Full-Bleed Frosted Editorial Glass Hero (Matching Home, Services & Technology Hero) */}
      <section
        ref={heroSectionRef}
        className="relative overflow-hidden bg-[#020810] text-white pt-24 pb-12 sm:pt-32 sm:pb-20 md:pt-36 md:pb-28 lg:min-h-[620px] flex items-center border-b border-[#1c314a]"
      >
        {/* Parallax Background Artwork */}
        <div
          ref={heroBgLayerRef}
          className="pointer-events-none absolute inset-0 will-change-transform scale-[1.04]"
        >
          <img
            src="/assets/aistudio/banner1_a56ee58d.jpg"
            alt={t.solutionsPage.pageTitle}
            className="w-full h-full object-cover object-center select-none"
          />
        </div>

        {/* Subtle left-side contrast gradient preserving the luminous globe & fiber streams on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#06111c]/70 via-[#06111c]/22 to-transparent pointer-events-none" />

        {/* Left Frosted Glass Content Box */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
          <div ref={heroCardLayerRef} className="will-change-transform">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, ease: EASE_SMOOTH }}
              className="relative max-w-[560px] bg-[#0e1d2a]/78 backdrop-blur-md p-6 sm:p-10 md:p-12"
            >
              {/* Subtle 1px Top Specular Edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-[#70CDDD]/45 via-white/15 to-transparent"
              />

              <div className="oracle-eyebrow text-[#70CDDD] mb-3">
                VALUE CHAIN · SSG PRODUCTS · INDUSTRIES
              </div>

              <h1 className="oracle-h1 text-white text-balance mb-5">
                {t.solutionsPage.pageTitle}
              </h1>

              {/* Interactive Quick-Jump Solution Pillars */}
              <div className="hidden sm:flex flex-wrap items-center gap-y-1.5 text-[13px] sm:text-[13.5px] font-mono tracking-[0.04em] text-white/85 mb-8 leading-[1.7]">
                {[
                  {
                    label: 'OPERATION · FINANCIAL · GROWTH',
                    mode: 'solutions' as SolutionsSectionMode,
                  },
                  {
                    label: 'SSG PACKAGED SUITES',
                    mode: 'products' as SolutionsSectionMode,
                  },
                  {
                    label: '11 INDUSTRIES · ENTERPRISE CLIENTS',
                    mode: 'industries' as SolutionsSectionMode,
                  },
                ].map((cap, idx, arr) => (
                  <React.Fragment key={cap.label}>
                    <button
                      type="button"
                      onClick={() => scrollToSolutions(cap.mode)}
                      className="hover:text-[#70CDDD] underline-offset-4 hover:underline transition-colors duration-150 cursor-pointer text-left"
                    >
                      {cap.label}
                    </button>
                    {idx < arr.length - 1 && (
                      <span className="mx-2 text-white/35 select-none">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mt-6 sm:mt-0">
                <button
                  type="button"
                  onClick={() => scrollToSolutions()}
                  className="group flexport-btn w-full sm:w-auto inline-flex items-center justify-center gap-3 text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
                >
                  <span>
                    {isVi ? 'KHÁM PHÁ GIẢI PHÁP' : 'EXPLORE SOLUTIONS'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('about', 'contact')}
                  className="flexport-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 text-white bg-white/10 hover:bg-white/20 border border-white/25 transition-colors cursor-pointer"
                >
                  <span>{t.nav.cta}</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Primary Section Switcher Bar */}
      <div
        id="solutions-content"
        className="bg-white border-b border-[#E5E3DF] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-nowrap overflow-x-auto no-scrollbar">
          {modeTabs.map((m) => {
            const isSelected = sectionMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSectionMode(m.id)}
                className={`relative oracle-tab transition-colors cursor-pointer text-left ${
                  isSelected
                    ? 'text-[#161513] font-semibold'
                    : 'text-[#59554E] font-normal hover:text-[#161513]'
                }`}
              >
                <span>{m.label}</span>
                {isSelected && (
                  <motion.div
                    layoutId="solutions-primary-mode-tab"
                    className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#007B94]"
                    transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 md:py-16">
        <AnimatePresence mode="wait" initial={false}>
          {/* VIEW 1: 6 VALUE-CHAIN SOLUTION GROUPS */}
          {sectionMode === 'solutions' && (
            <motion.div
              key="solutions-architecture-view"
              initial={{ opacity: 0, y: 6 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.32, ease: EASE_SMOOTH },
              }}
              exit={{
                opacity: 0,
                y: -4,
                transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
              }}
              className="space-y-10"
            >
              {/* Interactive 4-Tier Oracle Solutions Explorer */}
              <OracleSolutionsExplorer
                isVi={isVi}
                defaultOpenId={currentSol.id}
                onGroupExpand={(groupId) => handleSelectSolutionGroup(groupId)}
                onSelectSolution={(groupId, subSolutionName) => {
                  handleSelectSolutionGroup(groupId, subSolutionName);
                  const detailEl = document.getElementById('solution-group-spec');
                  if (detailEl) {
                    detailEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              />

              {/* Open White Editorial Workspace: Group Context + ServicesPage-Style Module Master-Detail */}
              <div
                id="solution-group-spec"
                className="bg-white border border-[#E5E3DF] p-5 sm:p-10 md:p-12 scroll-mt-20 space-y-7 sm:space-y-10"
              >
                {/* Clean Group Context Header */}
                <div className="pb-6 sm:pb-8 border-b border-[#ECE9E2]">
                  <div className="oracle-eyebrow text-[#007B94] mb-2">
                    {currentSol.platform}
                  </div>
                  <h2 className="oracle-h2 text-[#161513]">
                    {currentSol.name.replace(/^\d+\.\s*/, '')}
                  </h2>
                  <p className="mt-3 text-[14.5px] sm:text-[15px] leading-relaxed text-[#59554E] max-w-3xl">
                    {currentSol.overview}
                  </p>
                </div>

                {/* Mobile Module Selector Bar (< lg) — Full-Width Multi-Line */}
                <MobileMasterSelector
                  eyebrow={t.solutionsPage.modulesHeading}
                  items={currentSol.functionalModules.map((mod) => ({
                    id: mod.code,
                    label: mod.name,
                  }))}
                  activeId={currentModule.code}
                  onSelect={(code) => setActiveModuleCode(code)}
                  prevAriaLabel={isVi ? 'Phân hệ trước' : 'Previous module'}
                  nextAriaLabel={isVi ? 'Phân hệ tiếp theo' : 'Next module'}
                  className="pb-5 border-b border-[#ECE9E2]"
                />

                {/* 12-Column Master-Detail Presentation for Functional Modules */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left 4 Columns: Numbered Index Navigation with Eye-Guiding Motion (Desktop) */}
                  <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28">
                    <div className="flex items-center justify-between gap-2 pb-2.5 mb-2 border-b border-[#ECE9E2]">
                      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#161513]">
                        <span className="w-1.5 h-1.5 bg-[#007B94]" />
                        <span>{t.solutionsPage.modulesHeading}</span>
                      </div>
                      <span className="text-[10.5px] font-mono text-[#A8A29E]">
                        01–{String(currentSol.functionalModules.length).padStart(2, '0')}
                      </span>
                    </div>

                    <nav className="relative border-l border-[#ECE9E2]">
                      {currentSol.functionalModules.map((mod, idx) => {
                        const isSelected = mod.code === currentModule.code;
                        const numLabel = String(idx + 1).padStart(2, '0');
                        return (
                          <button
                            key={mod.code}
                            type="button"
                            onClick={() => setActiveModuleCode(mod.code)}
                            className={`group relative isolate w-full pl-4 pr-3 py-3 text-left flex items-center justify-between gap-3 transition-colors duration-200 cursor-pointer ${
                              isSelected
                                ? 'text-[#0e1d2a]'
                                : 'text-[#59554E] hover:text-[#161513]'
                            }`}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="solution-mod-bg"
                                aria-hidden="true"
                                transition={{ duration: 0.34, ease: TECH_EASE }}
                                className="absolute inset-0 bg-[#F2F7F9] -z-10"
                              />
                            )}
                            {isSelected && (
                              <motion.span
                                layoutId="solution-mod-rail"
                                aria-hidden="true"
                                transition={{ duration: 0.34, ease: TECH_EASE }}
                                className="absolute left-[-1px] top-0 bottom-0 w-[2.5px] bg-[#007B94]"
                              />
                            )}

                            <div className="flex items-baseline gap-3 min-w-0">
                              <span
                                className={`text-[11px] font-mono tabular-nums tracking-[0.06em] shrink-0 transition-colors duration-200 ${
                                  isSelected
                                    ? 'text-[#007B94] font-semibold'
                                    : 'text-[#A8A29E] group-hover:text-[#007B94]'
                                }`}
                              >
                                {numLabel}
                              </span>
                              <span
                                className={`text-[14.5px] leading-snug transition-transform duration-200 ${
                                  isSelected
                                    ? 'font-semibold text-[#0e1d2a]'
                                    : 'font-medium group-hover:translate-x-0.5'
                                }`}
                              >
                                {mod.name}
                              </span>
                            </div>

                            <ArrowRight
                              className={`w-3.5 h-3.5 shrink-0 transition-all duration-200 ${
                                isSelected
                                  ? 'text-[#007B94] opacity-100 translate-x-0'
                                  : 'text-[#007B94] opacity-0 -translate-x-1.5 group-hover:opacity-60 group-hover:translate-x-0'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </nav>
                  </aside>

                  {/* Right 8 Columns: Spacious Borderless Module Content */}
                  <div className="lg:col-span-8">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`${currentSol.id}-${currentModule.code}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.32, ease: EASE_SMOOTH },
                        }}
                        exit={{
                          opacity: 0,
                          y: -4,
                          transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
                        }}
                        className="space-y-9"
                      >
                        {/* Module Editorial Header */}
                        <div className="pb-7 border-b border-[#ECE9E2]">
                          <div className="oracle-eyebrow text-[#007B94] mb-2">
                            {currentModuleDetail
                              ? `${currentModule.code} · ${currentModuleDetail.platformTag}`
                              : currentModule.code}
                          </div>
                          <h3 className="text-[26px] sm:text-[30px] font-semibold text-[#161513] tracking-tight leading-tight">
                            {currentModule.name}
                          </h3>
                          <p className="mt-2 text-[14.5px] font-medium text-[#59554E]">
                            {currentModule.description}
                          </p>
                          {currentModuleDetail && (
                            <p className="mt-4 text-[15px] leading-relaxed text-[#3F3C38] max-w-3xl">
                              {currentModuleDetail.overview}
                            </p>
                          )}
                        </div>

                        {/* Key Capabilities — Open 2x2 Numbered Layout (Zero Grid Boxes) */}
                        {currentModuleDetail && (
                          <div>
                            <h4 className="text-[17px] font-semibold text-[#161513] tracking-tight mb-6">
                              {isVi ? 'Chức năng trọng tâm' : 'Key Capabilities'}
                            </h4>
                            <MobileSwipeDeck
                              breakpoint="sm"
                              desktopGridClassName="sm:grid sm:grid-cols-2 sm:gap-x-10 sm:gap-y-7"
                              slideWidthClassName="w-[85%]"
                              mobileCardClassName="bg-[#FAF9F7] border border-[#E5E3DF] p-5 sm:bg-transparent sm:border-0 sm:p-0"
                              resetKey={`${currentSol.id}-${currentModule.code}`}
                              ariaLabel={
                                isVi ? 'Chức năng trọng tâm' : 'Key Capabilities'
                              }
                            >
                              {currentModuleDetail.capabilities.map((cap, idx) => (
                                <div key={idx} className="space-y-1.5 h-full">
                                  <div className="text-[12px] font-semibold tracking-[0.12em] text-[#007B94]">
                                    {String(idx + 1).padStart(2, '0')}
                                  </div>
                                  <h5 className="text-[15px] font-semibold text-[#161513] leading-snug">
                                    {cap.heading}
                                  </h5>
                                  <p className="text-[13.5px] text-[#59554E] leading-relaxed">
                                    {cap.detail}
                                  </p>
                                </div>
                              ))}
                            </MobileSwipeDeck>
                          </div>
                        )}

                        {/* Business Outcomes — Open 2-Column Checklist */}
                        {currentModuleDetail && (
                          <div className="pt-7 border-t border-[#ECE9E2]">
                            <h4 className="text-[17px] font-semibold text-[#161513] tracking-tight mb-4">
                              {isVi ? 'Giá trị mang lại' : 'Business Outcomes'}
                            </h4>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 text-[14px] text-[#3F3C38]">
                              {currentModuleDetail.outcomes.map((outcome, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 leading-snug"
                                >
                                  <span className="w-1.5 h-1.5 bg-[#007B94] mt-2 shrink-0" />
                                  <span>{outcome}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Bottom Consultation Anchor Bar */}
                        <div className="bg-[#0e1d2a] p-7 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                          <div className="space-y-1.5 max-w-xl">
                            <div className="oracle-eyebrow text-[#70CDDD]">
                              {t.solutionsPage.suitabilityHeading}
                            </div>
                            <p className="text-[14px] leading-relaxed text-[#D5E1EC]">
                              {currentSol.targetEnterprises}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onNavigate('about', 'contact')}
                            className="group flexport-btn shrink-0 inline-flex items-center justify-center gap-2.5 text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
                          >
                            <span>{t.solutionsPage.consultBtn}</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                          </button>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* VIEW 2: 7 SSG PACKAGED PRODUCTS — Open Master-Detail Layout */}
          {sectionMode === 'products' && (
            <motion.div
              key="products-view"
              initial={{ opacity: 0, y: 6 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.32, ease: EASE_SMOOTH },
              }}
              exit={{
                opacity: 0,
                y: -4,
                transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
              }}
            >
              <div className="bg-white border border-[#E5E3DF] p-5 sm:p-10 md:p-12 space-y-7 sm:space-y-10">
                {/* Clean Editorial Section Header */}
                <div className="pb-6 sm:pb-8 border-b border-[#ECE9E2]">
                  <div className="oracle-eyebrow text-[#007B94] mb-2">
                    {isVi
                      ? 'SSG PROPRIETARY SUITES · CORE ERP EXTENSIONS'
                      : 'SSG PROPRIETARY SUITES · CORE ERP EXTENSIONS'}
                  </div>
                  <h2 className="oracle-h2 text-[#161513]">
                    {t.home.productsTitle}
                  </h2>
                  <p className="mt-3 text-[14.5px] sm:text-[15px] leading-relaxed text-[#59554E] max-w-3xl">
                    {t.home.productsDesc}
                  </p>
                </div>

                {/* Mobile Product Selector Bar (< lg) — Full-Width Multi-Line */}
                <MobileMasterSelector
                  eyebrow={
                    isVi ? 'Sản phẩm đóng gói SSG' : 'SSG Packaged Products'
                  }
                  items={t.home.ssgProducts.map((prod) => ({
                    id: prod.name,
                    label: prod.name,
                    sublabel: prod.tag,
                  }))}
                  activeId={currentProduct.name}
                  onSelect={(name) => setActiveProductName(name)}
                  prevAriaLabel={isVi ? 'Sản phẩm trước' : 'Previous product'}
                  nextAriaLabel={isVi ? 'Sản phẩm tiếp theo' : 'Next product'}
                  className="pb-5 border-b border-[#ECE9E2]"
                />

                {/* 12-Column Master-Detail Layout for 7 SSG Packaged Products */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left 4 Columns: Numbered Index Navigation (01–07) (Desktop) */}
                  <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28">
                    <div className="flex items-center justify-between gap-2 pb-2.5 mb-2 border-b border-[#ECE9E2]">
                      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#161513]">
                        <span className="w-1.5 h-1.5 bg-[#007B94]" />
                        <span>
                          {isVi ? 'Sản phẩm đóng gói SSG' : 'SSG Packaged Products'}
                        </span>
                      </div>
                      <span className="text-[10.5px] font-mono text-[#A8A29E]">
                        01–{String(t.home.ssgProducts.length).padStart(2, '0')}
                      </span>
                    </div>

                    <nav className="relative border-l border-[#ECE9E2]">
                      {t.home.ssgProducts.map((prod, idx) => {
                        const isSelected = prod.name === currentProduct.name;
                        const numLabel = String(idx + 1).padStart(2, '0');
                        return (
                          <button
                            key={prod.name}
                            type="button"
                            onClick={() => setActiveProductName(prod.name)}
                            className={`group relative isolate w-full pl-4 pr-3 py-3 text-left flex items-center justify-between gap-3 transition-colors duration-200 cursor-pointer ${
                              isSelected
                                ? 'text-[#0e1d2a]'
                                : 'text-[#59554E] hover:text-[#161513]'
                            }`}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="ssg-prod-bg"
                                aria-hidden="true"
                                transition={{ duration: 0.34, ease: TECH_EASE }}
                                className="absolute inset-0 bg-[#F2F7F9] -z-10"
                              />
                            )}
                            {isSelected && (
                              <motion.span
                                layoutId="ssg-prod-rail"
                                aria-hidden="true"
                                transition={{ duration: 0.34, ease: TECH_EASE }}
                                className="absolute left-[-1px] top-0 bottom-0 w-[2.5px] bg-[#007B94]"
                              />
                            )}

                            <div className="flex items-baseline gap-3 min-w-0">
                              <span
                                className={`text-[11px] font-mono tabular-nums tracking-[0.06em] shrink-0 transition-colors duration-200 ${
                                  isSelected
                                    ? 'text-[#007B94] font-semibold'
                                    : 'text-[#A8A29E] group-hover:text-[#007B94]'
                                }`}
                              >
                                {numLabel}
                              </span>
                              <span
                                className={`text-[14.5px] leading-snug transition-transform duration-200 ${
                                  isSelected
                                    ? 'font-semibold text-[#0e1d2a]'
                                    : 'font-medium group-hover:translate-x-0.5'
                                }`}
                              >
                                {prod.name}
                              </span>
                            </div>

                            <ArrowRight
                              className={`w-3.5 h-3.5 shrink-0 transition-all duration-200 ${
                                isSelected
                                  ? 'text-[#007B94] opacity-100 translate-x-0'
                                  : 'text-[#007B94] opacity-0 -translate-x-1.5 group-hover:opacity-60 group-hover:translate-x-0'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </nav>
                  </aside>

                  {/* Right 8 Columns: Open, Borderless Product Detail */}
                  <div className="lg:col-span-8">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={currentProduct.name}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.32, ease: EASE_SMOOTH },
                        }}
                        exit={{
                          opacity: 0,
                          y: -4,
                          transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
                        }}
                        className="space-y-9"
                      >
                        {/* Product Header */}
                        <div className="pb-7 border-b border-[#ECE9E2]">
                          <div className="oracle-eyebrow text-[#007B94] mb-2">
                            {currentProductDetail
                              ? `${currentProductDetail.code} · ${currentProductDetail.platformTag}`
                              : currentProduct.tag}
                          </div>
                          <h3 className="text-[26px] sm:text-[30px] font-semibold text-[#161513] tracking-tight leading-tight">
                            {currentProduct.name}
                          </h3>
                          <p className="mt-2 text-[14.5px] font-medium text-[#59554E]">
                            {currentProduct.tag}
                          </p>
                          {currentProductDetail && (
                            <p className="mt-4 text-[15px] leading-relaxed text-[#3F3C38] max-w-3xl">
                              {currentProductDetail.overview}
                            </p>
                          )}
                        </div>

                        {/* Key Capabilities — Open 2x2 Numbered Grid */}
                        {currentProductDetail && (
                          <div>
                            <h4 className="text-[17px] font-semibold text-[#161513] tracking-tight mb-6">
                              {isVi ? 'Tính năng nổi bật' : 'Key Capabilities'}
                            </h4>
                            <MobileSwipeDeck
                              breakpoint="sm"
                              desktopGridClassName="sm:grid sm:grid-cols-2 sm:gap-x-10 sm:gap-y-7"
                              slideWidthClassName="w-[85%]"
                              mobileCardClassName="bg-[#FAF9F7] border border-[#E5E3DF] p-5 sm:bg-transparent sm:border-0 sm:p-0"
                              resetKey={currentProduct.name}
                              ariaLabel={
                                isVi ? 'Tính năng nổi bật' : 'Key Capabilities'
                              }
                            >
                              {currentProductDetail.capabilities.map((cap, idx) => (
                                <div key={idx} className="space-y-1.5 h-full">
                                  <div className="text-[12px] font-semibold tracking-[0.12em] text-[#007B94]">
                                    {String(idx + 1).padStart(2, '0')}
                                  </div>
                                  <h5 className="text-[15px] font-semibold text-[#161513] leading-snug">
                                    {cap.heading}
                                  </h5>
                                  <p className="text-[13.5px] text-[#59554E] leading-relaxed">
                                    {cap.detail}
                                  </p>
                                </div>
                              ))}
                            </MobileSwipeDeck>
                          </div>
                        )}

                        {/* Business Outcomes — Open 2-Column Checklist */}
                        {currentProductDetail && (
                          <div className="pt-7 border-t border-[#ECE9E2]">
                            <h4 className="text-[17px] font-semibold text-[#161513] tracking-tight mb-4">
                              {isVi ? 'Giá trị mang lại' : 'Business Outcomes'}
                            </h4>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 text-[14px] text-[#3F3C38]">
                              {currentProductDetail.outcomes.map((outcome, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 leading-snug"
                                >
                                  <span className="w-1.5 h-1.5 bg-[#007B94] mt-2 shrink-0" />
                                  <span>{outcome}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Integration & Consultation Bar */}
                        <div className="bg-[#0e1d2a] p-7 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                          <div className="space-y-1.5 max-w-xl">
                            <div className="oracle-eyebrow text-[#70CDDD]">
                              {isVi
                                ? 'Khả năng tích hợp & Triển khai'
                                : 'Integration & Deployment'}
                            </div>
                            <p className="text-[14px] leading-relaxed text-[#D5E1EC]">
                              {currentProductDetail
                                ? currentProductDetail.integrationNote
                                : t.home.productsDesc}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onNavigate('about', 'contact')}
                            className="group flexport-btn shrink-0 inline-flex items-center justify-center gap-2.5 text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
                          >
                            <span>{t.solutionsPage.consultBtn}</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                          </button>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* VIEW 3: 11 PACKAGED INDUSTRY VERTICALS */}
          {sectionMode === 'industries' && (
            <motion.div
              key="industries-view"
              initial={{ opacity: 0, y: 6 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.32, ease: EASE_SMOOTH },
              }}
              exit={{
                opacity: 0,
                y: -4,
                transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
              }}
              className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-8"
            >
              {/* Mobile Industry Selector Bar (< lg) — Full-Width Multi-Line */}
              <MobileMasterSelector
                eyebrow={
                  isVi ? 'Chọn lĩnh vực ngành nghề' : 'Select Industry Vertical'
                }
                items={t.industriesPage.sectors.map((sec) => ({
                  id: sec.id,
                  label: sec.name,
                  sublabel: sec.englishSub,
                }))}
                activeId={currentSector.id}
                onSelect={(id) => setSelectedSectorId(id)}
                prevAriaLabel={isVi ? 'Ngành nghề trước' : 'Previous industry'}
                nextAriaLabel={isVi ? 'Ngành nghề tiếp theo' : 'Next industry'}
                className="bg-white border border-[#E5E3DF] p-4"
              />

              {/* Left Sidebar: 11 Sectors (Desktop) */}
              <aside className="hidden lg:block lg:col-span-4">
                <div className="redwood-panel overflow-hidden divide-y divide-[#ECE9E2]">
                  {t.industriesPage.sectors.map((sec) => {
                    const isSelected = sec.id === currentSector.id;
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
                              ? 'font-semibold text-white'
                              : 'font-semibold text-[#161513]'
                          }`}
                        >
                          {sec.name}
                        </div>
                        <div
                          className={`text-[12.5px] mt-0.5 ${
                            isSelected ? 'text-[#D5E1EC]' : 'text-[#78716C]'
                          }`}
                        >
                          {sec.englishSub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Right Pane: Selected Industry Detail */}
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentSector.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.32, ease: EASE_SMOOTH },
                    }}
                    exit={{
                      opacity: 0,
                      y: -4,
                      transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
                    }}
                    className="space-y-5 sm:space-y-6"
                  >
                    <div className="redwood-panel p-5 sm:p-8">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
                        <div className="oracle-eyebrow text-[#007B94]">
                          {currentSector.englishSub}
                        </div>
                        <div className="oracle-eyebrow text-[#78716C]">
                          {currentSector.platform}
                        </div>
                      </div>
                      <h2 className="oracle-h2 text-[#161513]">
                        {currentSector.name}
                      </h2>
                      <div className="w-10 h-[2px] bg-[#007B94] my-4" />
                      <p className="oracle-body text-[#3F3C38]">
                        <span className="font-semibold text-[#161513]">
                          {isVi ? 'Khách hàng tiêu biểu: ' : 'Clients: '}
                        </span>
                        {currentSector.summary}
                      </p>
                    </div>

                    <div className="redwood-panel p-5 sm:p-7 space-y-4">
                      <h3 className="oracle-h3 text-[#161513]">
                        {t.industriesPage.processesLabel}
                      </h3>
                      <div className="w-8 h-[2px] bg-[#007B94]" />
                      <ul className="space-y-3 pt-1">
                        {currentSector.coreProcesses.map((proc, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 oracle-body text-[#3F3C38]"
                          >
                            <span className="text-[#007B94] font-bold">•</span>
                            <span>{proc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                      <div className="redwood-panel p-5 sm:p-7 space-y-3">
                        <div className="oracle-eyebrow text-[#007B94]">
                          {t.industriesPage.deployedModulesLabel}
                        </div>
                        <div className="oracle-body text-[#3F3C38]">
                          {currentSector.oracleModulesUsed.join(' · ')}
                        </div>
                      </div>

                      <div className="redwood-panel p-5 sm:p-7 space-y-3 border-l-[3px] border-l-[#007B94]">
                        <div className="oracle-eyebrow text-[#007B94]">
                          {t.industriesPage.tableHeaders.outcome}
                        </div>
                        <p className="oracle-body text-[#161513]">
                          {currentSector.valueOutcome}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* VIEW 4: REPRESENTATIVE ENTERPRISE CLIENTS */}
          {sectionMode === 'clients' && (
            <motion.div
              key="clients-view"
              initial={{ opacity: 0, y: 6 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.32, ease: EASE_SMOOTH },
              }}
              exit={{
                opacity: 0,
                y: -4,
                transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
              }}
              className="space-y-8"
            >
              {/* Architectural Client Logo Grid (All Representative Enterprise Clients) */}
              {t.industriesPage.clientGroups.map((group, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="flexport-mega-header text-[#007B94]">
                    {group.category}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 border-t border-l border-[#E5E3DF] bg-white">
                    {group.clients.map((client) => (
                      <ClientLogoCell
                        key={client}
                        name={client}
                        scale={0.84}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Shared 3-Stage Delivery Workflow Section for Solution Groups & Packaged Products Tabs */}
      {(sectionMode === 'solutions' || sectionMode === 'products') && (
        <DeliveryWorkflowSection
          title={t.servicesPage.deliverySectionEyebrow}
          stages={t.servicesPage.deliveryStages}
          surface="white"
        />
      )}
    </div>
  );
};
