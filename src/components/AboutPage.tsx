import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Mail,
  Phone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CorporateDictionary, PageId } from '../data/translations';
import { SsgLogo } from './SsgBrandElements';
import { useCms } from '../context/CmsContext';
import { MobileSwipeDeck } from './MobileSwipeDeck';

interface AboutPageProps {
  t: CorporateDictionary;
  initialTabId?: string;
  onNavigate: (page: PageId, subTabId?: string) => void;
}

const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const AboutPage: React.FC<AboutPageProps> = ({
  t,
  initialTabId,
}) => {
  const { submitLead } = useCms();
  const isVi = t.nav.home === 'Trang chủ';

  const [activeTabId, setActiveTabId] = useState<string>(
    initialTabId && t.aboutPage.tabs.some((tab) => tab.id === initialTabId)
      ? initialTabId
      : t.aboutPage.tabs[0].id
  );
  const [activeOffice, setActiveOffice] = useState<'hcm' | 'hn'>(
    initialTabId === 'hn-office' ? 'hn' : 'hcm'
  );

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroBgLayerRef = useRef<HTMLDivElement | null>(null);
  const heroCardLayerRef = useRef<HTMLDivElement | null>(null);

  const [formState, setFormState] = useState({
    fullName: '',
    titleRole: '',
    companyName: '',
    email: '',
    phone: '',
    inquiryType:
      initialTabId &&
      t.contactPage.fields.inquiryOptions.includes(initialTabId)
        ? initialTabId
        : t.contactPage.fields.inquiryOptions[0],
    details: '',
  });
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!initialTabId) return;

    if (t.aboutPage.tabs.some((tab) => tab.id === initialTabId)) {
      setActiveTabId(initialTabId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (
      initialTabId === 'contact' ||
      initialTabId === 'hcm-office' ||
      initialTabId === 'hn-office' ||
      initialTabId === 'rfp-form' ||
      t.contactPage.fields.inquiryOptions.includes(initialTabId)
    ) {
      if (initialTabId === 'hn-office') {
        setActiveOffice('hn');
      } else if (initialTabId === 'hcm-office') {
        setActiveOffice('hcm');
      }
      if (t.contactPage.fields.inquiryOptions.includes(initialTabId)) {
        setFormState((prev) => ({ ...prev, inquiryType: initialTabId }));
      }
      setTimeout(() => {
        const el = document.getElementById('about-contact-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [initialTabId, t.aboutPage.tabs, t.contactPage.fields.inquiryOptions]);

  // Subtle GPU-composited mouse & scroll parallax matching Home, Services, Solutions & Technology Hero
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

  const currentTab =
    t.aboutPage.tabs.find((tab) => tab.id === activeTabId) ||
    t.aboutPage.tabs[0];

  const scrollToContact = () => {
    const el = document.getElementById('about-contact-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAboutContent = (tabId?: string) => {
    if (tabId) {
      setActiveTabId(tabId);
    }
    const el = document.getElementById('about-content-tabs');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, boolean> = {};
    if (!formState.fullName.trim()) nextErrors.fullName = true;
    if (!formState.companyName.trim()) nextErrors.companyName = true;
    if (!formState.email.trim() || !formState.email.includes('@'))
      nextErrors.email = true;
    if (!formState.phone.trim()) nextErrors.phone = true;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      void submitLead({
        fullName: formState.fullName,
        titleRole: formState.titleRole,
        companyName: formState.companyName,
        email: formState.email,
        phone: formState.phone,
        inquiryType: formState.inquiryType,
        details: formState.details,
        sourcePage: isVi ? 'Website · Form Liên hệ (VI)' : 'Website · Contact Form (EN)',
      });
      setSubmitted(true);
    }
  };

  const resetForm = () => {
    setFormState({
      fullName: '',
      titleRole: '',
      companyName: '',
      email: '',
      phone: '',
      inquiryType: t.contactPage.fields.inquiryOptions[0],
      details: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="bg-[#F5F4F2] min-h-[75vh]">
      {/* Full-Bleed Frosted Editorial Glass Hero (Matching Home, Services, Solutions & Technology Hero) */}
      <section
        ref={heroSectionRef}
        className="relative overflow-hidden bg-[#061220] text-white pt-24 pb-12 sm:pt-32 sm:pb-20 md:pt-36 md:pb-28 lg:min-h-[620px] flex items-center border-b border-[#1c314a]"
      >
        {/* Parallax Background Artwork */}
        <div
          ref={heroBgLayerRef}
          className="pointer-events-none absolute inset-0 will-change-transform scale-[1.04]"
        >
          <img
            src="/assets/aistudio/banner3__1__1dd14812.jpg"
            alt={t.aboutPage.pageTitle}
            className="w-full h-full object-cover object-center select-none"
          />
        </div>

        {/* Subtle left-side contrast gradient harmonizing with the deep space & network horizon */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e1d2a]/72 via-[#0e1d2a]/28 to-transparent pointer-events-none" />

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
                  ? 'THÀNH LẬP 2007 · MST: 0305400820 · TP.HCM & HÀ NỘI'
                  : 'ESTABLISHED 2007 · TAX ID: 0305400820 · HCMC & HANOI'}
              </div>

              <h1 className="oracle-h1 text-white text-balance mb-5">
                {t.aboutPage.pageTitle}
              </h1>

              {/* Interactive Quick-Jump Profile Strip */}
              <div className="hidden sm:flex flex-wrap items-center gap-y-1.5 text-[13px] sm:text-[13.5px] font-mono tracking-[0.04em] text-white/85 mb-8 leading-[1.7]">
                {t.aboutPage.tabs.map((tab, idx) => (
                  <React.Fragment key={tab.id}>
                    <button
                      type="button"
                      onClick={() => scrollToAboutContent(tab.id)}
                      className="uppercase hover:text-[#70CDDD] underline-offset-4 hover:underline transition-colors duration-150 cursor-pointer text-left"
                    >
                      {tab.title}
                    </button>
                    {idx < t.aboutPage.tabs.length - 1 && (
                      <span className="mx-2 text-white/35 select-none">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mt-6 sm:mt-0">
                <button
                  type="button"
                  onClick={() => scrollToAboutContent()}
                  className="group flexport-btn w-full sm:w-auto inline-flex items-center justify-center gap-3 text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
                >
                  <span>
                    {isVi ? 'KHÁM PHÁ VỀ SSG' : 'EXPLORE ABOUT SSG'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={scrollToContact}
                  className="flexport-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 text-white bg-white/10 hover:bg-white/20 border border-white/25 transition-colors cursor-pointer"
                >
                  <span>{isVi ? 'LIÊN HỆ NGAY' : 'CONTACT US'}</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Horizontal Sub-Tab Bar */}
      <div
        id="about-content-tabs"
        className="bg-white border-b border-[#E5E3DF] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-nowrap overflow-x-auto no-scrollbar">
          {t.aboutPage.tabs.map((tab) => {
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
                    layoutId="about-active-tab"
                    className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#007B94]"
                    transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                  />
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={scrollToContact}
            className="relative oracle-tab text-[#007B94] font-semibold hover:underline transition-colors cursor-pointer text-left"
          >
            <span>{t.nav.contact} ↓</span>
          </button>
        </div>
      </div>

      {/* Section 1: About SSG Profile Tabs */}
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
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start mb-8 sm:mb-10">
              <div className="lg:col-span-8 redwood-panel p-6 sm:p-8 space-y-4">
                <h2 className="oracle-h2 text-[#161513]">
                  {currentTab.heading}
                </h2>
                <div className="w-10 h-[2px] bg-[#007B94]" />
                <div className="space-y-2.5 pt-1">
                  {currentTab.paragraphs.map((para, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 oracle-body text-[#3F3C38]"
                    >
                      <span className="text-[#007B94] font-bold">•</span>
                      <p>{para}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 4 Cols: SSG Core Values & Strategic Philosophy (No redundant Tax ID / Office addresses) */}
              <div className="lg:col-span-4 bg-[#0e1d2a] text-white p-6 sm:p-7 space-y-4">
                <SsgLogo variant="negative" height={28} />
                <div className="w-8 h-[2px] bg-[#00FFFF]" />
                <div className="oracle-eyebrow text-[#70CDDD]">
                  {t.nav.home === 'Trang chủ'
                    ? 'GIÁ TRỊ CỐT LÕI & CAM KẾT'
                    : 'CORE VALUES & COMMITMENT'}
                </div>
                <ul className="space-y-2.5 text-[14px] text-[#D5E1EC] leading-[1.6]">
                  {t.nav.home === 'Trang chủ' ? (
                    <>
                      <li className="flex items-start gap-2">
                        <span className="text-[#00FFFF] font-bold">•</span>
                        <span>
                          <strong className="text-white">Tận tâm:</strong> Lấy hiệu quả vận hành thực tế của khách hàng làm thước đo.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#00FFFF] font-bold">•</span>
                        <span>
                          <strong className="text-white">Chuyên nghiệp:</strong> Chuẩn hóa quy trình tư vấn và triển khai theo thông lệ quốc tế.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#00FFFF] font-bold">•</span>
                        <span>
                          <strong className="text-white">Đồng hành:</strong> Hỗ trợ xuyên suốt từ khảo sát, Go-Live đến vận hành dài hạn.
                        </span>
                      </li>
                    </>
                  ) : (
                    <>
                      <li className="flex items-start gap-2">
                        <span className="text-[#00FFFF] font-bold">•</span>
                        <span>
                          <strong className="text-white">Dedication:</strong> Driven by measurable client operational outcomes.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#00FFFF] font-bold">•</span>
                        <span>
                          <strong className="text-white">Excellence:</strong> Best-practice enterprise consulting & implementation standards.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#00FFFF] font-bold">•</span>
                        <span>
                          <strong className="text-white">Partnership:</strong> End-to-end commitment from advisory to long-term support.
                        </span>
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </div>

            {currentTab.structuredItems &&
              (currentTab.id === 'milestones' ? (
                <div className="pt-10 md:pt-12 border-t border-[#E5E3DF]">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Left Quiet Editorial Range Anchor */}
                    <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-3.5">
                      <div className="text-[32px] md:text-[38px] font-semibold tracking-tight text-[#161513] tabular-nums leading-[1.1]">
                        {isVi ? '2007 — Nay' : '2007 — Present'}
                      </div>
                      <div className="w-10 h-[2px] bg-[#007B94]" />
                      <p className="text-[14px] text-[#59554E] leading-[1.65] max-w-[32ch]">
                        {isVi
                          ? 'Gần hai thập kỷ đồng hành cùng doanh nghiệp Việt Nam xây dựng nền tảng quản trị chuẩn mực.'
                          : 'Nearly two decades partnering with Vietnamese enterprises on mission-critical management platforms.'}
                      </p>
                    </div>

                    {/* Right Borderless Chronological Ledger */}
                    <div className="lg:col-span-8 border-t border-[#E5E3DF]">
                      {currentTab.structuredItems.map((item, idx) => {
                        const isLatest =
                          idx === currentTab.structuredItems!.length - 1;
                        return (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.18 }}
                            transition={{
                              duration: 0.52,
                              delay: Math.min(idx * 0.05, 0.25),
                              ease: EASE_SMOOTH,
                            }}
                            className="group relative grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline py-6 md:py-7 border-b border-[#E5E3DF]"
                          >
                            {/* Subtle expanding top hairline on hover */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute top-[-1px] left-0 right-0 h-[1.5px] bg-[#007B94] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                            />

                            {/* Year / Period */}
                            <div className="sm:col-span-3">
                              <span
                                className={`text-[20px] md:text-[22px] font-semibold tracking-tight tabular-nums transition-colors duration-200 ${
                                  isLatest
                                    ? 'text-[#007B94]'
                                    : 'text-[#161513] group-hover:text-[#007B94]'
                                }`}
                              >
                                {item.label}
                              </span>
                            </div>

                            {/* Milestone Title & Narrative */}
                            <div className="sm:col-span-9 space-y-1.5">
                              <h4 className="text-[17px] md:text-[18px] font-semibold text-[#161513] tracking-tight transition-colors duration-200 group-hover:text-[#007B94]">
                                {item.title}
                              </h4>
                              <p className="text-[14px] md:text-[14.5px] text-[#59554E] leading-[1.65] max-w-[56ch]">
                                {item.description}
                              </p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="pt-10 md:pt-12 border-t border-[#E5E3DF]">
                  <MobileSwipeDeck
                    breakpoint="md"
                    desktopGridClassName="md:grid md:grid-cols-3 md:gap-10 lg:gap-14"
                    slideWidthClassName="w-[85%]"
                    mobileCardClassName="bg-white border border-[#E5E3DF] p-5 md:bg-transparent md:border-0 md:p-0"
                    resetKey={currentTab.id}
                    tone="warm"
                    ariaLabel={currentTab.heading}
                  >
                    {currentTab.structuredItems.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.01 }}
                        transition={{
                          duration: 0.52,
                          delay: Math.min(idx * 0.08, 0.24),
                          ease: EASE_SMOOTH,
                        }}
                        className="group h-full"
                      >
                        <div className="flex items-center gap-4 mb-5">
                          <span className="text-[12.5px] font-semibold tracking-[0.08em] uppercase text-[#007B94] tabular-nums shrink-0">
                            {item.label}
                          </span>
                          <div className="relative flex-1 h-[1px] bg-[#E5E3DF] overflow-hidden">
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 bg-[#007B94] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                            />
                          </div>
                        </div>
                        <h4 className="text-[19px] font-semibold text-[#161513] tracking-tight mb-2 transition-colors duration-200 group-hover:text-[#007B94]">
                          {item.title}
                        </h4>
                        <p className="text-[14px] text-[#59554E] leading-[1.65]">
                          {item.description}
                        </p>
                      </motion.div>
                    ))}
                  </MobileSwipeDeck>
                </div>
              ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Section 2: Modern Editorial Contact & Office Directory */}
      <section
        id="about-contact-section"
        className="bg-white border-t border-[#E5E3DF] py-10 md:py-24 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            {/* Left Column on Desktop (Below Form on Mobile): Office Directory */}
            <div className="order-2 lg:order-1 lg:col-span-5 space-y-5 lg:space-y-10">
              <div>
                <div className="text-[11.5px] sm:text-[12px] font-semibold tracking-[0.14em] uppercase text-[#007B94] mb-2 sm:mb-3">
                  {isVi ? 'LIÊN HỆ & VĂN PHÒNG' : 'CONTACT & OFFICES'}
                </div>
                <h2 className="oracle-h2 text-[#161513]">
                  {t.contactPage.directoryTitle}
                </h2>
                <p className="text-[14px] sm:text-[14.5px] text-[#59554E] leading-[1.6] mt-2 sm:mt-3.5 max-w-[38ch]">
                  {t.contactPage.formDesc}
                </p>
              </div>

              {/* Key Advisory Contacts (Visible on Mobile & Desktop) */}
              <div className="border-t border-b border-[#E5E3DF] py-5 sm:py-6 space-y-4">
                <div className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#007B94]">
                  {isVi ? 'Đầu mối liên hệ chính' : 'Key Contacts'}
                </div>
                <div className="space-y-4">
                  {[
                    {
                      name: 'Mr. Trần Ngọc Anh',
                      role: 'Chief Growth Officer',
                      phoneDisplay: '+84 966 201 188',
                      phoneHref: 'tel:+84966201188',
                      email: 'anhtn@ssg.vn',
                    },
                    {
                      name: 'Mr. Lê Trần Thanh Hiếu',
                      role: 'Growth Advisor',
                      phoneDisplay: '+84 795 495 200',
                      phoneHref: 'tel:+84795495200',
                      email: 'hieultt@ssg.vn',
                    },
                  ].map((person) => (
                    <div
                      key={person.email}
                      className="pl-3.5 border-l-2 border-[#007B94] space-y-1.5"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="text-[15.5px] font-semibold text-[#161513] tracking-tight">
                          {person.name}
                        </span>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#007B94]">
                          {person.role}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13.5px]">
                        <a
                          href={person.phoneHref}
                          className="inline-flex items-center gap-1.5 font-medium text-[#161513] hover:text-[#007B94] transition-colors tabular-nums"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#007B94] shrink-0" />
                          <span>{person.phoneDisplay}</span>
                        </a>
                        <a
                          href={`mailto:${person.email}`}
                          className="inline-flex items-center gap-1.5 font-medium text-[#161513] hover:text-[#007B94] transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#007B94] shrink-0" />
                          <span>{person.email}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile (< lg): Compact 2-Tab Office Card with 1-Tap Call / Email */}
              <div className="lg:hidden border border-[#E5E3DF] bg-[#FAF9F7]">
                <div className="grid grid-cols-2 border-b border-[#E5E3DF] bg-white">
                  <button
                    type="button"
                    onClick={() => setActiveOffice('hcm')}
                    className={`py-3 px-3 text-[13px] font-semibold text-center transition-colors cursor-pointer relative ${
                      activeOffice === 'hcm'
                        ? 'text-[#0e1d2a] bg-[#FAF9F7]'
                        : 'text-[#6B665E]'
                    }`}
                  >
                    {isVi ? 'TP. Hồ Chí Minh' : 'Ho Chi Minh City'}
                    {activeOffice === 'hcm' && (
                      <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#007B94]" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveOffice('hn')}
                    className={`py-3 px-3 text-[13px] font-semibold text-center border-l border-[#E5E3DF] transition-colors cursor-pointer relative ${
                      activeOffice === 'hn'
                        ? 'text-[#0e1d2a] bg-[#FAF9F7]'
                        : 'text-[#6B665E]'
                    }`}
                  >
                    {isVi ? 'Hà Nội' : 'Hanoi'}
                    {activeOffice === 'hn' && (
                      <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#007B94]" />
                    )}
                  </button>
                </div>

                {(() => {
                  const office =
                    activeOffice === 'hcm'
                      ? t.contactPage.hcmOffice
                      : t.contactPage.hnOffice;
                  const roleLabel =
                    activeOffice === 'hcm'
                      ? isVi
                        ? 'Trụ sở chính'
                        : 'Headquarters'
                      : isVi
                      ? 'Văn phòng miền Bắc'
                      : 'Northern Office';

                  return (
                    <div className="p-4 space-y-3.5">
                      <div>
                        <div className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#007B94] mb-1">
                          {roleLabel}
                        </div>
                        <h4 className="text-[15.5px] font-semibold text-[#161513] leading-snug">
                          {office.name}
                        </h4>
                        <p className="text-[13.5px] text-[#59554E] leading-[1.55] mt-1">
                          {office.address}
                        </p>
                      </div>

                      {/* 1-Tap Direct Action Buttons (Zero Truncation on Any Screen Width) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        <a
                          href={`tel:${office.phone.replace(/[^+\d]/g, '')}`}
                          className="min-h-[40px] px-3.5 py-2 bg-white border border-[#DCE4EE] active:bg-[#F2F7F9] inline-flex items-center gap-2.5 text-[13.5px] font-semibold text-[#0e1d2a] tabular-nums"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#007B94] shrink-0" />
                          <span>{office.phone}</span>
                        </a>
                        <a
                          href={`mailto:${office.email}`}
                          className="min-h-[40px] px-3.5 py-2 bg-white border border-[#DCE4EE] active:bg-[#F2F7F9] inline-flex items-center gap-2.5 text-[13.5px] font-semibold text-[#0e1d2a] break-all"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#007B94] shrink-0" />
                          <span>{office.email}</span>
                        </a>
                      </div>

                      <div className="pt-3 border-t border-[#E5E3DF] text-[12.5px] text-[#59554E] leading-relaxed">
                        <span className="font-semibold text-[#161513]">
                          {t.contactPage.workingHoursLabel}:{' '}
                        </span>
                        <span className="tabular-nums">
                          {t.contactPage.workingHoursValue}
                        </span>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Desktop (lg+): Open Hairline Office Ledger */}
              <div className="hidden lg:block border-t border-[#E5E3DF]">
                {/* Ho Chi Minh City HQ */}
                <div className="group relative py-6 border-b border-[#E5E3DF]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[-1px] left-0 right-0 h-[1.5px] bg-[#007B94] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                  <div className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#007B94] mb-1.5">
                    {isVi ? 'Trụ sở chính' : 'Headquarters'}
                  </div>
                  <h4 className="text-[17px] font-semibold text-[#161513] tracking-tight">
                    {t.contactPage.hcmOffice.name}
                  </h4>
                  <p className="text-[14px] text-[#59554E] leading-[1.6] mt-1.5">
                    {t.contactPage.hcmOffice.address}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-3.5 text-[13.5px]">
                    <a
                      href={`tel:${t.contactPage.hcmOffice.phone.replace(/[^+\d]/g, '')}`}
                      className="inline-flex items-center gap-2 font-medium text-[#161513] hover:text-[#007B94] transition-colors tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#007B94] shrink-0" />
                      <span>{t.contactPage.hcmOffice.phone}</span>
                    </a>
                    <a
                      href={`mailto:${t.contactPage.hcmOffice.email}`}
                      className="inline-flex items-center gap-2 font-medium text-[#161513] hover:text-[#007B94] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#007B94] shrink-0" />
                      <span>{t.contactPage.hcmOffice.email}</span>
                    </a>
                  </div>
                </div>

                {/* Hanoi Office */}
                <div className="group relative py-6 border-b border-[#E5E3DF]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[-1px] left-0 right-0 h-[1.5px] bg-[#007B94] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                  <div className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#007B94] mb-1.5">
                    {isVi ? 'Văn phòng miền Bắc' : 'Northern Office'}
                  </div>
                  <h4 className="text-[17px] font-semibold text-[#161513] tracking-tight">
                    {t.contactPage.hnOffice.name}
                  </h4>
                  <p className="text-[14px] text-[#59554E] leading-[1.6] mt-1.5">
                    {t.contactPage.hnOffice.address}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-3.5 text-[13.5px]">
                    <a
                      href={`tel:${t.contactPage.hnOffice.phone.replace(/[^+\d]/g, '')}`}
                      className="inline-flex items-center gap-2 font-medium text-[#161513] hover:text-[#007B94] transition-colors tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#007B94] shrink-0" />
                      <span>{t.contactPage.hnOffice.phone}</span>
                    </a>
                    <a
                      href={`mailto:${t.contactPage.hnOffice.email}`}
                      className="inline-flex items-center gap-2 font-medium text-[#161513] hover:text-[#007B94] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#007B94] shrink-0" />
                      <span>{t.contactPage.hnOffice.email}</span>
                    </a>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="py-6 border-b border-[#E5E3DF]">
                  <div className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#7B766E] mb-1.5">
                    {t.contactPage.workingHoursLabel}
                  </div>
                  <div className="text-[14px] text-[#3F3C38] tabular-nums">
                    {t.contactPage.workingHoursValue}
                  </div>
                </div>

                {/* Official Social Channels */}
                <div className="pt-6">
                  <div className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#7B766E] mb-3.5">
                    {isVi ? 'Kênh thông tin chính thức' : 'Official Channels'}
                  </div>
                  <div className="flex flex-wrap items-center gap-6">
                    <a
                      href="https://www.linkedin.com/company/sunshine-gimasys-jsc/posts/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative inline-flex items-center gap-2.5 py-1 text-[13.5px] font-medium text-[#161513] hover:text-[#007B94] transition-colors duration-300"
                    >
                      <span className="w-7 h-7 rounded-full bg-[#EEF7FA] group-hover:bg-[#007B94] text-[#007B94] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                        <svg
                          className="w-3.5 h-3.5 fill-current shrink-0"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                      </span>
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#8C877F] group-hover:text-[#007B94] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#007B94] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                      />
                    </a>

                    <span className="h-3.5 w-[1px] bg-[#E5E3DF]" aria-hidden="true" />

                    <a
                      href="https://www.facebook.com/ssgerp/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative inline-flex items-center gap-2.5 py-1 text-[13.5px] font-medium text-[#161513] hover:text-[#007B94] transition-colors duration-300"
                    >
                      <span className="w-7 h-7 rounded-full bg-[#EEF7FA] group-hover:bg-[#007B94] text-[#007B94] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                        <svg
                          className="w-3.5 h-3.5 fill-current shrink-0"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                        </svg>
                      </span>
                      <span>Facebook</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#8C877F] group-hover:text-[#007B94] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#007B94] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column on Desktop (First on Mobile): Clean Architectural Consultation & RFP Form */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <div className="bg-[#FAF9F7] border border-[#E5E3DF] lg:border-0 p-4 sm:p-10 md:p-12">
                <div className="pb-4 mb-5 sm:pb-6 sm:mb-7 border-b border-[#E5E3DF]">
                  <h3 className="text-[20px] sm:text-[25px] font-semibold text-[#161513] tracking-tight leading-[1.25]">
                    {t.contactPage.formTitle}
                  </h3>
                  <p className="text-[13.5px] sm:text-[14px] text-[#59554E] mt-1.5 sm:mt-2 leading-[1.55]">
                    {isVi
                      ? 'Đội ngũ chuyên gia SSG sẽ tiếp nhận và phản hồi trong vòng 24 giờ làm việc.'
                      : 'Our advisory team will review your request and respond within 24 business hours.'}
                  </p>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  {submitted ? (
                    <motion.div
                      key="submitted"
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
                      className="py-8 px-5 sm:py-10 sm:px-8 bg-white border border-[#E5E3DF] space-y-4"
                    >
                      <div className="inline-flex items-center gap-2.5 text-[#007B94]">
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                        <span className="text-[12px] font-semibold tracking-[0.12em] uppercase">
                          {isVi ? 'Đã tiếp nhận yêu cầu' : 'Request Received'}
                        </span>
                      </div>
                      <h4 className="text-[19px] sm:text-[20px] font-semibold text-[#161513] tracking-tight">
                        {t.contactPage.confirmation.heading}
                      </h4>
                      <p className="text-[14px] sm:text-[14.5px] text-[#59554E] leading-[1.6]">
                        {t.contactPage.confirmation.body}
                      </p>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={resetForm}
                          className="flexport-btn w-full sm:w-auto text-white bg-[#0e1d2a] hover:bg-[#14233a] transition-colors cursor-pointer"
                        >
                          {t.contactPage.confirmation.newInquiry}
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{
                        opacity: 1,
                        transition: { duration: 0.3, ease: EASE_SMOOTH },
                      }}
                      exit={{
                        opacity: 0,
                        transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
                      }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-3.5 sm:space-y-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
                        <div>
                          <label
                            htmlFor="ssg-fullname"
                            className="block text-[12px] sm:text-[12.5px] font-semibold text-[#161513] mb-1.5 sm:mb-2"
                          >
                            {t.contactPage.fields.fullName}{' '}
                            <span className="text-[#C74634]">*</span>
                          </label>
                          <input
                            id="ssg-fullname"
                            type="text"
                            placeholder={
                              isVi ? 'Nguyễn Văn An' : 'e.g. Alex Nguyen'
                            }
                            value={formState.fullName}
                            onChange={(e) => {
                              setFormState({
                                ...formState,
                                fullName: e.target.value,
                              });
                              if (errors.fullName) {
                                setErrors((prev) => ({
                                  ...prev,
                                  fullName: false,
                                }));
                              }
                            }}
                            className={`w-full px-3.5 py-2.5 sm:px-4 sm:py-3 text-[15px] sm:text-[14.5px] text-[#161513] placeholder:text-[#9A958D] bg-white border transition-colors focus:outline-hidden ${
                              errors.fullName
                                ? 'border-[#C74634] focus:border-[#C74634]'
                                : 'border-[#E2DFD9] hover:border-[#C7C2B9] focus:border-[#007B94]'
                            }`}
                          />
                          {errors.fullName && (
                            <p className="mt-1 text-[12px] text-[#C74634]">
                              {isVi
                                ? 'Vui lòng nhập họ và tên.'
                                : 'Please enter your full name.'}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="ssg-role"
                            className="block text-[12px] sm:text-[12.5px] font-semibold text-[#161513] mb-1.5 sm:mb-2"
                          >
                            {t.contactPage.fields.titleRole}
                          </label>
                          <input
                            id="ssg-role"
                            type="text"
                            placeholder={
                              isVi
                                ? 'Giám đốc CNTT / CFO'
                                : 'CIO / IT Director / CFO'
                            }
                            value={formState.titleRole}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                titleRole: e.target.value,
                              })
                            }
                            className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 text-[15px] sm:text-[14.5px] text-[#161513] placeholder:text-[#9A958D] bg-white border border-[#E2DFD9] hover:border-[#C7C2B9] focus:border-[#007B94] transition-colors focus:outline-hidden"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="ssg-company"
                          className="block text-[12px] sm:text-[12.5px] font-semibold text-[#161513] mb-1.5 sm:mb-2"
                        >
                          {t.contactPage.fields.companyName}{' '}
                          <span className="text-[#C74634]">*</span>
                        </label>
                        <input
                          id="ssg-company"
                          type="text"
                          placeholder={
                            isVi
                              ? 'Tên công ty hoặc tập đoàn'
                              : 'Company or enterprise name'
                          }
                          value={formState.companyName}
                          onChange={(e) => {
                            setFormState({
                              ...formState,
                              companyName: e.target.value,
                            });
                            if (errors.companyName) {
                              setErrors((prev) => ({
                                ...prev,
                                companyName: false,
                              }));
                            }
                          }}
                          className={`w-full px-3.5 py-2.5 sm:px-4 sm:py-3 text-[15px] sm:text-[14.5px] text-[#161513] placeholder:text-[#9A958D] bg-white border transition-colors focus:outline-hidden ${
                            errors.companyName
                              ? 'border-[#C74634] focus:border-[#C74634]'
                              : 'border-[#E2DFD9] hover:border-[#C7C2B9] focus:border-[#007B94]'
                          }`}
                        />
                        {errors.companyName && (
                          <p className="mt-1 text-[12px] text-[#C74634]">
                            {isVi
                              ? 'Vui lòng nhập tên doanh nghiệp.'
                              : 'Please enter your company name.'}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
                        <div>
                          <label
                            htmlFor="ssg-email"
                            className="block text-[12px] sm:text-[12.5px] font-semibold text-[#161513] mb-1.5 sm:mb-2"
                          >
                            {t.contactPage.fields.email}{' '}
                            <span className="text-[#C74634]">*</span>
                          </label>
                          <input
                            id="ssg-email"
                            type="email"
                            placeholder="name@company.com"
                            value={formState.email}
                            onChange={(e) => {
                              setFormState({
                                ...formState,
                                email: e.target.value,
                              });
                              if (errors.email) {
                                setErrors((prev) => ({
                                  ...prev,
                                  email: false,
                                }));
                              }
                            }}
                            className={`w-full px-3.5 py-2.5 sm:px-4 sm:py-3 text-[15px] sm:text-[14.5px] text-[#161513] placeholder:text-[#9A958D] bg-white border transition-colors focus:outline-hidden ${
                              errors.email
                                ? 'border-[#C74634] focus:border-[#C74634]'
                                : 'border-[#E2DFD9] hover:border-[#C7C2B9] focus:border-[#007B94]'
                            }`}
                          />
                          {errors.email && (
                            <p className="mt-1 text-[12px] text-[#C74634]">
                              {isVi
                                ? 'Vui lòng nhập email công vụ hợp lệ.'
                                : 'Please enter a valid work email.'}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="ssg-phone"
                            className="block text-[12px] sm:text-[12.5px] font-semibold text-[#161513] mb-1.5 sm:mb-2"
                          >
                            {t.contactPage.fields.phone}{' '}
                            <span className="text-[#C74634]">*</span>
                          </label>
                          <input
                            id="ssg-phone"
                            type="tel"
                            placeholder={isVi ? '0901 234 567' : '+84 90 123 4567'}
                            value={formState.phone}
                            onChange={(e) => {
                              setFormState({
                                ...formState,
                                phone: e.target.value,
                              });
                              if (errors.phone) {
                                setErrors((prev) => ({
                                  ...prev,
                                  phone: false,
                                }));
                              }
                            }}
                            className={`w-full px-3.5 py-2.5 sm:px-4 sm:py-3 text-[15px] sm:text-[14.5px] text-[#161513] placeholder:text-[#9A958D] bg-white border transition-colors focus:outline-hidden tabular-nums ${
                              errors.phone
                                ? 'border-[#C74634] focus:border-[#C74634]'
                                : 'border-[#E2DFD9] hover:border-[#C7C2B9] focus:border-[#007B94]'
                            }`}
                          />
                          {errors.phone && (
                            <p className="mt-1 text-[12px] text-[#C74634]">
                              {isVi
                                ? 'Vui lòng nhập số điện thoại liên hệ.'
                                : 'Please enter your phone number.'}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="ssg-inquiry"
                          className="block text-[12px] sm:text-[12.5px] font-semibold text-[#161513] mb-1.5 sm:mb-2"
                        >
                          {t.contactPage.fields.inquiryType}
                        </label>
                        <div className="relative">
                          <select
                            id="ssg-inquiry"
                            value={formState.inquiryType}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                inquiryType: e.target.value,
                              })
                            }
                            className="w-full appearance-none px-3.5 py-2.5 sm:px-4 sm:py-3 pr-10 text-[15px] sm:text-[14.5px] text-[#161513] bg-white border border-[#E2DFD9] hover:border-[#C7C2B9] focus:border-[#007B94] transition-colors focus:outline-hidden cursor-pointer"
                          >
                            {t.contactPage.fields.inquiryOptions.map(
                              (opt, idx) => (
                                <option key={idx} value={opt}>
                                  {opt}
                                </option>
                              )
                            )}
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#59554E]" />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="ssg-details"
                          className="block text-[12px] sm:text-[12.5px] font-semibold text-[#161513] mb-1.5 sm:mb-2"
                        >
                          {t.contactPage.fields.details}
                        </label>
                        <textarea
                          id="ssg-details"
                          rows={3}
                          placeholder={
                            isVi
                              ? 'Chia sẻ ngắn gọn quy mô nhân sự, hệ thống hiện tại hoặc mục tiêu dự án...'
                              : 'Briefly describe your organization size, current systems, or project scope...'
                          }
                          value={formState.details}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              details: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 sm:min-h-[112px] text-[15px] sm:text-[14.5px] text-[#161513] placeholder:text-[#9A958D] bg-white border border-[#E2DFD9] hover:border-[#C7C2B9] focus:border-[#007B94] transition-colors focus:outline-hidden resize-none"
                        />
                      </div>

                      <div className="pt-2 sm:pt-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                        <button
                          type="submit"
                          className="group flexport-btn w-full sm:w-auto inline-flex items-center justify-center gap-3 text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
                        >
                          <span>{t.contactPage.fields.submit}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </button>
                        <span className="text-[12px] sm:text-[12.5px] text-[#7B766E] text-center sm:text-left">
                          {isVi
                            ? 'Thông tin doanh nghiệp được bảo mật tuyệt đối.'
                            : 'All enterprise inquiries remain strictly confidential.'}
                        </span>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
