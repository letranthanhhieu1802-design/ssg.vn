import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Download,
  Mail,
  Phone,
} from 'lucide-react';
import { CorporateDictionary, PageId } from '../data/translations';
import { SsgLogo, SsgStylizedGWatermark } from './SsgBrandElements';
import { useCms } from '../context/CmsContext';

interface FooterProps {
  t: CorporateDictionary;
  onNavigate: (page: PageId, subTabId?: string) => void;
  onOpenPortal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  t,
  onNavigate,
  onOpenPortal,
}) => {
  const { addSubscriber } = useCms();
  const [workEmail, setWorkEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFooterGroup, setOpenFooterGroup] = useState<string | null>(null);

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const DEFAULT_COMPANY_PROFILE_PDF = '/assets/aistudio/SSG_Profile_9694e57a.pdf';
  const COMPANY_PROFILE_FILENAME = 'SSG-Company-Profile.pdf';

  const isVi = t.nav.home === 'Trang chủ';
  const profilePdfUrl =
    (t.footer.companyProfilePdfUrl || '').trim() || DEFAULT_COMPANY_PROFILE_PDF;

  const triggerPdfDownload = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = COMPANY_PROFILE_FILENAME;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const go = (page: PageId, subTabId?: string, scrollToTop = true) => {
    onNavigate(page, subTabId);
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = workEmail.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleaned || !emailPattern.test(cleaned)) {
      setEmailError(
        isVi
          ? 'Vui lòng nhập địa chỉ email doanh nghiệp hợp lệ.'
          : 'Please enter a valid work email address.'
      );
      return;
    }
    setEmailError('');
    setWorkEmail(cleaned);
    void addSubscriber(cleaned, isVi ? 'vi' : 'en');
    triggerPdfDownload(profilePdfUrl);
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

          // Layered calm organic wave motion across the matrix
          const wave1 = Math.sin(c * 0.09 - tSec * 0.72 + r * 0.05);
          const wave2 = Math.cos(r * 0.11 - tSec * 0.52 - c * 0.04);
          const wave3 = Math.sin((c + r) * 0.06 + tSec * 0.9);
          const waveCombo = (wave1 + wave2 + wave3) / 3; // -1 to 1

          const seed = cellHash(c, r);

          // Cursor proximity boost (interactive ripple around mouse)
          let cursorBoost = 0;
          if (mouse.active) {
            const dx = px - mouse.x;
            const dy = py - mouse.y;
            const dMouse = Math.sqrt(dx * dx + dy * dy);
            if (dMouse < 190) {
              const ripple = Math.sin(dMouse * 0.07 - tSec * 3.4) * 0.5 + 0.5;
              cursorBoost = (1 - dMouse / 190) * (0.42 + ripple * 0.32);
            }
          }

          // Base grid visibility + calm digital breathing highlights
          const baseAlpha = radialEnvelope * 0.16;
          const dynamicSignal =
            radialEnvelope * (0.5 + 0.5 * waveCombo) + cursorBoost;

          let alpha = baseAlpha;
          let isHighlight = false;

          // Smooth breathing threshold: cells gently brighten as the wave passes over their seed
          if (dynamicSignal > seed * 0.82 + 0.12) {
            const pulse =
              Math.sin(tSec * (1.05 + seed * 1.55) + seed * 12) * 0.5 + 0.5;
            alpha = Math.min(
              0.74,
              baseAlpha +
                radialEnvelope * (0.2 + pulse * 0.28) +
                cursorBoost * 0.6
            );
            isHighlight = pulse > 0.66 || cursorBoost > 0.24;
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
                    ? 'Nhận Hồ sơ Năng lực & kinh nghiệm triển khai hệ thống quản trị doanh nghiệp của SSG.'
                    : 'Access SSG’s Company Profile and enterprise transformation track record for your next project.'}
                </h2>
              </div>

              {/* Right Column: Minimalist Single-Step Company Profile Request Form */}
              <div className="lg:col-span-6">
                {submitted ? (
                  <div className="border border-white/35 bg-[#0B1724]/90 backdrop-blur-md p-6 sm:p-7 text-white">
                    <div className="flex items-center gap-2.5 text-[#70CDDD] flexport-nav-item mb-2">
                      <Check className="w-4 h-4" />
                      <span>
                        {isVi
                          ? 'ĐANG TỰ ĐỘNG TẢI HỒ SƠ NĂNG LỰC'
                          : 'DOWNLOADING COMPANY PROFILE'}
                      </span>
                    </div>
                    <p className="text-[14.5px] text-white/90 leading-[1.6]">
                      {isVi
                        ? `Cảm ơn Quý doanh nghiệp (${workEmail}). File PDF Hồ sơ Năng lực SSG đang tự động tải về thiết bị của bạn.`
                        : `Thank you (${workEmail}). SSG’s Company Profile PDF download has started automatically.`}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <a
                        href={profilePdfUrl}
                        download={COMPANY_PROFILE_FILENAME}
                        className="h-11 px-5 inline-flex items-center justify-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.09em] text-white bg-[#C74634] hover:bg-[#A93828] transition-colors rounded-none"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>
                          {isVi
                            ? 'TẢI LẠI FILE PDF'
                            : 'DOWNLOAD PDF AGAIN'}
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setWorkEmail('');
                        }}
                        className="flexport-nav-item text-[#70CDDD] hover:text-white underline cursor-pointer"
                      >
                        {isVi ? 'DÙNG EMAIL KHÁC' : 'USE ANOTHER EMAIL'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} noValidate className="space-y-2.5">
                    <label
                      htmlFor="ssg-footer-work-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/90"
                    >
                      {isVi ? 'EMAIL DOANH NGHIỆP' : 'WORK EMAIL'}
                    </label>

                    <div className="flex flex-col sm:flex-row items-stretch gap-2.5 sm:gap-3">
                      <div className="relative w-full sm:flex-1">
                        <Mail
                          aria-hidden="true"
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#70CDDD]/85"
                        />
                        <input
                          id="ssg-footer-work-email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          required
                          aria-invalid={Boolean(emailError)}
                          value={workEmail}
                          onChange={(e) => {
                            setWorkEmail(e.target.value);
                            if (emailError) setEmailError('');
                          }}
                          placeholder="name@company.com"
                          className={`w-full h-12 pl-10 pr-4 bg-[#0B1724]/92 backdrop-blur-md border text-[16px] sm:text-[14.5px] text-white placeholder:text-white/50 focus:outline-none focus:bg-[#0B1724] focus:ring-1 transition-all duration-200 rounded-none ${
                            emailError
                              ? 'border-[#F87171] focus:border-[#F87171] focus:ring-[#F87171]/30'
                              : 'border-white/35 hover:border-white/60 focus:border-[#00FFFF] focus:ring-[#00FFFF]/35'
                          }`}
                        />
                      </div>

                      <button
                        type="submit"
                        className="group w-full sm:w-auto h-12 px-6 inline-flex items-center justify-center gap-2 text-[12px] font-semibold uppercase tracking-[0.09em] text-white bg-[#C74634] hover:bg-[#A93828] active:bg-[#932F20] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer rounded-none"
                      >
                        <span>
                          {isVi
                            ? 'NHẬN HỒ SƠ NĂNG LỰC'
                            : 'GET COMPANY PROFILE'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>

                    {emailError ? (
                      <p className="text-[12.5px] text-[#FCA5A5] leading-[1.4]">
                        {emailError}
                      </p>
                    ) : (
                      <p className="text-[12.5px] text-white/70 leading-[1.5]">
                        {isVi
                          ? 'Tài liệu PDF tổng quan năng lực tư vấn, đội ngũ chuyên gia và các dự án ERP tiêu biểu của SSG.'
                          : 'Executive PDF deck covering SSG’s consulting capabilities, engineering team, and reference projects.'}
                      </p>
                    )}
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
        {/* Top Row: Clean Brand Logo + Editorial Official Social Links */}
        <div className="border-t border-white/15 py-6 sm:py-8 flex flex-wrap items-center justify-between gap-4">
          <SsgLogo variant="negative" height={34} />

          <div className="flex items-center gap-5 sm:gap-6">
            <a
              href="https://www.linkedin.com/company/sunshine-gimasys-jsc/posts/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SSG JSC on LinkedIn"
              title="LinkedIn — SSG JSC"
              className="group relative inline-flex items-center gap-2.5 py-1.5 text-[#D5E1EC] hover:text-white transition-colors duration-300"
            >
              <span className="w-7 h-7 rounded-full bg-white/[0.07] group-hover:bg-[#00FFFF]/15 text-[#94A7BC] group-hover:text-[#00FFFF] flex items-center justify-center transition-colors duration-300">
                <svg
                  className="w-3.5 h-3.5 fill-current shrink-0"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </span>
              <span className="text-[13px] font-medium tracking-[0.01em]">
                LinkedIn
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#7E93AA] group-hover:text-[#00FFFF] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#70CDDD] to-[#00FFFF] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
              />
            </a>

            <span className="h-3.5 w-[1px] bg-white/15" aria-hidden="true" />

            <a
              href="https://www.facebook.com/ssgerp/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SSG JSC on Facebook"
              title="Facebook — SSG ERP"
              className="group relative inline-flex items-center gap-2.5 py-1.5 text-[#D5E1EC] hover:text-white transition-colors duration-300"
            >
              <span className="w-7 h-7 rounded-full bg-white/[0.07] group-hover:bg-[#00FFFF]/15 text-[#94A7BC] group-hover:text-[#00FFFF] flex items-center justify-center transition-colors duration-300">
                <svg
                  className="w-3.5 h-3.5 fill-current shrink-0"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </span>
              <span className="text-[13px] font-medium tracking-[0.01em]">
                Facebook
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#7E93AA] group-hover:text-[#00FFFF] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#70CDDD] to-[#00FFFF] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
              />
            </a>
          </div>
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
                <span className="text-white font-medium">TP. HCM:</span>{' '}
                {t.contactPage.hcmOffice.address}
              </div>
              <div>
                <span className="text-white font-medium">Hà Nội:</span>{' '}
                {t.contactPage.hnOffice.address}
              </div>
            </div>
          </div>
        </div>

        {/* Executive Key Contacts Strip */}
        <div className="border-t border-white/15 py-6 sm:py-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start lg:items-center">
          <div className="lg:col-span-3">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#70CDDD]">
              {isVi ? 'Đầu mối liên hệ chính' : 'Key Contacts'}
            </div>
            <p className="text-[12.5px] text-[#94A7BC] mt-1 leading-relaxed">
              {isVi
                ? 'Trao đổi trực tiếp về tư vấn giải pháp & hợp tác dự án.'
                : 'Direct executive points of contact for advisory & partnerships.'}
            </p>
          </div>

          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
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
                className="pl-4 border-l border-[#70CDDD]/45 space-y-1.5"
              >
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <span className="text-[14.5px] font-semibold text-white">
                    {person.name}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#70CDDD]">
                    {person.role}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-[#B8C8D8]">
                  <a
                    href={person.phoneHref}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums"
                  >
                    <Phone className="w-3 h-3 text-[#70CDDD] shrink-0" />
                    <span>{person.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${person.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <Mail className="w-3 h-3 text-[#70CDDD] shrink-0" />
                    <span>{person.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="border-t border-white/15 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[#7E93AA]">
          <span>{t.footer.copyright}</span>
          <span className="text-[#7E93AA]/80">
            {isVi ? 'MST: 0305400820 · Thành lập 2007' : 'TAX ID: 0305400820 · EST. 2007'}
          </span>
        </div>
      </div>
    </footer>
  );
};


