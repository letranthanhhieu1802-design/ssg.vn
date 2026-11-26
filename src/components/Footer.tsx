import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { CorporateDictionary, PageId } from '../data/translations';
import { SsgLogo, SsgStylizedGWatermark } from './SsgBrandElements';

interface FooterProps {
  t: CorporateDictionary;
  onNavigate: (page: PageId, subTabId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ t, onNavigate }) => {
  const [workEmail, setWorkEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFooterGroup, setOpenFooterGroup] = useState<string | null>(null);

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const isVi = t.nav.home === 'Trang chủ';

  const go = (page: PageId, subTabId?: string, scrollToTop = true) => {
    onNavigate(page, subTabId);
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workEmail.trim()) return;
    setSubmitted(true);
  };

  // Interactive JS Canvas Dithering Pixel Matrix (Flexport-style animated wave + cursor ripple)
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = sectionRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let cellSize = 7; // 5px square + 2px gap on desktop; coarser on mobile for 60fps
    let squareSize = 5;
    const supportsHover = window.matchMedia('(hover: hover)').matches;

    const mouse = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: false,
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      cellSize = width < 640 ? 10 : 7;
      squareSize = width < 640 ? 6 : 5;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = -9999;
      mouse.targetY = -9999;
    };

    if (supportsHover) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    // Deterministic hash for per-cell shimmer threshold
    const cellHash = (c: number, r: number) => {
      const n = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
      return n - Math.floor(n);
    };

    const render = (timeMs: number) => {
      const tSec = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Smooth cursor interpolation
      if (mouse.active) {
        if (mouse.x < -1000) {
          mouse.x = mouse.targetX;
          mouse.y = mouse.targetY;
        } else {
          mouse.x += (mouse.targetX - mouse.x) * 0.14;
          mouse.y += (mouse.targetY - mouse.y) * 0.14;
        }
      } else {
        mouse.x = -9999;
        mouse.y = -9999;
      }

      const cols = Math.ceil(width / cellSize);
      const rows = Math.ceil(height / cellSize);
      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const radiusX = width * 0.44;
      const radiusY = height * 0.44;

      for (let r = 0; r < rows; r++) {
        const py = r * cellSize;
        const ny = (py - centerY) / radiusY;
        if (Math.abs(ny) > 1.08) continue;

        for (let c = 0; c < cols; c++) {
          const px = c * cellSize;
          const nx = (px - centerX) / radiusX;
          if (Math.abs(nx) > 1.08) continue;

          // Elliptical falloff mask concentrated in the center of the pre-footer
          const distSq = nx * nx + ny * ny;
          if (distSq > 1.05) continue;

          const radialEnvelope = Math.max(0, 1 - Math.pow(distSq, 0.85));

          // Layered organic wave motion across the matrix
          const wave1 = Math.sin(c * 0.09 - tSec * 1.35 + r * 0.05);
          const wave2 = Math.cos(r * 0.11 - tSec * 0.95 - c * 0.04);
          const wave3 = Math.sin((c + r) * 0.06 + tSec * 1.8);
          const waveCombo = (wave1 + wave2 + wave3) / 3; // -1 to 1

          const seed = cellHash(c, r);

          // Cursor proximity boost (interactive ripple around mouse)
          let cursorBoost = 0;
          if (mouse.active) {
            const dx = px - mouse.x;
            const dy = py - mouse.y;
            const dMouse = Math.sqrt(dx * dx + dy * dy);
            if (dMouse < 190) {
              const ripple = Math.sin(dMouse * 0.08 - tSec * 6) * 0.5 + 0.5;
              cursorBoost = (1 - dMouse / 190) * (0.45 + ripple * 0.35);
            }
          }

          // Base grid visibility + animated digital dithering highlights
          const baseAlpha = radialEnvelope * 0.16;
          const dynamicSignal =
            radialEnvelope * (0.5 + 0.5 * waveCombo) + cursorBoost;

          let alpha = baseAlpha;
          let isHighlight = false;

          // Dithering threshold: cells flicker alive as the wave passes over their seed
          if (dynamicSignal > seed * 0.82 + 0.12) {
            const pulse =
              Math.sin(tSec * (2.2 + seed * 3.5) + seed * 12) * 0.5 + 0.5;
            alpha = Math.min(
              0.78,
              baseAlpha +
                radialEnvelope * (0.22 + pulse * 0.32) +
                cursorBoost * 0.65
            );
            isHighlight = pulse > 0.62 || cursorBoost > 0.22;
          }

          if (alpha <= 0.025) continue;

          ctx.fillStyle = isHighlight
            ? `rgba(0, 255, 255, ${(alpha * 0.72).toFixed(3)})`
            : `rgba(112, 205, 221, ${(alpha * 0.78).toFixed(3)})`;
          ctx.fillRect(px, py, squareSize, squareSize);
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <footer className="relative overflow-hidden bg-[#0e1d2a] text-[#D5E1EC]">
      {/* =====================================================================
          1. SSG DIGITAL INTERACTIVE PRE-FOOTER BAND (#70CDDD -> #14233a -> #0e1d2a)
          ===================================================================== */}
      <div
        ref={sectionRef}
        className="relative overflow-hidden pt-14 pb-16 sm:pt-28 sm:pb-28"
        style={{
          background:
            'linear-gradient(180deg, #70CDDD 0%, #2C6F8A 28%, #14233a 64%, #0e1d2a 100%)',
        }}
      >
        {/* Radial atmospheric glow behind the canvas */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 60% at 50% 48%, rgba(112, 205, 221, 0.28) 0%, rgba(20, 35, 58, 0.18) 62%, transparent 100%)',
          }}
        />

        {/* Animated Interactive HTML5 Canvas Pixel Matrix */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 z-[1]"
        />

        {/* Main Pre-Footer Container with Top 1px Divider Line */}
        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
          <div className="border-t border-white/50 pt-8 sm:pt-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
              {/* Left Column: High-Impact Editorial Heading */}
              <div className="lg:col-span-6">
                <h2 className="text-[24px] sm:text-[36px] lg:text-[40px] font-medium text-white leading-[1.2] sm:leading-[1.18] tracking-[-0.02em] max-w-lg">
                  {isVi
                    ? 'Đăng ký nhận bản tin Giải pháp Quản trị ERP, Chuyển đổi số và xu hướng công nghệ mới nhất từ SSG.'
                    : 'Join our executive briefing to stay up to date on ERP architectures, digital transformation, and enterprise technology.'}
                </h2>
              </div>

              {/* Right Column: Minimalist Single-Step Corporate Email Form */}
              <div className="lg:col-span-6">
                {submitted ? (
                  <div className="border border-white/40 bg-[#0A1E46]/75 backdrop-blur-sm p-6 sm:p-8 text-white">
                    <div className="flex items-center gap-3 text-[#70CDDD] flexport-nav-item mb-2">
                      <Check className="w-4 h-4" />
                      <span>
                        {isVi ? 'ĐĂNG KÝ THÀNH CÔNG' : 'SUBSCRIPTION CONFIRMED'}
                      </span>
                    </div>
                    <p className="text-[15px] text-white/90 leading-[1.6]">
                      {isVi
                        ? `Cảm ơn Quý doanh nghiệp. Bản tin chuyên đề và tài liệu giải pháp SSG sẽ được gửi tới ${workEmail}.`
                        : `Thank you. SSG enterprise briefings and solution whitepapers will be sent to ${workEmail}.`}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setWorkEmail('');
                      }}
                      className="mt-4 flexport-nav-item text-[#70CDDD] hover:text-white underline cursor-pointer"
                    >
                      {isVi ? 'ĐĂNG KÝ EMAIL KHÁC' : 'REGISTER ANOTHER EMAIL'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="space-y-3">
                    <label
                      htmlFor="ssg-footer-work-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/90"
                    >
                      {isVi ? 'EMAIL DOANH NGHIỆP' : 'WORK EMAIL'}
                    </label>

                    <div className="flex flex-col sm:flex-row items-stretch gap-3">
                      <input
                        id="ssg-footer-work-email"
                        type="email"
                        required
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        placeholder={
                          isVi
                            ? 'Nhập email doanh nghiệp của bạn'
                            : 'Enter your work email'
                        }
                        className="flex-1 h-[46px] px-4 bg-[#14233a]/70 backdrop-blur-sm border border-white/55 text-[14px] text-white placeholder-white/60 focus:outline-none focus:border-[#00FFFF] focus:bg-[#14233a]/90 transition-colors duration-200 rounded-none"
                      />

                      <button
                        type="submit"
                        className="group h-[46px] px-6 inline-flex items-center justify-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.09em] text-white bg-[#C74634] hover:bg-[#A93828] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer rounded-none"
                      >
                        <span>{isVi ? 'ĐĂNG KÝ NHẬN TIN' : 'SUBSCRIBE'}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          2. SSG 4-COLUMN ARCHITECTURAL FOOTER DIRECTORY (#0e1d2a)
          ===================================================================== */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-6 pb-6 overflow-hidden">
        {/* Subtle SSG Stylized 'G' Auxiliary Graphic Watermark (Guideline Page 17-18) */}
        <SsgStylizedGWatermark className="hidden lg:block absolute -right-12 -bottom-16 w-[340px] h-[340px] opacity-40" />
        {/* Top Row: Clean Brand Logo */}
        <div className="border-t border-white/15 py-6 sm:py-8 flex items-center">
          <SsgLogo variant="negative" height={34} />
        </div>

        {/* 4-Column Balanced Navigation Grid (Collapsible Accordions on < sm Mobile) */}
        <div className="border-t border-white/15 py-4 sm:py-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-0 sm:gap-y-10 sm:gap-x-10 divide-y divide-white/10 sm:divide-y-0">
          {/* Col 1: GIẢI PHÁP */}
          <div className="py-3 sm:py-0 sm:space-y-4">
            <button
              type="button"
              onClick={() =>
                setOpenFooterGroup(
                  openFooterGroup === 'solutions' ? null : 'solutions'
                )
              }
              className="sm:pointer-events-none w-full flex items-center justify-between py-1 sm:py-0 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7E93AA] cursor-pointer sm:cursor-default"
            >
              <span>{t.nav.solutions}</span>
              <ChevronDown
                className={`w-4 h-4 sm:hidden transition-transform duration-200 ${
                  openFooterGroup === 'solutions' ? 'rotate-180 text-[#70CDDD]' : ''
                }`}
              />
            </button>
            <ul
              className={`${
                openFooterGroup === 'solutions' ? 'block pt-3 pb-2' : 'hidden'
              } sm:block space-y-2.5 text-[13.5px] text-[#D5E1EC]`}
            >
              {t.solutionsPage.tabs.map((sol) => (
                <li key={sol.id}>
                  <button
                    type="button"
                    onClick={() => go('solutions', sol.id)}
                    className="hover:text-white transition-colors cursor-pointer text-left leading-[1.45]"
                  >
                    {sol.name.replace(/^\d+\.\s*/, '')}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: DỊCH VỤ */}
          <div className="py-3 sm:py-0 sm:space-y-4">
            <button
              type="button"
              onClick={() =>
                setOpenFooterGroup(
                  openFooterGroup === 'services' ? null : 'services'
                )
              }
              className="sm:pointer-events-none w-full flex items-center justify-between py-1 sm:py-0 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7E93AA] cursor-pointer sm:cursor-default"
            >
              <span>{t.nav.services}</span>
              <ChevronDown
                className={`w-4 h-4 sm:hidden transition-transform duration-200 ${
                  openFooterGroup === 'services' ? 'rotate-180 text-[#70CDDD]' : ''
                }`}
              />
            </button>
            <ul
              className={`${
                openFooterGroup === 'services' ? 'block pt-3 pb-2' : 'hidden'
              } sm:block space-y-2.5 text-[13.5px] text-[#D5E1EC]`}
            >
              {t.servicesPage.tabs.map((srv) => (
                <li key={srv.id}>
                  <button
                    type="button"
                    onClick={() => go('services', srv.id)}
                    className="hover:text-white transition-colors cursor-pointer text-left leading-[1.45]"
                  >
                    {srv.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: CÔNG NGHỆ */}
          <div className="py-3 sm:py-0 sm:space-y-4">
            <button
              type="button"
              onClick={() =>
                setOpenFooterGroup(
                  openFooterGroup === 'technology' ? null : 'technology'
                )
              }
              className="sm:pointer-events-none w-full flex items-center justify-between py-1 sm:py-0 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7E93AA] cursor-pointer sm:cursor-default"
            >
              <span>{t.nav.technology}</span>
              <ChevronDown
                className={`w-4 h-4 sm:hidden transition-transform duration-200 ${
                  openFooterGroup === 'technology' ? 'rotate-180 text-[#70CDDD]' : ''
                }`}
              />
            </button>
            <ul
              className={`${
                openFooterGroup === 'technology' ? 'block pt-3 pb-2' : 'hidden'
              } sm:block space-y-2.5 text-[13.5px] text-[#D5E1EC]`}
            >
              <li>
                <button
                  type="button"
                  onClick={() => go('technology', 'platforms')}
                  className="hover:text-white transition-colors cursor-pointer text-left leading-[1.45]"
                >
                  {isVi ? 'Nền tảng Quản trị Đối tác' : 'Enterprise Platforms'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('technology', 'development')}
                  className="hover:text-white transition-colors cursor-pointer text-left leading-[1.45]"
                >
                  {isVi ? 'Phát triển & Low-Code' : 'App Dev & Low-Code'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('technology', 'ai-automation')}
                  className="hover:text-white transition-colors cursor-pointer text-left leading-[1.45]"
                >
                  {isVi ? 'Dữ liệu, AI & RPA' : 'Data, AI & Automation'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: VỀ SSG & VĂN PHÒNG */}
          <div className="py-3 sm:py-0 sm:space-y-4">
            <button
              type="button"
              onClick={() =>
                setOpenFooterGroup(
                  openFooterGroup === 'about' ? null : 'about'
                )
              }
              className="sm:pointer-events-none w-full flex items-center justify-between py-1 sm:py-0 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7E93AA] cursor-pointer sm:cursor-default"
            >
              <span>{t.nav.about}</span>
              <ChevronDown
                className={`w-4 h-4 sm:hidden transition-transform duration-200 ${
                  openFooterGroup === 'about' ? 'rotate-180 text-[#70CDDD]' : ''
                }`}
              />
            </button>
            <ul
              className={`${
                openFooterGroup === 'about' ? 'block pt-3 pb-3' : 'hidden'
              } sm:block space-y-2.5 text-[13.5px] text-[#D5E1EC] sm:pb-3.5 sm:border-b sm:border-white/10`}
            >
              {t.aboutPage.tabs.map((tab) => (
                <li key={tab.id}>
                  <button
                    type="button"
                    onClick={() => go('about', tab.id)}
                    className="hover:text-white transition-colors cursor-pointer text-left leading-[1.45]"
                  >
                    {tab.title}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => go('case-studies')}
                  className="hover:text-white transition-colors cursor-pointer text-left leading-[1.45]"
                >
                  {t.nav.caseStudies}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('about', 'contact', false)}
                  className="hover:text-white transition-colors cursor-pointer text-left leading-[1.45]"
                >
                  {isVi ? 'Liên hệ & Văn phòng' : 'Contact & Offices'}
                </button>
              </li>
            </ul>

            <div className="pt-3 sm:pt-0 space-y-1.5 text-[12.5px] text-[#94A7BC] leading-[1.45]">
              <div>
                <span className="text-white font-medium">TP. HCM:</span> 173A Nguyễn Văn Trỗi, Phú Nhuận
              </div>
              <div>
                <span className="text-white font-medium">Hà Nội:</span> Số 1 Đinh Lễ, Hoàn Kiếm
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="border-t border-white/15 pt-5 text-center font-mono text-[11px] uppercase tracking-[0.06em] text-[#7E93AA]">
          <span>{t.footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
};


