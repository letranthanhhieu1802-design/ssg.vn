import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CorporateDictionary, Language, PageId } from '../data/translations';
import {
  caseStudiesContent,
  CaseStudyItem,
  CaseStudySectorId,
} from '../data/caseStudies';
import { MobileSwipeDeck } from './MobileSwipeDeck';

interface CaseStudiesPageProps {
  lang: Language;
  t: CorporateDictionary;
  customItems?: CaseStudyItem[];
  initialSubTab?: string;
  onCaseUrlSync?: (caseId?: string) => void;
  onNavigate: (page: PageId, subTabId?: string) => void;
}

const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const CaseStudiesPage: React.FC<CaseStudiesPageProps> = ({
  lang,
  t,
  customItems,
  initialSubTab,
  onCaseUrlSync,
  onNavigate,
}) => {
  const isVi = lang === 'vi';
  const baseData = caseStudiesContent[lang];
  const data = useMemo(
    () => ({
      ...baseData,
      items: customItems ?? baseData.items,
    }),
    [baseData, customItems]
  );
  const [activeSector, setActiveSector] = useState<CaseStudySectorId>('all');
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroBgLayerRef = useRef<HTMLDivElement | null>(null);
  const heroCardLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!initialSubTab) {
      setSelectedCaseId(null);
      setActiveSector('all');
      return;
    }

    const matchingCase = data.items.find((item) => item.id === initialSubTab);
    if (matchingCase) {
      setSelectedCaseId(matchingCase.id);
      setActiveSector('all');
      return;
    }

    const matchingSector = data.sectors.find((sec) => sec.id === initialSubTab);
    if (matchingSector) {
      setSelectedCaseId(null);
      setActiveSector(matchingSector.id);
    }
  }, [initialSubTab, data.items, data.sectors]);

  const selectedCase: CaseStudyItem | null = useMemo(
    () => data.items.find((item) => item.id === selectedCaseId) || null,
    [data.items, selectedCaseId]
  );

  const filteredItems = useMemo(() => {
    if (activeSector === 'all') return data.items;
    return data.items.filter((item) => item.sectorId === activeSector);
  }, [data.items, activeSector]);

  const featuredItem = filteredItems[0];
  const gridItems = filteredItems.slice(1);

  const relatedItems = useMemo(() => {
    if (!selectedCase) return [];
    const sameSector = data.items.filter(
      (i) => i.id !== selectedCase.id && i.sectorId === selectedCase.sectorId
    );
    const others = data.items.filter(
      (i) => i.id !== selectedCase.id && i.sectorId !== selectedCase.sectorId
    );
    return [...sameSector, ...others].slice(0, 2);
  }, [data.items, selectedCase]);

  // Subtle GPU-composited mouse & scroll parallax matching Home, Services, Solutions, Technology & About Hero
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

  const openCaseStudy = (id: string) => {
    setSelectedCaseId(id);
    onCaseUrlSync?.(id);
    const el = document.getElementById('case-study-filter-bar');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const closeCaseStudy = () => {
    setSelectedCaseId(null);
    onCaseUrlSync?.(undefined);
    const el = document.getElementById('case-study-filter-bar');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToCaseStudies = (sectorId?: CaseStudySectorId) => {
    setSelectedCaseId(null);
    onCaseUrlSync?.(undefined);
    if (sectorId) {
      setActiveSector(sectorId);
    }
    const el = document.getElementById('case-study-filter-bar');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#FAF9F7]">
      {/* Full-Bleed Frosted Editorial Glass Hero (Matching Home, Services, Solutions, Technology & About Hero) */}
      <section
        ref={heroSectionRef}
        className="relative overflow-hidden bg-[#0a0c10] text-white pt-24 pb-12 sm:pt-32 sm:pb-20 md:pt-36 md:pb-28 lg:min-h-[620px] flex items-center border-b border-[#1c314a]"
      >
        {/* Parallax Background Artwork */}
        <div
          ref={heroBgLayerRef}
          className="pointer-events-none absolute inset-0 will-change-transform scale-[1.04]"
        >
          <img
            src="/assets/aistudio/banner2_62141d3b.jpg"
            alt={data.pageTitle}
            className="w-full h-full object-cover object-center select-none"
          />
        </div>

        {/* Left-side contrast gradient protecting frosted card legibility while preserving amber/cyan trails */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e1d2a]/76 via-[#0e1d2a]/32 to-transparent pointer-events-none" />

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
                {isVi
                  ? 'DỰ ÁN TRIỂN KHAI THỰC TẾ · 19+ NĂM KINH NGHIỆM'
                  : 'ENTERPRISE DELIVERY · 19+ YEARS OF EXPERIENCE'}
              </div>

              <h1 className="oracle-h1 text-white text-balance mb-3.5 sm:mb-4">
                {data.pageTitle}
              </h1>

              <p className="oracle-body text-[#D5E1EC] mb-6 leading-[1.65]">
                {data.pageSubtitle}
              </p>

              {/* Quick-Jump Industry Sector Strip */}
              <div className="hidden sm:flex flex-wrap items-center gap-y-1.5 text-[12.5px] sm:text-[13px] font-mono tracking-[0.04em] text-white/85 mb-8 leading-[1.7]">
                {data.sectors
                  .filter((sec) => sec.id !== 'all')
                  .map((sec, idx, arr) => (
                    <React.Fragment key={sec.id}>
                      <button
                        type="button"
                        onClick={() => scrollToCaseStudies(sec.id)}
                        className="hover:text-[#70CDDD] underline-offset-4 hover:underline transition-colors duration-150 cursor-pointer text-left uppercase"
                      >
                        {sec.label}
                      </button>
                      {idx < arr.length - 1 && (
                        <span className="mx-2 text-white/35 select-none">·</span>
                      )}
                    </React.Fragment>
                  ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => scrollToCaseStudies('all')}
                  className="group flexport-btn w-full sm:w-auto inline-flex items-center justify-center gap-3 text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
                >
                  <span>
                    {isVi ? 'KHÁM PHÁ DỰ ÁN' : 'EXPLORE CASE STUDIES'}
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

      {/* Sector Filter Bar (Hidden when inside detailed reading view, replaced by concise back navigation bar) */}
      <div
        id="case-study-filter-bar"
        className="bg-white border-b border-[#E5E3DF] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {selectedCase ? (
            <div className="h-[52px] sm:h-[54px] flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={closeCaseStudy}
                className="group inline-flex items-center gap-2 text-[13.5px] font-medium text-[#0e1d2a] hover:text-[#007B94] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                <span>{data.backToListLabel}</span>
              </button>
              <div className="hidden sm:flex items-center gap-2 text-[12.5px] text-[#59554E]">
                <span>{selectedCase.sectorLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedCase.platform}</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-nowrap overflow-x-auto no-scrollbar">
              {data.sectors.map((sec) => {
                const isSelected = activeSector === sec.id;
                const count =
                  sec.id === 'all'
                    ? data.items.length
                    : data.items.filter((i) => i.sectorId === sec.id).length;

                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveSector(sec.id)}
                    className={`relative oracle-tab transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'text-[#0e1d2a] font-semibold'
                        : 'text-[#59554E] font-normal hover:text-[#0e1d2a]'
                    }`}
                  >
                    <span>
                      {sec.label}{' '}
                      <span className="text-[12px] text-[#7A756E] tabular-nums">
                        ({count})
                      </span>
                    </span>
                    {isSelected && (
                      <motion.div
                        layoutId="case-study-sector-tab"
                        className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#007B94]"
                        transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 md:py-16">
        <AnimatePresence mode="wait" initial={false}>
          {selectedCase ? (
            /* =================================================================
               DETAILED EXECUTIVE CASE STUDY READER VIEW
               ================================================================= */
            <motion.article
              key={`detail-${selectedCase.id}`}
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
              className="space-y-12"
            >
              {/* Top Hero Split: Visual + Metadata & Key Metrics */}
              <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E5E3DF] bg-white items-stretch">
                <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[420px] bg-[#0e1d2a] overflow-hidden">
                  <img
                    src={selectedCase.image}
                    alt={selectedCase.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e1d2a]/60 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="lg:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#007B94] mb-3">
                      <span>{selectedCase.sectorLabel}</span>
                      {selectedCase.deploymentScale && (
                        <>
                          <span aria-hidden="true" className="text-[#C8C3BC]">
                            ·
                          </span>
                          <span className="text-[#59554E]">
                            {selectedCase.deploymentScale}
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="oracle-h2 text-[#0e1d2a] [text-wrap:balance] mb-4">
                      {selectedCase.title}
                    </h2>

                    <p className="oracle-body text-[#3F3C38]">
                      {selectedCase.summary}
                    </p>
                  </div>

                  {/* Clean Key Metadata Spec Rows */}
                  <div className="border-t border-[#E5E3DF] pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.06em] text-[#7A756E] mb-1">
                        {data.clientProfileLabel}
                      </div>
                      <div className="font-medium text-[#0e1d2a]">
                        {selectedCase.clientProfile}
                      </div>
                      <div className="text-[12px] text-[#59554E] mt-0.5">
                        {selectedCase.clientReference}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.06em] text-[#7A756E] mb-1">
                        {data.platformLabel}
                      </div>
                      <div className="font-medium text-[#0e1d2a]">
                        {selectedCase.platform}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Full-Width Quantified Impact KPI Strip */}
              {selectedCase.metrics.length > 0 && (
                <div className="bg-[#0e1d2a] text-white p-6 sm:p-8 lg:p-10">
                  <div className="oracle-eyebrow text-[#70CDDD] mb-5 sm:mb-6">
                    {data.impactHeading}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
                    {selectedCase.metrics.map((metric, idx) => (
                      <div
                        key={idx}
                        className="pt-4 border-t border-white/15 space-y-1.5 sm:space-y-2"
                      >
                        <div className="text-[30px] sm:text-[36px] md:text-[42px] font-medium tracking-[-0.025em] leading-none text-white tabular-nums">
                          {metric.value}
                        </div>
                        <div className="text-[13.5px] sm:text-[14px] text-[#B8C7D6] leading-[1.5]">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 2-Column Editorial Narrative + Technical Scope */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left 8 Cols: Challenge & Solution */}
                <div className="lg:col-span-8 space-y-10">
                  {selectedCase.challenge.length > 0 && (
                    <section className="space-y-4">
                      <h3 className="oracle-h3 text-[#0e1d2a]">
                        01. {data.challengeHeading}
                      </h3>
                      <div className="w-10 h-[2px] bg-[#007B94]" />
                      <ul className="space-y-4 pt-1">
                        {selectedCase.challenge.map((point, idx) => (
                          <li
                            key={idx}
                            className="oracle-body text-[#3F3C38] pb-4 border-b border-[#E5E3DF] last:border-b-0 last:pb-0"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {selectedCase.solution.length > 0 && (
                    <section className="space-y-4">
                      <h3 className="oracle-h3 text-[#0e1d2a]">
                        02. {data.solutionHeading}
                      </h3>
                      <div className="w-10 h-[2px] bg-[#007B94]" />
                      <ul className="space-y-4 pt-1">
                        {selectedCase.solution.map((point, idx) => (
                          <li
                            key={idx}
                            className="oracle-body text-[#3F3C38] pb-4 border-b border-[#E5E3DF] last:border-b-0 last:pb-0"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {selectedCase.outcomes.length > 0 && (
                    <section className="space-y-4">
                      <h3 className="oracle-h3 text-[#0e1d2a]">
                        03. {data.outcomesHeading}
                      </h3>
                      <div className="w-10 h-[2px] bg-[#007B94]" />
                      <ul className="space-y-3.5 pt-1">
                        {selectedCase.outcomes.map((out, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 oracle-body text-[#161513]"
                          >
                            <Check className="w-4 h-4 text-[#007B94] shrink-0 mt-1.5" />
                            <span>{out}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>

                {/* Right 4 Cols: Architecture Scope & Advisory CTA */}
                <aside className="lg:col-span-4 space-y-6">
                  {selectedCase.architectureModules.length > 0 && (
                    <div className="bg-white border border-[#E5E3DF] p-7 space-y-4">
                      <div className="oracle-eyebrow text-[#007B94]">
                        {data.scopeHeading}
                      </div>
                      <ul className="divide-y divide-[#EFECE7]">
                        {selectedCase.architectureModules.map((mod, idx) => (
                          <li
                            key={idx}
                            className="py-3 first:pt-1 last:pb-0 text-[14px] text-[#0e1d2a] font-medium leading-[1.45]"
                          >
                            {mod}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="bg-[#0e1d2a] text-white p-7 space-y-4">
                    <h4 className="text-[20px] font-medium leading-[1.3] text-white">
                      {data.ctaHeading}
                    </h4>
                    <p className="text-[14px] text-[#B8C7D6] leading-[1.6]">
                      {data.ctaBody}
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onNavigate('about', 'contact')}
                        className="group flexport-btn w-full inline-flex items-center justify-center gap-2.5 text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
                      >
                        <span>{data.ctaButton}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </aside>
              </div>

              {/* Related Case Studies */}
              {relatedItems.length > 0 && (
                <div className="pt-10 border-t border-[#E5E3DF] space-y-6">
                  <h3 className="oracle-h3 text-[#0e1d2a]">
                    {data.relatedHeading}
                  </h3>
                  <MobileSwipeDeck
                    breakpoint="md"
                    desktopGridClassName="md:grid md:grid-cols-2 md:gap-6"
                    slideWidthClassName="w-[86%]"
                    resetKey={selectedCase.id}
                    tone="warm"
                    ariaLabel={data.relatedHeading}
                  >
                    {relatedItems.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => openCaseStudy(rel.id)}
                        className="group text-left bg-white border border-[#E5E3DF] hover:border-[#0e1d2a] p-6 sm:p-7 transition-colors flex flex-col justify-between gap-5 cursor-pointer h-full w-full"
                      >
                        <div className="space-y-2.5">
                          <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#59554E]">
                            <span className="font-medium text-[#007B94]">
                              {rel.sectorLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{rel.platform}</span>
                          </div>
                          <h4 className="text-[18px] sm:text-[19px] font-medium text-[#0e1d2a] leading-[1.35] group-hover:text-[#007B94] transition-colors">
                            {rel.title}
                          </h4>
                        </div>
                        <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0e1d2a]">
                          <span>{data.readDetailLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </div>
                      </button>
                    ))}
                  </MobileSwipeDeck>
                </div>
              )}
            </motion.article>
          ) : (
            /* =================================================================
               CASE STUDIES ARCHIVE VIEW (FEATURED SPLIT + 2-COL EDITORIAL GRID)
               ================================================================= */
            <motion.div
              key={`list-${activeSector}`}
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
              {/* Featured Lead Case Study (12-Column Editorial Split) */}
              {featuredItem && (
                <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E5E3DF] bg-white items-stretch">
                  <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[420px] bg-[#0e1d2a] overflow-hidden">
                    <img
                      src={featuredItem.image}
                      alt={featuredItem.imageAlt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </div>

                  <div className="lg:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 sm:gap-7">
                    <div className="space-y-3 sm:space-y-3.5">
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#59554E]">
                        <span className="font-semibold text-[#007B94] uppercase tracking-[0.06em]">
                          {data.featuredLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredItem.sectorLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredItem.platform}</span>
                      </div>

                      <h2 className="oracle-h2 text-[#0e1d2a] [text-wrap:balance]">
                        {featuredItem.title}
                      </h2>

                      <p className="oracle-body text-[#3F3C38]">
                        {featuredItem.summary}
                      </p>
                    </div>

                    <div className="space-y-5 sm:space-y-6">
                      {/* 3 Quantified Proof Metrics Adjacent to Claim */}
                      <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-5 border-t border-[#E5E3DF]">
                        {featuredItem.metrics.map((m, idx) => (
                          <div key={idx}>
                            <div className="text-[20px] sm:text-[28px] font-medium text-[#0e1d2a] tracking-[-0.02em] leading-none tabular-nums">
                              {m.value}
                            </div>
                            <div className="text-[11.5px] sm:text-[12px] text-[#59554E] mt-1.5 leading-[1.35]">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div>
                        <button
                          type="button"
                          onClick={() => openCaseStudy(featuredItem.id)}
                          className="group flexport-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 text-white bg-[#0e1d2a] hover:bg-[#14233a] transition-colors cursor-pointer"
                        >
                          <span>{data.readDetailLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Remaining Case Studies Architectural Grid (Horizontal Swipe on Mobile) */}
              {gridItems.length > 0 && (
                <MobileSwipeDeck
                  breakpoint="md"
                  desktopGridClassName="md:grid md:grid-cols-2 md:gap-8"
                  slideWidthClassName="w-[86%]"
                  resetKey={activeSector}
                  tone="warm"
                  ariaLabel={data.pageTitle}
                >
                  {gridItems.map((item) => (
                    <article
                      key={item.id}
                      className="group bg-white border border-[#E5E3DF] hover:border-[#0e1d2a]/40 transition-colors flex flex-col h-full"
                    >
                      <button
                        type="button"
                        onClick={() => openCaseStudy(item.id)}
                        className="relative aspect-[16/10] w-full bg-[#0e1d2a] overflow-hidden block cursor-pointer text-left"
                      >
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </button>

                      <div className="p-5 sm:p-7 lg:p-8 flex-1 flex flex-col justify-between gap-5 sm:gap-6">
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#59554E]">
                            <span className="font-medium text-[#007B94]">
                              {item.sectorLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.platform}</span>
                          </div>

                          <h3 className="text-[19px] sm:text-[21px] font-medium text-[#0e1d2a] leading-[1.3] tracking-[-0.015em] [text-wrap:balance]">
                            <button
                              type="button"
                              onClick={() => openCaseStudy(item.id)}
                              className="text-left hover:text-[#007B94] transition-colors cursor-pointer"
                            >
                              {item.title}
                            </button>
                          </h3>

                          <p className="text-[14.5px] text-[#3F3C38] leading-[1.6]">
                            {item.summary}
                          </p>
                        </div>

                        <div className="space-y-5 pt-5 border-t border-[#EFECE7]">
                          {/* 2 Key Quantified Metrics */}
                          <div className="grid grid-cols-2 gap-4">
                            {item.metrics.slice(0, 2).map((m, idx) => (
                              <div key={idx}>
                                <div className="text-[20px] sm:text-[22px] font-medium text-[#0e1d2a] tracking-[-0.02em] leading-none tabular-nums">
                                  {m.value}
                                </div>
                                <div className="text-[12px] text-[#59554E] mt-1 leading-[1.4]">
                                  {m.label}
                                </div>
                              </div>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => openCaseStudy(item.id)}
                            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0e1d2a] group-hover:text-[#007B94] transition-colors cursor-pointer"
                          >
                            <span>{data.readDetailLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </MobileSwipeDeck>
              )}

              {/* Bottom Consultation Strip */}
              <div className="bg-[#0e1d2a] text-white p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 sm:gap-6">
                <div className="max-w-2xl space-y-2">
                  <h3 className="text-[21px] sm:text-[24px] font-medium tracking-[-0.015em] text-white">
                    {data.ctaHeading}
                  </h3>
                  <p className="text-[14.5px] sm:text-[15px] text-[#B8C7D6] leading-[1.6]">
                    {data.ctaBody}
                  </p>
                </div>
                <div className="shrink-0 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => onNavigate('about', 'contact')}
                    className="group flexport-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{data.ctaButton}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
