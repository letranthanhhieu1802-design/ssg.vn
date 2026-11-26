import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CorporateDictionary, PageId } from '../data/translations';
import { DeliveryWorkflowSection } from './DeliveryWorkflowSection';
import { MobileMasterSelector } from './MobileMasterSelector';

interface ServicesPageProps {
  t: CorporateDictionary;
  initialTabId?: string;
  onNavigate: (page: PageId, subTabId?: string) => void;
}

const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];
const TECH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ServicesPage: React.FC<ServicesPageProps> = ({
  t,
  initialTabId,
  onNavigate,
}) => {
  const [activeTabId, setActiveTabId] = useState<string>(
    initialTabId || t.servicesPage.tabs[0].id
  );

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroBgLayerRef = useRef<HTMLDivElement | null>(null);
  const heroCardLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      initialTabId &&
      t.servicesPage.tabs.some((tab) => tab.id === initialTabId)
    ) {
      setActiveTabId(initialTabId);
    }
  }, [initialTabId, t.servicesPage.tabs]);

  // Subtle GPU-composited mouse & scroll parallax matching HomePage & TechnologyPage Hero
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

  const isVi = t.nav.home === 'Trang chủ';
  const oracleErpServices = t.servicesPage.tabs.filter(
    (tab) => tab.category === 'oracle-erp'
  );
  const extensionOpsServices = t.servicesPage.tabs.filter(
    (tab) => tab.category === 'extensions-ops'
  );

  const allServices = t.servicesPage.tabs;
  const currentService =
    allServices.find((tab) => tab.id === activeTabId) || allServices[0];
  const currentServiceIdx = Math.max(
    0,
    allServices.findIndex((tab) => tab.id === currentService.id)
  );
  const stepService = (delta: number) => {
    const nextIdx =
      (currentServiceIdx + delta + allServices.length) % allServices.length;
    setActiveTabId(allServices[nextIdx].id);
  };

  const scrollToService = (serviceId?: string) => {
    if (serviceId) {
      setActiveTabId(serviceId);
    }
    const el = document.getElementById('services-catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderSidebarItem = (srv: typeof currentService, indexNumber: number) => {
    const isSelected = srv.id === currentService.id;
    const numLabel = String(indexNumber).padStart(2, '0');
    return (
      <button
        key={srv.id}
        type="button"
        onClick={() => setActiveTabId(srv.id)}
        className={`group relative isolate w-full pl-4 pr-3 py-3 text-left flex items-center justify-between gap-3 transition-colors duration-200 cursor-pointer ${
          isSelected
            ? 'text-[#0e1d2a]'
            : 'text-[#59554E] hover:text-[#161513]'
        }`}
      >
        {/* Smooth sliding active highlight */}
        {isSelected && (
          <motion.span
            layoutId="services-sidebar-bg"
            aria-hidden="true"
            transition={{ duration: 0.28, ease: TECH_EASE }}
            className="absolute inset-0 bg-[#F2F7F9] -z-10"
          />
        )}

        {/* Smooth sliding left precision bar */}
        {isSelected && (
          <motion.span
            layoutId="services-sidebar-rail"
            aria-hidden="true"
            transition={{ duration: 0.28, ease: TECH_EASE }}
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
            {srv.title}
          </span>
        </div>

        {/* Directional cue guiding the eye right toward the detail pane */}
        <ArrowRight
          className={`w-3.5 h-3.5 shrink-0 transition-all duration-200 ${
            isSelected
              ? 'text-[#007B94] opacity-100 translate-x-0'
              : 'text-[#007B94] opacity-0 -translate-x-1.5 group-hover:opacity-60 group-hover:translate-x-0'
          }`}
        />
      </button>
    );
  };

  return (
    <div className="bg-white min-h-[75vh]">
      {/* Full-Bleed Frosted Editorial Glass Hero (Matching Technology & Home Hero) */}
      <section
        ref={heroSectionRef}
        className="relative overflow-hidden bg-[#061520] text-white pt-24 pb-12 sm:pt-32 sm:pb-20 md:pt-36 md:pb-28 lg:min-h-[620px] flex items-center border-b border-[#1c314a]"
      >
        {/* Parallax Background Artwork */}
        <div
          ref={heroBgLayerRef}
          className="pointer-events-none absolute inset-0 will-change-transform scale-[1.04]"
        >
          <img
            src="/assets/aistudio/banner1__1__309985a8.jpg"
            alt={t.servicesPage.pageTitle}
            className="w-full h-full object-cover object-center select-none"
          />
        </div>

        {/* Contrast protection gradient on left side */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e1d2a]/72 via-[#0e1d2a]/32 to-transparent pointer-events-none" />

        {/* Left Frosted Glass Content Box */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
          <div ref={heroCardLayerRef} className="will-change-transform">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: EASE_SMOOTH }}
              className="relative max-w-[560px] bg-[#0e1d2a]/78 backdrop-blur-md p-6 sm:p-10 md:p-12"
            >
              {/* Subtle 1px Top Specular Edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-[#70CDDD]/45 via-white/15 to-transparent"
              />

              <div className="oracle-eyebrow text-[#70CDDD] mb-3">
                CONSULTING · IMPLEMENTATION · OPERATIONS
              </div>

              <h1 className="oracle-h1 text-white text-balance mb-5">
                {t.servicesPage.pageTitle}
              </h1>

              {/* Interactive Quick-Jump Service Domains */}
              <div className="hidden sm:flex flex-wrap items-center gap-y-1.5 text-[13px] sm:text-[13.5px] font-mono tracking-[0.04em] text-white/85 mb-8 leading-[1.7]">
                {[
                  {
                    label: 'ORACLE ERP · EPM & NETSUITE',
                    serviceId: 'oracle-erp-implementation',
                  },
                  {
                    label: 'ERP UPGRADE · DATABASE & OCI',
                    serviceId: 'erp-modernization-upgrade',
                  },
                  {
                    label: 'INTEGRATION · CUSTOM DEV · AMS · ODC',
                    serviceId: 'system-integration',
                  },
                ].map((cap, idx, arr) => (
                  <React.Fragment key={cap.label}>
                    <button
                      type="button"
                      onClick={() => scrollToService(cap.serviceId)}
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
                  onClick={() => scrollToService()}
                  className="group flexport-btn w-full sm:w-auto inline-flex items-center justify-center gap-3 text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
                >
                  <span>
                    {isVi ? 'KHÁM PHÁ DỊCH VỤ' : 'EXPLORE SERVICES'}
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

      {/* Main Content: Open Editorial Master-Detail Layout for 8 Concrete Services */}
      <div
        id="services-catalog"
        className="max-w-7xl mx-auto px-5 sm:px-8 py-8 md:py-20 scroll-mt-16 lg:scroll-mt-20"
      >
        {/* Mobile Service Selector Bar (< lg) — Full-Width Multi-Line */}
        <MobileMasterSelector
          eyebrow={isVi ? 'Chọn dịch vụ SSG' : 'Select SSG Service'}
          items={[
            ...oracleErpServices.map((srv) => ({
              id: srv.id,
              label: srv.title,
              groupLabel: isVi
                ? 'Dịch vụ ERP & Nền tảng Oracle'
                : 'Oracle ERP & Core Platforms',
            })),
            ...extensionOpsServices.map((srv) => ({
              id: srv.id,
              label: srv.title,
              groupLabel: isVi
                ? 'Mở rộng, Tích hợp & Vận hành'
                : 'Extensions, Integration & Ops',
            })),
          ]}
          activeId={currentService.id}
          onSelect={(id) => setActiveTabId(id)}
          prevAriaLabel={isVi ? 'Dịch vụ trước' : 'Previous service'}
          nextAriaLabel={isVi ? 'Dịch vụ tiếp theo' : 'Next service'}
          className="pb-5 mb-7 border-b border-[#E5E3DF]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left 4 Columns: Numbered Index Navigation with Eye-Guiding Motion (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28 space-y-9">
            <div>
              <div className="flex items-center justify-between gap-2 pb-2.5 mb-2 border-b border-[#ECE9E2]">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#161513]">
                  <span className="w-1.5 h-1.5 bg-[#007B94]" />
                  <span>
                    {isVi
                      ? 'Dịch vụ ERP & Nền tảng Oracle'
                      : 'Oracle ERP & Core Platforms'}
                  </span>
                </div>
                <span className="text-[10.5px] font-mono text-[#A8A29E]">
                  01–04
                </span>
              </div>
              <nav className="relative border-l border-[#ECE9E2]">
                {oracleErpServices.map((srv, idx) =>
                  renderSidebarItem(srv, idx + 1)
                )}
              </nav>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 pb-2.5 mb-2 border-b border-[#ECE9E2]">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#161513]">
                  <span className="w-1.5 h-1.5 bg-[#007B94]" />
                  <span>
                    {isVi
                      ? 'Mở rộng, Tích hợp & Vận hành'
                      : 'Extensions, Integration & Ops'}
                  </span>
                </div>
                <span className="text-[10.5px] font-mono text-[#A8A29E]">
                  05–08
                </span>
              </div>
              <nav className="relative border-l border-[#ECE9E2]">
                {extensionOpsServices.map((srv, idx) =>
                  renderSidebarItem(srv, oracleErpServices.length + idx + 1)
                )}
              </nav>
            </div>
          </aside>

          {/* Right 8 Columns: Open, Spacious Service Detail */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentService.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                className="space-y-10"
              >
                {/* Service Overview — Borderless Editorial Header */}
                <div className="pb-8 border-b border-[#ECE9E2]">
                  <div className="oracle-eyebrow text-[#007B94] mb-2">
                    {currentService.subtitle}
                  </div>
                  <h2 className="oracle-h2 text-[#161513]">
                    {currentService.title}
                  </h2>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-[#3F3C38] max-w-3xl">
                    {currentService.overview}
                  </p>
                </div>

                {/* Scope of Work — Open 2-Column Layout (Zero Grid Boxes) */}
                <div>
                  <h3 className="text-[18px] font-semibold text-[#161513] tracking-tight mb-6">
                    {t.servicesPage.scopeTitle}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
                    {currentService.scopeOfWork.map((item, idx) => (
                      <div key={idx} className="space-y-2">
                        <div className="text-[12px] font-semibold tracking-[0.12em] text-[#007B94]">
                          {String(idx + 1).padStart(2, '0')}
                        </div>
                        <h4 className="text-[15.5px] font-semibold text-[#161513] leading-snug">
                          {item.heading}
                        </h4>
                        <p className="text-[14px] text-[#59554E] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Deliverables — Open 2-Column Checklist */}
                <div className="pt-8 border-t border-[#ECE9E2]">
                  <h3 className="text-[18px] font-semibold text-[#161513] tracking-tight mb-5">
                    {t.servicesPage.deliverablesTitle}
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 text-[14.5px] text-[#3F3C38]">
                    {currentService.deliverables.map((del, i) => (
                      <li key={i} className="flex items-start gap-2.5 leading-snug">
                        <span className="w-1.5 h-1.5 bg-[#007B94] mt-2 shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Engagement Model & Consultation Bar — Single Focused Anchor */}
                <div className="bg-[#0e1d2a] p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6">
                  <div className="space-y-1.5 max-w-xl">
                    <div className="oracle-eyebrow text-[#70CDDD]">
                      {t.servicesPage.engagementTitle}
                    </div>
                    <p className="text-[14.5px] leading-relaxed text-[#D5E1EC]">
                      {currentService.engagementModel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('about', 'contact')}
                    className="group flexport-btn w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2.5 text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
                  >
                    <span>{t.servicesPage.inquireBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
                {/* Mobile Bottom Prev / Next Service Switcher (< lg) */}
                <div className="lg:hidden pt-6 border-t border-[#ECE9E2] grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      stepService(-1);
                      scrollToService();
                    }}
                    className="h-11 px-3 border border-[#DCE4EE] bg-white active:bg-[#F2F7F9] text-[13px] font-medium text-[#0e1d2a] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4 text-[#007B94] shrink-0" />
                    <span className="truncate">
                      {isVi ? 'Dịch vụ trước' : 'Previous'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stepService(1);
                      scrollToService();
                    }}
                    className="h-11 px-3 border border-[#DCE4EE] bg-white active:bg-[#F2F7F9] text-[13px] font-medium text-[#0e1d2a] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span className="truncate">
                      {isVi ? 'Dịch vụ tiếp theo' : 'Next service'}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#007B94] shrink-0" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Dedicated Bottom Section: 3-Stage Delivery Workflow */}
      <DeliveryWorkflowSection
        title={t.servicesPage.deliverySectionEyebrow}
        stages={t.servicesPage.deliveryStages}
        surface="warm"
      />
    </div>
  );
};
