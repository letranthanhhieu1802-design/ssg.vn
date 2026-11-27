import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CorporateDictionary, PageId } from '../data/translations';
import { MobileSwipeDeck } from './MobileSwipeDeck';

interface TechnologyPageProps {
  t: CorporateDictionary;
  initialTabId?: string;
  onNavigate: (page: PageId, subTabId?: string) => void;
}

const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const TechnologyPage: React.FC<TechnologyPageProps> = ({
  t,
  initialTabId,
  onNavigate,
}) => {
  const isVi = t.nav.home === 'Trang chủ';

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroBgLayerRef = useRef<HTMLDivElement | null>(null);
  const heroCardLayerRef = useRef<HTMLDivElement | null>(null);
  const amberGlowRef = useRef<HTMLDivElement | null>(null);
  const cyanGlowRef = useRef<HTMLDivElement | null>(null);
  const techGridRef = useRef<HTMLDivElement | null>(null);
  const techSpotlightRef = useRef<HTMLDivElement | null>(null);

  const techTabs = isVi
    ? [
        {
          id: 'platforms',
          title: 'Nền tảng Quản trị Đối tác',
          kicker: 'ENTERPRISE PLATFORMS & PARTNERS',
          heading: '12 Nền tảng Giải pháp Quản trị Quốc tế',
          summary:
            'Triển khai, tối ưu và tích hợp các nền tảng ERP, EPM, SCM, MES và Quản trị hệ thống từ các hãng công nghệ hàng đầu.',
          items: [
            { name: 'Oracle E-Business Suite', tag: 'Core ERP · Manufacturing · Financials' },
            { name: 'Oracle Fusion Applications', tag: 'Cloud ERP · SCM · HCM · CX' },
            { name: 'Oracle Hyperion', tag: 'EPM · Planning & Budgeting · Consolidation' },
            { name: 'NetSuite', tag: 'Cloud ERP cho Doanh nghiệp tăng trưởng' },
            { name: 'Microsoft', tag: 'Dynamics · Power Platform · Azure' },
            { name: 'Siemens', tag: 'Digital Manufacturing · MES · PLM' },
            { name: 'Kinaxis', tag: 'Supply Chain Planning & S&OP' },
            { name: 'ManageEngine', tag: 'ITSM · Quản trị Hạ tầng & Vận hành CNTT' },
            { name: 'SAS', tag: 'Advanced Analytics · BI & Risk Management' },
            { name: 'iDempiere', tag: 'Open-Source Enterprise ERP' },
            { name: 'HwaCom Systems', tag: 'Hạ tầng Mạng & Giải pháp Viễn thông' },
            { name: 'dbiz', tag: 'Hệ sinh thái Giải pháp Số Doanh nghiệp' },
          ],
        },
        {
          id: 'development',
          title: 'Phát triển Ứng dụng & Low-Code',
          kicker: 'LOW-CODE & FULL-STACK ENGINEERING',
          heading: 'Nền tảng Phát triển Ứng dụng Doanh nghiệp',
          summary:
            'Xây dựng nhanh các sản phẩm mở rộng quanh Core ERP, cổng phê duyệt, Web/Mobile App trên kiến trúc hiện đại.',
          items: [
            { name: 'Oracle APEX', tag: 'Low-Code trực tiếp trên Oracle Database' },
            { name: 'Microsoft Power Platform', tag: 'Power Apps · Power Automate · Power BI' },
            { name: 'Mendix', tag: 'Enterprise Low-Code Application Platform' },
            { name: '.NET Core', tag: 'High-Performance Enterprise Backend & API' },
            { name: 'Node.js', tag: 'Event-Driven Microservices & Real-Time API' },
            { name: 'React', tag: 'Giao diện Web & Portal Hiện đại' },
          ],
        },
        {
          id: 'ai-automation',
          title: 'Dữ liệu, AI & Tự động hóa',
          kicker: 'DATA, AI & WORKFLOW AUTOMATION',
          heading: 'Trí tuệ Nhân tạo, Trục Tích hợp & Tự động hóa',
          summary:
            'Ứng dụng AI doanh nghiệp, tự động hóa quy trình liên hệ thống và quản trị dữ liệu chủ tập trung.',
          items: [
            { name: 'Embedded AI Agents & AI Chatbot', tag: 'Trợ lý AI nhúng trong quy trình & Intranet' },
            { name: 'n8n Workflow Automation', tag: 'Tự động hóa luồng công việc & kết nối API' },
            { name: 'RPA & AI Robotics', tag: 'Tự động hóa tác vụ nghiệp vụ lặp lại' },
            { name: 'Enterprise Service Bus (ESB) & Data Hub', tag: 'Trục tích hợp hệ thống tập trung' },
            { name: 'Central Master Data Hub (MDM)', tag: 'Quản trị & chuẩn hóa dữ liệu danh mục' },
            { name: 'Cybersecurity & System Tuning', tag: 'Bảo mật hệ thống & Tinh chỉnh hiệu năng DB' },
          ],
        },
      ]
    : [
        {
          id: 'platforms',
          title: 'Enterprise Partner Platforms',
          kicker: 'ENTERPRISE PLATFORMS & PARTNERS',
          heading: '12 Global Enterprise Management Platforms',
          summary:
            'Implementing, tuning, and integrating ERP, EPM, SCM, MES, and IT Management platforms from leading technology vendors.',
          items: [
            { name: 'Oracle E-Business Suite', tag: 'Core ERP · Manufacturing · Financials' },
            { name: 'Oracle Fusion Applications', tag: 'Cloud ERP · SCM · HCM · CX' },
            { name: 'Oracle Hyperion', tag: 'EPM · Planning & Budgeting · Consolidation' },
            { name: 'NetSuite', tag: 'Cloud ERP for High-Growth Enterprises' },
            { name: 'Microsoft', tag: 'Dynamics · Power Platform · Azure' },
            { name: 'Siemens', tag: 'Digital Manufacturing · MES · PLM' },
            { name: 'Kinaxis', tag: 'Supply Chain Planning & S&OP' },
            { name: 'ManageEngine', tag: 'ITSM · IT Operations & Infrastructure' },
            { name: 'SAS', tag: 'Advanced Analytics · BI & Risk Management' },
            { name: 'iDempiere', tag: 'Open-Source Enterprise ERP' },
            { name: 'HwaCom Systems', tag: 'Network Infrastructure & Telecom Solutions' },
            { name: 'dbiz', tag: 'Digital Enterprise Solution Ecosystem' },
          ],
        },
        {
          id: 'development',
          title: 'App Development & Low-Code',
          kicker: 'LOW-CODE & FULL-STACK ENGINEERING',
          heading: 'Enterprise Application Development Platforms',
          summary:
            'Rapidly building Core ERP extensions, approval portals, and scalable Web/Mobile applications.',
          items: [
            { name: 'Oracle APEX', tag: 'Native Low-Code on Oracle Database' },
            { name: 'Microsoft Power Platform', tag: 'Power Apps · Power Automate · Power BI' },
            { name: 'Mendix', tag: 'Enterprise Low-Code Application Platform' },
            { name: '.NET Core', tag: 'High-Performance Enterprise Backend & API' },
            { name: 'Node.js', tag: 'Event-Driven Microservices & Real-Time API' },
            { name: 'React', tag: 'Modern Enterprise Web & Portal Interfaces' },
          ],
        },
        {
          id: 'ai-automation',
          title: 'Data, AI & Automation',
          kicker: 'DATA, AI & WORKFLOW AUTOMATION',
          heading: 'Enterprise AI, Integration Bus & Automation',
          summary:
            'Deploying embedded enterprise AI agents, cross-system orchestration, and centralized Master Data Governance.',
          items: [
            { name: 'Embedded AI Agents & AI Chatbot', tag: 'AI assistants embedded in workflows & intranet' },
            { name: 'n8n Workflow Automation', tag: 'Automated process orchestration & API flows' },
            { name: 'RPA & AI Robotics', tag: 'Robotic process automation for high-volume tasks' },
            { name: 'Enterprise Service Bus (ESB) & Data Hub', tag: 'Centralized enterprise integration backbone' },
            { name: 'Central Master Data Hub (MDM)', tag: 'Enterprise master data governance' },
            { name: 'Cybersecurity & System Tuning', tag: 'Information security & database performance tuning' },
          ],
        },
      ];

  const [activeTabId, setActiveTabId] = useState<string>(
    initialTabId && techTabs.some((tab) => tab.id === initialTabId)
      ? initialTabId
      : techTabs[0].id
  );

  useEffect(() => {
    if (initialTabId && techTabs.some((tab) => tab.id === initialTabId)) {
      setActiveTabId(initialTabId);
    }
  }, [initialTabId]);

  // Subtle multi-layer parallax & breathing cube glow for Technology Hero (banner4_264012fd.jpg)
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

    const render = (timeMs: number) => {
      const tSec = timeMs * 0.001;
      parallax.currentX += (parallax.targetX - parallax.currentX) * 0.06;
      parallax.currentY += (parallax.targetY - parallax.currentY) * 0.06;

      if (heroBgLayerRef.current) {
        const bgX = -parallax.currentX * 14;
        const bgY = -parallax.currentY * 10 + parallax.scrollY * 0.14;
        heroBgLayerRef.current.style.transform = `translate3d(${bgX.toFixed(
          2
        )}px, ${bgY.toFixed(2)}px, 0) scale(1.035)`;
      }

      if (heroCardLayerRef.current) {
        const cardX = parallax.currentX * 4.5;
        const cardY = parallax.currentY * 3.5;
        heroCardLayerRef.current.style.transform = `translate3d(${cardX.toFixed(
          2
        )}px, ${cardY.toFixed(2)}px, 0)`;
      }

      if (amberGlowRef.current) {
        const breath = Math.sin(tSec * ((Math.PI * 2) / 4.5)) * 0.5 + 0.5;
        const scale = 0.92 + breath * 0.16;
        const opacity = 0.36 + breath * 0.24;
        amberGlowRef.current.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(
          3
        )})`;
        amberGlowRef.current.style.opacity = opacity.toFixed(3);
      }

      if (cyanGlowRef.current) {
        const breath =
          Math.cos(tSec * ((Math.PI * 2) / 5.2) + 0.8) * 0.5 + 0.5;
        const scale = 0.94 + breath * 0.14;
        const opacity = 0.3 + breath * 0.22;
        cyanGlowRef.current.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(
          3
        )})`;
        cyanGlowRef.current.style.opacity = opacity.toFixed(3);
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

  const currentTab =
    techTabs.find((tab) => tab.id === activeTabId) || techTabs[0];

  const scrollToCatalog = (tabId: string) => {
    setActiveTabId(tabId);
    const el = document.getElementById('technology-catalog-tabs');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Zero-re-render cursor spotlight tracking across the technology grid
  const handleGridMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const grid = techGridRef.current;
    const spotlight = techSpotlightRef.current;
    if (!grid || !spotlight) return;
    const rect = grid.getBoundingClientRect();
    spotlight.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    spotlight.style.setProperty('--my', `${e.clientY - rect.top}px`);
    spotlight.style.opacity = '1';
  };

  const handleGridMouseLeave = () => {
    if (techSpotlightRef.current) {
      techSpotlightRef.current.style.opacity = '0';
    }
  };

  return (
    <div className="bg-[#F5F4F2] min-h-[75vh]">
      {/* Flexport-Style Full-Bleed Hero Section for Technology Page using banner4_264012fd.jpg */}
      <section
        ref={heroSectionRef}
        className="relative overflow-hidden bg-[#061520] text-white pt-24 pb-12 sm:pt-32 sm:pb-20 md:pt-36 md:pb-28 lg:min-h-[620px] flex items-center border-b border-[#1c314a]"
      >
        {/* Parallax Background Image + Breathing Optical Glows on the 3D Interlocking Cubes */}
        <div
          ref={heroBgLayerRef}
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{ transform: 'scale(1.035)' }}
        >
          <img
            src="/assets/aistudio/banner4_264012fd.jpg"
            alt="SSG Technology Platforms & Solution Architecture"
            className="w-full h-full object-cover object-center select-none"
          />

          {/* Breathing Warm Amber Glow on the Golden Interlocking Cube (x: 60%, y: 58%) */}
          <div
            ref={amberGlowRef}
            className="absolute pointer-events-none rounded-full"
            style={{
              left: '60%',
              top: '58%',
              width: '320px',
              height: '320px',
              transform: 'translate(-50%, -50%)',
              background:
                'radial-gradient(circle, rgba(255, 196, 86, 0.55) 0%, rgba(255, 140, 36, 0.22) 42%, transparent 75%)',
              mixBlendMode: 'screen',
              filter: 'blur(10px)',
            }}
          />

          {/* Breathing Cyan Neon Glow on the Upper-Right Cube (x: 75%, y: 38%) */}
          <div
            ref={cyanGlowRef}
            className="absolute pointer-events-none rounded-full"
            style={{
              left: '75%',
              top: '38%',
              width: '380px',
              height: '360px',
              transform: 'translate(-50%, -50%)',
              background:
                'radial-gradient(circle, rgba(0, 245, 255, 0.48) 0%, rgba(112, 205, 221, 0.22) 45%, transparent 75%)',
              mixBlendMode: 'screen',
              filter: 'blur(12px)',
            }}
          />
        </div>

        {/* Contrast protection gradient on left side */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e1d2a]/70 via-[#0e1d2a]/28 to-transparent pointer-events-none" />

        {/* Left Frosted Glass Content Box (Consistent with Home Hero) */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
          <div ref={heroCardLayerRef} className="will-change-transform">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, ease: EASE_SMOOTH }}
              className="relative max-w-[560px] bg-[#0e1d2a]/78 backdrop-blur-md p-6 sm:p-10 md:p-12"
            >
              {/* Subtle 1px Top Specular Reflection Edge */}
              <div
                className="pointer-events-none absolute top-0 left-0 right-0 h-[1px]"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(112, 205, 221, 0.45) 0%, rgba(255, 255, 255, 0.14) 55%, rgba(255, 255, 255, 0) 100%)',
                }}
              />

              <div className="oracle-eyebrow text-[#70CDDD] mb-3">
                {isVi
                  ? 'ENTERPRISE PLATFORMS · LOW-CODE · DATA & AI'
                  : 'ENTERPRISE PLATFORMS · LOW-CODE · DATA & AI'}
              </div>

              <h1 className="oracle-h1 text-white text-balance mb-5">
                {isVi
                  ? 'Nền tảng Công nghệ & Kiến trúc Giải pháp'
                  : 'Technology Platforms & Solution Architecture'}
              </h1>

              {/* Interactive Quick-Jump Domain Strip */}
              <div className="hidden sm:flex flex-wrap items-center gap-y-1.5 text-[13px] sm:text-[13.5px] font-mono tracking-[0.04em] text-white/85 mb-8 leading-[1.7]">
                {[
                  { label: 'ORACLE · MICROSOFT · SIEMENS', tab: 'platforms' },
                  { label: 'APEX · POWER PLATFORM · MENDIX', tab: 'development' },
                  { label: 'AI AGENTS · N8N · RPA · ESB', tab: 'ai-automation' },
                ].map((cap, idx, arr) => (
                  <React.Fragment key={cap.label}>
                    <button
                      type="button"
                      onClick={() => scrollToCatalog(cap.tab)}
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
                  onClick={() => scrollToCatalog('platforms')}
                  className="group flexport-btn w-full sm:w-auto inline-flex items-center justify-center gap-3 text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
                >
                  <span>
                    {isVi ? 'KHÁM PHÁ NỀN TẢNG' : 'EXPLORE PLATFORMS'}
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

      {/* Horizontal Tab Strip */}
      <div
        id="technology-catalog-tabs"
        className="bg-white border-b border-[#E5E3DF] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-nowrap overflow-x-auto no-scrollbar">
          {techTabs.map((tab) => {
            const isSelected = tab.id === currentTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`relative oracle-tab transition-colors cursor-pointer text-left ${
                  isSelected
                    ? 'text-[#161513] font-semibold'
                    : 'text-[#59554E] font-normal hover:text-[#161513]'
                }`}
              >
                <span>{tab.title}</span>
                {isSelected && (
                  <motion.div
                    layoutId="technology-active-tab"
                    className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#007B94]"
                    transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 md:py-16">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentTab.id}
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
            className="space-y-6 sm:space-y-8"
          >
            {/* Overview Header Panel */}
            <div className="redwood-panel p-6 sm:p-8">
              <div className="oracle-eyebrow text-[#007B94] mb-1.5">
                {currentTab.kicker}
              </div>
              <h2 className="oracle-h2 text-[#161513]">
                {currentTab.heading}
              </h2>
              <div className="w-10 h-[2px] bg-[#007B94] my-4" />
              <p className="oracle-body text-[#3F3C38] max-w-3xl">
                {currentTab.summary}
              </p>
            </div>

            {/* Mobile (< sm): Compact 2-Row Paired Horizontal Swipe Deck */}
            <div className="sm:hidden">
              <MobileSwipeDeck
                breakpoint="sm"
                desktopGridClassName="sm:hidden"
                slideWidthClassName="w-[82%]"
                resetKey={currentTab.id}
                tone="warm"
                ariaLabel={currentTab.heading}
              >
                {Array.from(
                  { length: Math.ceil(currentTab.items.length / 2) },
                  (_, pairIdx) => {
                    const firstIdx = pairIdx * 2;
                    const pairItems = currentTab.items.slice(firstIdx, firstIdx + 2);
                    return (
                      <div
                        key={`pair-${pairIdx}`}
                        className="flex flex-col border border-[#E5E3DF] bg-white divide-y divide-[#E5E3DF] h-full"
                      >
                        {pairItems.map((item) => (
                          <div
                            key={item.name}
                            className="p-4 flex-1 flex flex-col justify-start"
                          >
                            <h4 className="text-[15.5px] font-semibold text-[#161513] leading-snug">
                              {item.name}
                            </h4>
                            <p className="text-[13px] text-[#59554E] mt-1 leading-[1.5]">
                              {item.tag}
                            </p>
                          </div>
                        ))}
                      </div>
                    );
                  }
                )}
              </MobileSwipeDeck>
            </div>

            {/* Tablet & Desktop (sm+): Interactive Architectural Technology Grid with Cursor Spotlight */}
            <div
              ref={techGridRef}
              onMouseMove={handleGridMouseMove}
              onMouseLeave={handleGridMouseLeave}
              className="hidden sm:grid group/grid relative sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E5E3DF] bg-white overflow-hidden"
            >
              {/* Soft JS-tracked radial ambient sheen following the cursor */}
              <div
                ref={techSpotlightRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 ease-out"
                style={{
                  opacity: 0,
                  background:
                    'radial-gradient(360px circle at var(--mx, -400px) var(--my, -400px), rgba(0, 123, 148, 0.08), transparent 68%)',
                }}
              />

              {currentTab.items.map((item, idx) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(idx * 0.03, 0.24),
                    ease: EASE_SMOOTH,
                  }}
                  className="group/cell relative p-5 sm:p-7 border-r border-b border-[#E5E3DF] bg-white/95 transition-colors duration-200 ease-out hover:bg-[#FAFDFE]"
                >
                  {/* Signature 1.5px top hairline sweeping left-to-right on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[-1px] left-0 right-0 h-[1.5px] bg-[#007B94] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover/cell:scale-x-100"
                  />

                  <div className="transition-opacity duration-200 ease-out group-hover/grid:opacity-55 group-hover/cell:opacity-100!">
                    <div className="mb-3">
                      <span className="text-[11px] font-mono font-medium tracking-[0.1em] text-[#9A958D] tabular-nums transition-colors duration-200 group-hover/cell:text-[#007B94]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h4 className="oracle-h4 text-[#161513] transition-all duration-200 ease-out group-hover/cell:text-[#007B94] group-hover/cell:translate-x-0.5">
                      {item.name}
                    </h4>
                    <p className="oracle-meta text-[#59554E] mt-1.5 transition-colors duration-200 group-hover/cell:text-[#3F3C38]">
                      {item.tag}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom Consultation Anchor Bar (Consistent with Services, Solutions & Case Studies) */}
            <div className="bg-[#0e1d2a] p-6 sm:p-8 lg:p-10 text-white flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 sm:gap-6">
              <div className="space-y-1.5 max-w-2xl">
                <div className="oracle-eyebrow text-[#70CDDD]">
                  {isVi
                    ? 'ĐỘI NGŨ KỸ THUẬT & TƯ VẤN SSG'
                    : 'SSG ENGINEERING & ADVISORY TEAM'}
                </div>
                <p className="oracle-body text-[#D5E1EC]">
                  {isVi
                    ? '50+ Chuyên gia Tư vấn Giải pháp & 30+ Kỹ thuật viên chuyên sâu sẵn sàng thiết kế kiến trúc phù hợp nhất.'
                    : '50+ Solution Consultants & 30+ Engineers ready to architect your enterprise platform.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('about', 'contact')}
                className="group flexport-btn w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2.5 text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{t.nav.cta}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
