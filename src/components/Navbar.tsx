import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  ArrowRight,
  Layers,
  Box,
  Building2,
  Cpu,
  Code2,
  Workflow,
  ChevronDown,
  Globe,
  FileText,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CorporateDictionary, Language, PageId } from '../data/translations';
import { SsgLogo } from './SsgBrandElements';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  activePage: PageId;
  onNavigate: (page: PageId, subTabId?: string) => void;
  t: CorporateDictionary;
}

interface MegaMenuColumn {
  header: string;
  Icon: React.ElementType;
  links: {
    label: string;
    page: PageId;
    subTabId?: string;
    scrollToTop?: boolean;
  }[];
}

interface MegaMenuConfig {
  columns: MegaMenuColumn[];
  spotlight: {
    image: string;
    title: string;
    description: string;
    page: PageId;
    subTabId?: string;
  };
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onLanguageChange,
  activePage,
  onNavigate,
  t,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<PageId | null>(null);
  const [mobileExpandedId, setMobileExpandedId] = useState<PageId | null>(null);

  const isVi = lang === 'vi';

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let accumulatedDelta = 0;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollY;

      setScrolled(currentY > 24);

      // Accumulate scroll in the same direction; reset when reversing direction
      if (
        (deltaY > 0 && accumulatedDelta < 0) ||
        (deltaY < 0 && accumulatedDelta > 0)
      ) {
        accumulatedDelta = 0;
      }
      accumulatedDelta += deltaY;

      if (currentY <= 48) {
        setNavHidden(false);
        accumulatedDelta = 0;
      } else if (accumulatedDelta > 28 && currentY > 88) {
        // Smoothly retract upward after purposeful downward scroll
        setNavHidden(true);
        setOpenMenuId(null);
      } else if (accumulatedDelta < -18) {
        // Smoothly glide back down on upward scroll
        setNavHidden(false);
      }

      lastScrollY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string; hasMega: boolean }[] = [
    { id: 'home', label: t.nav.home, hasMega: false },
    { id: 'services', label: t.nav.services, hasMega: true },
    { id: 'solutions', label: t.nav.solutions, hasMega: true },
    { id: 'technology', label: t.nav.technology, hasMega: true },
    { id: 'case-studies', label: t.nav.caseStudies, hasMega: true },
    { id: 'about', label: t.nav.about, hasMega: false },
  ];

  const megaMenus: Record<string, MegaMenuConfig> = {
    services: {
      columns: [
        {
          header: isVi
            ? 'DỊCH VỤ ERP & NỀN TẢNG ORACLE'
            : 'ORACLE ERP & CORE PLATFORMS',
          Icon: Layers,
          links: t.servicesPage.tabs
            .filter((srv) => srv.category === 'oracle-erp')
            .map((srv) => ({
              label: srv.title,
              page: 'services' as PageId,
              subTabId: srv.id,
            })),
        },
        {
          header: isVi
            ? 'MỞ RỘNG, TÍCH HỢP & VẬN HÀNH'
            : 'EXTENSIONS, INTEGRATION & OPS',
          Icon: Code2,
          links: t.servicesPage.tabs
            .filter((srv) => srv.category === 'extensions-ops')
            .map((srv) => ({
              label: srv.title,
              page: 'services' as PageId,
              subTabId: srv.id,
            })),
        },
      ],
      spotlight: {
        image: '/assets/aistudio/banner1__1__309985a8.jpg',
        title: isVi
          ? 'Đồng hành xuyên suốt từ Tư vấn Chuyển đổi số đến Hỗ trợ Vận hành'
          : 'End-to-End Partnership from DX Consulting to Operations Support',
        description: isVi
          ? '50+ Chuyên gia Tư vấn Giải pháp và 30+ Kỹ thuật viên triển khai trên phạm vi toàn quốc.'
          : '50+ Solution Consultants and 30+ Engineers delivering nationwide enterprise projects.',
        page: 'services',
      },
    },
    solutions: {
      columns: [
        {
          header: isVi ? 'NHÓM GIẢI PHÁP' : 'SOLUTION GROUPS',
          Icon: Layers,
          links: t.solutionsPage.tabs.map((sol) => ({
            label: sol.name.replace(/^\d+\.\s*/, ''),
            page: 'solutions' as PageId,
            subTabId: sol.id,
          })),
        },
        {
          header: isVi ? 'SẢN PHẨM SSG' : 'SSG PRODUCTS',
          Icon: Box,
          links: t.home.ssgProducts.map((prod) => ({
            label: prod.name,
            page: 'solutions' as PageId,
            subTabId: 'products',
          })),
        },
        {
          header: isVi ? 'NGÀNH NGHỀ' : 'INDUSTRIES',
          Icon: Building2,
          links: t.industriesPage.sectors.map((sec) => ({
            label: sec.name,
            page: 'solutions' as PageId,
            subTabId: sec.id,
          })),
        },
      ],
      spotlight: {
        image: '/assets/aistudio/banner1_a56ee58d.jpg',
        title: isVi
          ? 'Đồng hành cùng 40+ Ngân hàng & Tập đoàn lớn tại Việt Nam'
          : 'Trusted by 40+ Leading Banks & Enterprise Groups in Vietnam',
        description:
          'ACB, MB, VIB, HDBank, SHB, Prudential, Hoa Sen Group, Tôn Đông Á, Vinamilk, Unilever, Masan, AEON, PVOIL, Gemadept, RMIT.',
        page: 'solutions',
        subTabId: 'clients',
      },
    },
    technology: {
      columns: [
        {
          header: isVi ? 'NỀN TẢNG QUẢN TRỊ' : 'ENTERPRISE PLATFORMS',
          Icon: Cpu,
          links: [
            {
              label: 'Oracle E-Business Suite',
              page: 'technology',
              subTabId: 'platforms',
            },
            {
              label: 'Oracle Fusion Applications',
              page: 'technology',
              subTabId: 'platforms',
            },
            {
              label: 'Oracle Hyperion & NetSuite',
              page: 'technology',
              subTabId: 'platforms',
            },
            {
              label: 'Microsoft · Siemens · Kinaxis',
              page: 'technology',
              subTabId: 'platforms',
            },
            {
              label: 'SAS · ManageEngine · iDempiere',
              page: 'technology',
              subTabId: 'platforms',
            },
            {
              label: 'HwaCom Systems · dbiz',
              page: 'technology',
              subTabId: 'platforms',
            },
          ],
        },
        {
          header: isVi ? 'PHÁT TRIỂN & LOW-CODE' : 'DEVELOPMENT & LOW-CODE',
          Icon: Code2,
          links: [
            {
              label: 'Oracle APEX',
              page: 'technology',
              subTabId: 'development',
            },
            {
              label: 'Microsoft Power Platform',
              page: 'technology',
              subTabId: 'development',
            },
            {
              label: 'Mendix Low-Code',
              page: 'technology',
              subTabId: 'development',
            },
            {
              label: '.NET Core',
              page: 'technology',
              subTabId: 'development',
            },
            {
              label: 'Node.js & React',
              page: 'technology',
              subTabId: 'development',
            },
          ],
        },
        {
          header: isVi ? 'DỮ LIỆU, AI & TỰ ĐỘNG HÓA' : 'DATA, AI & AUTOMATION',
          Icon: Workflow,
          links: [
            {
              label: 'Embedded AI Agents & Chatbot',
              page: 'technology',
              subTabId: 'ai-automation',
            },
            {
              label: 'n8n Workflow Automation',
              page: 'technology',
              subTabId: 'ai-automation',
            },
            {
              label: 'RPA & AI Robotics',
              page: 'technology',
              subTabId: 'ai-automation',
            },
            {
              label: 'Enterprise Service Bus (ESB) & MDM',
              page: 'technology',
              subTabId: 'ai-automation',
            },
            {
              label: 'Cybersecurity & System Tuning',
              page: 'technology',
              subTabId: 'ai-automation',
            },
          ],
        },
      ],
      spotlight: {
        image: '/assets/aistudio/banner4_264012fd.jpg',
        title: isVi
          ? 'Kiến trúc Công nghệ Hiện đại kết hợp Core ERP, Low-Code & AI'
          : 'Modern Enterprise Architecture Combining Core ERP, Low-Code & AI',
        description: isVi
          ? 'Tích hợp đồng bộ nền tảng Oracle cùng hệ sinh thái mở rộng linh hoạt.'
          : 'Seamlessly integrating Oracle platforms with agile extension stacks.',
        page: 'technology',
        subTabId: 'platforms',
      },
    },
    'case-studies': {
      columns: [
        {
          header: isVi ? 'THEO LĨNH VỰC' : 'BY INDUSTRY',
          Icon: Building2,
          links: [
            {
              label: isVi ? 'Ngân hàng & Tài chính' : 'Banking & Finance',
              page: 'case-studies',
              subTabId: 'banking',
            },
            {
              label: isVi ? 'Sản xuất & Vật liệu Xây dựng' : 'Manufacturing & Steel',
              page: 'case-studies',
              subTabId: 'manufacturing',
            },
            {
              label: isVi ? 'Tiêu dùng Nhanh (FMCG) & Bán lẻ' : 'FMCG & Retail',
              page: 'case-studies',
              subTabId: 'fmcg',
            },
            {
              label: isVi ? 'Năng lượng & Hạ tầng' : 'Energy & Infrastructure',
              page: 'case-studies',
              subTabId: 'energy',
            },
            {
              label: isVi ? 'Logistics & Dịch vụ' : 'Logistics & Services',
              page: 'case-studies',
              subTabId: 'logistics',
            },
          ],
        },
        {
          header: isVi ? 'DỰ ÁN TIÊU BIỂU' : 'FEATURED ENGAGEMENTS',
          Icon: FileText,
          links: [
            {
              label: isVi
                ? 'Quản trị Tài chính, Ngân sách & Mua sắm Ngân hàng'
                : 'Commercial Banking ERP, Budgeting & Procurement',
              page: 'case-studies',
              subTabId: 'banking-erp-epm',
            },
            {
              label: isVi
                ? 'Số hóa Sản xuất Đa nhà máy & Giá thành ngành Thép'
                : 'Multi-Plant Steel Production & Actual Costing',
              page: 'case-studies',
              subTabId: 'steel-multiplant-erp',
            },
            {
              label: isVi
                ? 'Đồng bộ Chuỗi Cung ứng & Điểm bán ngành FMCG'
                : 'National FMCG Supply Chain & POS Synchronization',
              page: 'case-studies',
              subTabId: 'fmcg-national-supply',
            },
            {
              label: isVi
                ? 'Hợp nhất Tài chính & Thanh toán Tập trung Năng lượng'
                : 'Energy Multi-Entity Consolidation & Payment Hub',
              page: 'case-studies',
              subTabId: 'energy-payment-consolidation',
            },
          ],
        },
      ],
      spotlight: {
        image: '/assets/aistudio/banner2_62141d3b.jpg',
        title: isVi
          ? 'Hơn 19 năm triển khai thực chiến tại các Ngân hàng & Tập đoàn hàng đầu'
          : '19+ Years of Enterprise Delivery Across Leading Banks & Conglomerates',
        description: isVi
          ? 'Khám phá kiến trúc giải pháp và kết quả đo lường thực tế từ các dự án trọng điểm của SSG.'
          : 'Explore solution architectures and measurable operational outcomes from flagship SSG engagements.',
        page: 'case-studies',
      },
    },
  };

  const handleSelectLink = (
    page: PageId,
    subTabId?: string,
    scrollToTop = true
  ) => {
    setOpenMenuId(null);
    setMobileOpen(false);
    onNavigate(page, subTabId);
    if (scrollToTop && subTabId !== 'contact') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const currentMega = openMenuId ? megaMenus[openMenuId] : null;
  const isTranslucentGlass = scrolled || openMenuId !== null;
  const shouldHideNavbar = navHidden && !mobileOpen && openMenuId === null;

  return (
    <motion.header
      initial={false}
      animate={{
        y: shouldHideNavbar ? -82 : 0,
      }}
      transition={{
        duration: 0.82,
        ease: [0.4, 0, 0.2, 1],
      }}
      onMouseLeave={() => setOpenMenuId(null)}
      className={`fixed top-0 left-0 right-0 z-50 text-white will-change-transform ${
        shouldHideNavbar ? 'pointer-events-none' : ''
      } ${
        isTranslucentGlass
          ? 'bg-[#0e1d2a]/88 backdrop-blur-xl backdrop-saturate-150 border-b border-[#70CDDD]/20 shadow-[0_10px_30px_-10px_rgba(14,29,42,0.55)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`h-[62px] lg:h-[74px] flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-4 lg:gap-6 ${
            isTranslucentGlass ? '' : 'border-b border-white/25'
          }`}
        >
          {/* Zone 1: Official SSG Vector Logo */}
          <button
            type="button"
            onClick={() => handleSelectLink('home')}
            className="inline-flex items-center shrink-0 lg:justify-self-start cursor-pointer text-left focus:outline-hidden"
            aria-label="SSG Home"
          >
            <span className="lg:hidden">
              <SsgLogo variant="negative" height={26} />
            </span>
            <span className="hidden lg:inline-flex">
              <SsgLogo variant="negative" height={32} />
            </span>
          </button>

          {/* Zone 2: True-Centered Navigation Links */}
          <nav className="hidden lg:flex items-center justify-self-center h-full gap-7">
            {navItems.map((item) => {
              const isHovered = openMenuId === item.id;
              const isActive =
                openMenuId === null
                  ? activePage === item.id
                  : openMenuId === item.id;

              return (
                <div
                  key={item.id}
                  onMouseEnter={() =>
                    setOpenMenuId(item.hasMega ? item.id : null)
                  }
                  className="relative h-full flex items-center"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectLink(item.id)}
                    className={`flexport-nav-item relative h-full inline-flex items-center transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive || isHovered
                        ? 'text-white'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>

                  {/* Flexport Signature 5x5px White Square Dot Below Active/Hovered Item */}
                  {isActive && (
                    <motion.div
                      layoutId="flexport-navbar-dot"
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[5px] h-[5px] bg-white"
                      transition={{
                        duration: 0.18,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher & Compact Refined CTA Button */}
          <div className="flex items-center gap-3.5 shrink-0 lg:justify-self-end">
            <button
              type="button"
              onClick={() => onLanguageChange(lang === 'vi' ? 'en' : 'vi')}
              aria-label={
                lang === 'vi'
                  ? 'Switch language to English'
                  : 'Chuyển ngôn ngữ sang Tiếng Việt'
              }
              title={
                lang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'
              }
              className="group inline-flex items-center gap-1.5 h-8 px-2.5 rounded-[4px] text-white/80 hover:text-white hover:bg-white/[0.08] transition-colors duration-200 cursor-pointer select-none"
            >
              <Globe className="w-3.5 h-3.5 stroke-[1.6] text-white/60 group-hover:text-[#70CDDD] transition-colors duration-200" />
              <span className="relative inline-flex items-center justify-center w-[20px] h-4 overflow-hidden text-[12px] font-medium uppercase tracking-[0.06em]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={lang}
                    initial={{ y: 7, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -7, opacity: 0 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block leading-none"
                  >
                    {lang.toUpperCase()}
                  </motion.span>
                </AnimatePresence>
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectLink('about', 'contact', false)}
              className="group hidden sm:inline-flex items-center gap-2 h-[34px] px-4 text-[11px] font-semibold uppercase tracking-[0.08em] leading-none text-white bg-[#C74634] hover:bg-[#A93828] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.nav.cta}</span>
              <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 text-white/85 hover:text-white cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Flexport-Style Full-Width White Mega-Menu Panel */}
      <AnimatePresence>
        {currentMega && (
          <motion.div
            key={openMenuId}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block w-full bg-white text-[#161513] border-b border-[#E5E3DF] shadow-xl"
          >
            <div className="max-w-7xl mx-auto px-6 sm:px-8 py-9">
              <div className="grid grid-cols-12 gap-8 items-start">
                {/* Left Columns */}
                <div
                  className={`col-span-8 grid ${
                    currentMega.columns.length === 3
                      ? 'grid-cols-3'
                      : 'grid-cols-2'
                  } gap-8`}
                >
                  {currentMega.columns.map((col, idx) => {
                    const ColIcon = col.Icon;
                    return (
                      <div key={idx} className="space-y-3">
                        {/* Light Cyan-Tinted Category Header Bar */}
                        <div className="bg-[#EEF7FA] px-3.5 py-2 flex items-center gap-2.5">
                          <ColIcon
                            className="w-3.5 h-3.5 text-[#007B94] shrink-0"
                            strokeWidth={2}
                          />
                          <span className="flexport-mega-header text-[#007B94]">
                            {col.header}
                          </span>
                        </div>

                        {/* Column Sub-Links */}
                        <ul className="space-y-0.5 pt-1">
                          {col.links.map((link, lIdx) => (
                            <li key={lIdx}>
                              <button
                                type="button"
                                onClick={() =>
                                  handleSelectLink(
                                    link.page,
                                    link.subTabId,
                                    link.scrollToTop ?? true
                                  )
                                }
                                className="w-full text-left py-1.5 text-[14.5px] font-normal text-[#0e1d2a] hover:text-[#007B94] transition-colors cursor-pointer"
                              >
                                {link.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>

                {/* Right Column (4 cols): Spotlight Card */}
                <div className="col-span-4 pl-6">
                  <div
                    onClick={() =>
                      handleSelectLink(
                        currentMega.spotlight.page,
                        currentMega.spotlight.subTabId,
                        currentMega.spotlight.subTabId !== 'contact'
                      )
                    }
                    className="group cursor-pointer block"
                  >
                    <div className="relative h-36 w-full overflow-hidden bg-[#0e1d2a]">
                      <img
                        src={currentMega.spotlight.image}
                        alt={currentMega.spotlight.title}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-103"
                      />
                      <div className="absolute bottom-0 right-0 w-10 h-10 bg-[#0e1d2a] group-hover:bg-[#00FFFF] text-white group-hover:text-[#0e1d2a] flex items-center justify-center transition-colors">
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </div>
                    </div>

                    <h4 className="text-[20px] leading-[1.3] font-medium text-[#0e1d2a] group-hover:text-[#007B94] transition-colors mt-4 mb-2">
                      {currentMega.spotlight.title}
                    </h4>

                    <p className="text-[12.5px] text-[#5C646E] leading-relaxed">
                      {currentMega.spotlight.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-white text-[#161513] border-b border-[#E5E3DF] max-h-[82vh] overflow-y-auto"
          >
            <div className="px-6 py-5 space-y-2">
              <nav className="flex flex-col divide-y divide-[#ECE9E2]">
                {navItems.map((item) => {
                  const isActive = activePage === item.id;
                  const mega = item.hasMega ? megaMenus[item.id] : null;
                  const isExpanded = mobileExpandedId === item.id;

                  return (
                    <div key={item.id} className="py-1">
                      <div className="flex items-center justify-between min-h-[44px]">
                        <button
                          type="button"
                          onClick={() => handleSelectLink(item.id)}
                          className={`flexport-nav-item flex-1 py-3 text-left transition-colors cursor-pointer ${
                            isActive
                              ? 'text-[#007B94] font-bold'
                              : 'text-[#0e1d2a]'
                          }`}
                        >
                          {item.label}
                        </button>
                        {mega && (
                          <button
                            type="button"
                            onClick={() =>
                              setMobileExpandedId(isExpanded ? null : item.id)
                            }
                            aria-label={`Toggle ${item.label}`}
                            className="inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#5C646E] cursor-pointer"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${
                                isExpanded ? 'rotate-180 text-[#007B94]' : ''
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {mega && isExpanded && (
                        <div className="pl-2 pb-3 pt-1 space-y-4">
                          {mega.columns.map((col, cIdx) => (
                            <div key={cIdx} className="space-y-1.5">
                              <div className="flexport-mega-header text-[#007B94] bg-[#EEF7FA] px-2.5 py-1.5">
                                {col.header}
                              </div>
                              <ul className="space-y-0.5 pl-1">
                                {col.links.map((lnk, lIdx) => (
                                  <li key={lIdx}>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleSelectLink(
                                          lnk.page,
                                          lnk.subTabId,
                                          lnk.scrollToTop ?? true
                                        )
                                      }
                                      className="w-full py-2 px-1.5 text-left text-[14px] text-[#14233a] hover:text-[#007B94] cursor-pointer"
                                    >
                                      {lnk.label}
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => handleSelectLink('about', 'contact', false)}
                  className="flexport-btn w-full text-center text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
                >
                  {t.nav.cta}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
