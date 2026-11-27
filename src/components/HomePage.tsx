import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
  memo,
} from 'react';
import { ArrowRight, ChevronDown, Layers, Code2, Users, Network } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CorporateDictionary, PageId } from '../data/translations';
import { getHeroSlides, HeroSlideConfig } from '../data/heroSlides';
import {
  DualRowClientMarquee,
  CobaltPixelDitheringCanvas,
} from './ClientLogoSprite';
import { OracleSolutionsExplorer } from './OracleSolutionsExplorer';
import { TechnologyPartnersSection } from './TechnologyPartnersSection';
import { MobileSwipeDeck } from './MobileSwipeDeck';

interface HomePageProps {
  t: CorporateDictionary;
  customHeroSlides?: HeroSlideConfig[];
  onNavigate: (page: PageId, subTabId?: string) => void;
}

const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface Point2D {
  x: number;
  y: number;
}

interface StreamCurve {
  p0: Point2D;
  p1: Point2D;
  p2: Point2D;
  p3: Point2D;
}

interface LightPacket {
  curveIndex: number;
  progress: number;
  speed: number;
  length: number;
  alpha: number;
  width: number;
}

//Normalized cubic Bezier paths aligned with the binary data ribbons in banner3_826fb0c7.jpg
//Converging toward the glowing hub at (x: ~0.70, y: ~0.46)
const HERO_DATA_STREAMS: StreamCurve[] = [
  // Left-upper ribbon flowing into hub
  {
    p0: { x: 0.14, y: 0.38 },
    p1: { x: 0.34, y: 0.37 },
    p2: { x: 0.54, y: 0.43 },
    p3: { x: 0.70, y: 0.46 },
  },
  // Left-lower foreground ribbon flowing into hub
  {
    p0: { x: 0.24, y: 0.94 },
    p1: { x: 0.38, y: 0.72 },
    p2: { x: 0.56, y: 0.55 },
    p3: { x: 0.70, y: 0.46 },
  },
  // Deep background upper-center ribbon flowing into hub
  {
    p0: { x: 0.46, y: 0.16 },
    p1: { x: 0.42, y: 0.31 },
    p2: { x: 0.60, y: 0.36 },
    p3: { x: 0.70, y: 0.46 },
  },
  // Top-right S-curve ribbon flowing into hub
  {
    p0: { x: 0.94, y: 0.14 },
    p1: { x: 0.72, y: 0.19 },
    p2: { x: 0.77, y: 0.34 },
    p3: { x: 0.70, y: 0.46 },
  },
  // Hub radiating out to right-middle ribbon
  {
    p0: { x: 0.70, y: 0.46 },
    p1: { x: 0.80, y: 0.40 },
    p2: { x: 0.90, y: 0.42 },
    p3: { x: 1.02, y: 0.49 },
  },
  // Hub radiating down to front-center crest ribbon
  {
    p0: { x: 0.70, y: 0.46 },
    p1: { x: 0.74, y: 0.58 },
    p2: { x: 0.84, y: 0.68 },
    p3: { x: 0.76, y: 0.98 },
  },
  // Hub radiating out to lower-right ribbon
  {
    p0: { x: 0.70, y: 0.46 },
    p1: { x: 0.81, y: 0.52 },
    p2: { x: 0.91, y: 0.57 },
    p3: { x: 1.02, y: 0.65 },
  },
];

function evalCubicBezier(curve: StreamCurve, t: number): Point2D {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  return {
    x:
      uuu * curve.p0.x +
      3 * uu * t * curve.p1.x +
      3 * u * tt * curve.p2.x +
      ttt * curve.p3.x,
    y:
      uuu * curve.p0.y +
      3 * uu * t * curve.p1.y +
      3 * u * tt * curve.p2.y +
      ttt * curve.p3.y,
  };
}

// Smooth JS Count-Up component for the 4 Enterprise Metrics (Option 1)
const AnimatedMetricFigure: React.FC<{ rawFigure: string }> = ({ rawFigure }) => {
  const trimmed = rawFigure.trim();
  const isSimpleCountable = /^\d+\+?$/.test(trimmed);
  const numMatch = trimmed.match(/\d+/);
  const targetNum = numMatch ? parseInt(numMatch[0], 10) : 0;
  const hasPlus = trimmed.endsWith('+');
  const startNum = targetNum > 1000 ? 1985 : 0;

  const [displayNum, setDisplayNum] = useState<number>(startNum);
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef<boolean>(false);

  useEffect(() => {
    if (!isSimpleCountable) return;
    hasAnimatedRef.current = false;
    setDisplayNum(startNum);

    const el = containerRef.current;
    if (!el) return;

    const triggerAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const durationMs = 1350;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(startNum + (targetNum - startNum) * eased);
        setDisplayNum(current);

        if (progress < 1) {
          window.requestAnimationFrame(tick);
        }
      };

      window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          triggerAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isSimpleCountable, targetNum, startNum]);

  if (!isSimpleCountable) {
    return (
      <span className="inline-flex items-baseline text-[36px] sm:text-[54px] lg:text-[60px] font-light tracking-[-0.04em] leading-none text-[#111315] tabular-nums select-none">
        {trimmed}
      </span>
    );
  }

  return (
    <span
      ref={containerRef}
      className="inline-flex items-baseline text-[36px] sm:text-[54px] lg:text-[60px] font-light tracking-[-0.04em] leading-none text-[#111315] tabular-nums select-none"
    >
      <span>{displayNum}</span>
      {hasPlus && (
        <span className="text-[26px] sm:text-[42px] font-light text-[#0088A9] ml-0.5">
          +
        </span>
      )}
    </span>
  );
};

const HERO_SLIDE_DURATION_MS = 9500;
const HERO_EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const HERO_EASE_EXIT: [number, number, number, number] = [0.4, 0, 0.2, 1];

interface HeroCapabilityItem {
  label: string;
  page: PageId;
  subTabId?: string;
}

const HERO_CAPABILITIES: HeroCapabilityItem[] = [
  {
    label: 'DIGITAL TRANSFORMATION',
    page: 'services',
    subTabId: 'oracle-erp-implementation',
  },
  {
    label: 'ERP',
    page: 'solutions',
    subTabId: 'operation-excellence',
  },
  {
    label: 'FSS',
    page: 'solutions',
    subTabId: 'financial-control',
  },
  {
    label: 'CX',
    page: 'solutions',
    subTabId: 'growth-market',
  },
  {
    label: 'SYS & DATA MANAGEMENT',
    page: 'solutions',
    subTabId: 'enterprise-insight',
  },
  {
    label: 'TECHNOLOGY',
    page: 'technology',
    subTabId: 'platforms',
  },
];

interface HeroSlideOverlayProps {
  isVi: boolean;
  slides: HeroSlideConfig[];
  heroCardLayerRef: React.RefObject<HTMLDivElement | null>;
  onNavigate: (page: PageId, subTabId?: string) => void;
}

/**
 * Isolated Hero Slide Showcase & Option 2 Bottom-Right Controls.
 * Uses a ref-driven scaleX progress bar (0 React re-renders per frame) and keeps
 * activeSlideIdx scoped here so switching slides NEVER re-renders HomePage or
 * resets parallax/canvas layers.
 */
const HeroSlideOverlay = memo<HeroSlideOverlayProps>(
  ({ isVi, slides, heroCardLayerRef, onNavigate }) => {
    const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);
    const [isPaused, setIsPaused] = useState<boolean>(false);
    const slideElapsedRef = useRef<number>(0);
    const progressFillRef = useRef<HTMLSpanElement | null>(null);
    const touchStartRef = useRef<{ x: number; y: number } | null>(null);

    const selectSlide = useCallback(
      (index: number) => {
        const wrapped = (index + slides.length) % slides.length;
        slideElapsedRef.current = 0;
        if (progressFillRef.current) {
          progressFillRef.current.style.transform = 'scaleX(0)';
        }
        setActiveSlideIdx(wrapped);
      },
      [slides.length]
    );

    useEffect(() => {
      if (isPaused) return;
      let rafId = 0;
      let lastTs = performance.now();

      const tick = (now: number) => {
        const dt = Math.min(now - lastTs, 120);
        lastTs = now;
        slideElapsedRef.current += dt;

        if (slideElapsedRef.current >= HERO_SLIDE_DURATION_MS) {
          slideElapsedRef.current = 0;
          if (progressFillRef.current) {
            progressFillRef.current.style.transform = 'scaleX(0)';
          }
          setActiveSlideIdx((prev) => (prev + 1) % slides.length);
        } else if (progressFillRef.current) {
          const ratio = Math.min(
            1,
            slideElapsedRef.current / HERO_SLIDE_DURATION_MS
          );
          progressFillRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }
        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);
      return () => window.cancelAnimationFrame(rafId);
    }, [isPaused, slides.length]);

    const currentSlide = slides[activeSlideIdx] || slides[0];

    return (
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10">
          <div ref={heroCardLayerRef} className="will-change-transform w-full max-w-[560px]">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={(e) => {
                const touch = e.touches[0];
                if (touch) {
                  touchStartRef.current = { x: touch.clientX, y: touch.clientY };
                }
              }}
              onTouchEnd={(e) => {
                const start = touchStartRef.current;
                touchStartRef.current = null;
                const touch = e.changedTouches[0];
                if (!start || !touch || slides.length <= 1) return;
                const dx = touch.clientX - start.x;
                const dy = touch.clientY - start.y;
                if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
                  selectSlide(activeSlideIdx + (dx < 0 ? 1 : -1));
                }
              }}
              className="relative w-full min-h-0 sm:h-[416px] lg:h-[436px] bg-[#0e1d2a]/78 backdrop-blur-md p-5 sm:p-10 md:p-12 flex flex-col overflow-hidden"
            >
              {/* Subtle 1px Top Specular Reflection Edge */}
              <div
                className="pointer-events-none absolute top-0 left-0 right-0 h-[1px]"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(0, 255, 255, 0.65) 0%, rgba(112, 205, 221, 0.25) 55%, rgba(255, 255, 255, 0) 100%)',
                }}
              />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${currentSlide.id}-${isVi ? 'vi' : 'en'}`}
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition: { duration: 0.45, ease: HERO_EASE_OUT },
                  }}
                  exit={{
                    opacity: 0,
                    y: -4,
                    transition: { duration: 0.38, ease: HERO_EASE_EXIT },
                  }}
                  className="flex flex-col flex-1"
                >
                  {/* Slot 1: Fixed Top-Anchored Kicker */}
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.56,
                      delay: 0.02,
                      ease: HERO_EASE_OUT,
                    }}
                    className="oracle-eyebrow text-[#00FFFF] h-[18px] leading-[18px] truncate mb-3 shrink-0"
                  >
                    {currentSlide.kicker}
                  </motion.div>

                  {/* Slot 2: Fixed 3-Line Heading Zone (Locked Y & Height across all slides) */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.68,
                      delay: 0.08,
                      ease: HERO_EASE_OUT,
                    }}
                    className="min-h-[84px] sm:h-[144px] lg:h-[162px] mb-4 sm:mb-5 shrink-0"
                  >
                    <h1 className="oracle-h1 text-white text-balance line-clamp-3">
                      {currentSlide.heading}
                    </h1>
                  </motion.div>

                  {/* Slot 3: Fixed 2-Line Uppercase Capability / Highlights Strip */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.64,
                      delay: 0.16,
                      ease: HERO_EASE_OUT,
                    }}
                    className="hidden sm:flex min-h-[50px] sm:h-[52px] flex-wrap content-start items-center gap-y-1.5 text-[13px] sm:text-[13.5px] font-medium uppercase tracking-[0.04em] text-white/80 leading-[1.7] shrink-0 overflow-hidden"
                  >
                    {currentSlide.useInteractiveCapabilities
                      ? HERO_CAPABILITIES.map((cap, idx) => (
                          <React.Fragment key={cap.label}>
                            <button
                              type="button"
                              onClick={() => onNavigate(cap.page, cap.subTabId)}
                              className="hover:text-[#00FFFF] underline-offset-4 hover:underline transition-colors duration-150 cursor-pointer text-left"
                            >
                              {cap.label}
                            </button>
                            {idx < HERO_CAPABILITIES.length - 1 && (
                              <span className="mx-2 text-[#70CDDD]/50 select-none">
                                ·
                              </span>
                            )}
                          </React.Fragment>
                        ))
                      : currentSlide.highlights?.map((item, idx) => (
                          <React.Fragment key={item}>
                            <span>{item}</span>
                            {idx < (currentSlide.highlights?.length || 0) - 1 && (
                              <span className="mx-2 text-[#70CDDD]/50 select-none">
                                ·
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                  </motion.div>

                  {/* Slot 4: Fixed Bottom-Anchored CTA Buttons Row */}
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.62,
                      delay: 0.22,
                      ease: HERO_EASE_OUT,
                    }}
                    className="mt-auto pt-4 sm:pt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 shrink-0"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(
                          currentSlide.primaryAction.page,
                          currentSlide.primaryAction.subTabId
                        )
                      }
                      className="group flexport-btn w-full sm:w-auto inline-flex items-center justify-center gap-3 text-white bg-[#C74634] hover:bg-[#A93828] transition-colors cursor-pointer"
                    >
                      <span>{currentSlide.primaryAction.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(
                          currentSlide.secondaryAction.page,
                          currentSlide.secondaryAction.subTabId
                        )
                      }
                      className="flexport-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 text-white bg-white/10 hover:bg-white/20 border border-[#70CDDD]/35 transition-colors cursor-pointer"
                    >
                      <span>{currentSlide.secondaryAction.label}</span>
                    </button>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Pure Minimalist Editorial Progress Lines (Zero Clutter) */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative flex flex-col items-start lg:items-end self-start lg:self-end lg:pb-1 select-none"
          >
            {/* 4 Pure Hairline Progress Segments */}
            <div
              className="flex items-center gap-2.5"
              role="tablist"
              aria-label="Hero slides"
            >
              {slides.map((slide, idx) => {
                const isCurrent = idx === activeSlideIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={slide.shortLabel}
                    onClick={() => selectSlide(idx)}
                    className="py-2.5 cursor-pointer focus:outline-hidden group"
                  >
                    <span
                      className={`relative block h-[2px] overflow-hidden transition-all duration-500 ease-out ${
                        isCurrent
                          ? 'w-12 bg-white/25'
                          : 'w-6 bg-white/30 group-hover:w-8 group-hover:bg-white/70'
                      }`}
                    >
                      {isCurrent && (
                        <span
                          ref={progressFillRef}
                          className="absolute inset-0 bg-[#00FFFF] origin-left will-change-transform scale-x-0 shadow-[0_0_8px_rgba(0,255,255,0.65)]"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

interface EnterpriseChallengesSectionProps {
  t: CorporateDictionary;
  onNavigate: (page: PageId, subTabId?: string) => void;
}

const EnterpriseChallengesSection = memo<EnterpriseChallengesSectionProps>(
  ({ t, onNavigate }) => {
    const [activeChallengeId, setActiveChallengeId] = useState<string>(
      t.home.challenges[0].id
    );
    const [isChallengeHovered, setIsChallengeHovered] =
      useState<boolean>(false);

    useEffect(() => {
      if (isChallengeHovered) return;
      const timer = window.setInterval(() => {
        if (window.innerWidth < 1024) return;
        setActiveChallengeId((prevId) => {
          const list = t.home.challenges;
          const idx = list.findIndex((c) => c.id === prevId);
          const nextIdx = idx >= 0 ? (idx + 1) % list.length : 0;
          return list[nextIdx].id;
        });
      }, 5200);
      return () => window.clearInterval(timer);
    }, [isChallengeHovered, t.home.challenges]);

    const currentChallenge =
      t.home.challenges.find((ch) => ch.id === activeChallengeId) ||
      t.home.challenges[0];

    return (
      <section
        id="ssg-challenges-selector"
        className="py-12 sm:py-16 md:py-24 bg-white"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-4xl mb-6 sm:mb-10">
            <h2 className="oracle-h2 text-[#0e1d2a]">
              {t.home.interactivePromptTitle}
            </h2>
          </div>

          {/* Mobile & Tablet Inline Accordion (< lg): answer expands directly beneath tapped question */}
          <div className="lg:hidden border border-[#DCE4EE] bg-white divide-y divide-[#E6ECF2]">
            {t.home.challenges.map((ch) => {
              const isSelected = ch.id === currentChallenge.id;
              return (
                <div key={ch.id}>
                  <button
                    type="button"
                    aria-expanded={isSelected}
                    onClick={() => setActiveChallengeId(ch.id)}
                    className={`w-full px-4 py-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-3 border-l-[3px] ${
                      isSelected
                        ? 'bg-[#0e1d2a] text-white border-l-[#00FFFF]'
                        : 'bg-white text-[#0e1d2a] border-l-transparent active:bg-[#F3F8FA]'
                    }`}
                  >
                    <span
                      className={`text-[14.5px] leading-snug ${
                        isSelected
                          ? 'font-medium text-white'
                          : 'font-normal text-[#0e1d2a]'
                      }`}
                    >
                      {ch.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'text-[#00FFFF] rotate-180'
                          : 'text-[#8C9AB0]'
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        key={`mobile-ch-${ch.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: EASE_SMOOTH }}
                        className="overflow-hidden bg-[#F3F8FA]"
                      >
                        <div className="p-5 space-y-4 border-t border-[#DCE4EE]">
                          <div className="oracle-eyebrow text-[#007B94]">
                            {ch.recommendedCategory}
                          </div>
                          <ul className="space-y-2.5 text-[14.5px] leading-[1.6] text-[#14233a]">
                            {ch.advisorySummary.split(' · ').map((pt, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="text-[#007B94] font-bold">•</span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="pt-4 border-t border-[#DCE4EE]">
                            <button
                              type="button"
                              onClick={() => onNavigate('about', ch.question)}
                              className="group flexport-btn w-full inline-flex items-center justify-center gap-2.5 text-white bg-[#0e1d2a] hover:bg-[#14233a] transition-colors cursor-pointer"
                            >
                              <span>{t.home.interactivePromptCta}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#00FFFF] transition-transform duration-200 group-hover:translate-x-1" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop 2-Column Split with Fluid Gliding Pill (lg+) */}
          <div
            className="hidden lg:grid lg:grid-cols-12 gap-8 items-stretch"
            onMouseEnter={() => setIsChallengeHovered(true)}
            onMouseLeave={() => setIsChallengeHovered(false)}
          >
            {/* Left List with Fluid Gliding Active Highlight */}
            <div className="lg:col-span-6 border border-[#DCE4EE] bg-white divide-y divide-[#E6ECF2] flex flex-col">
              {t.home.challenges.map((ch) => {
                const isSelected = ch.id === currentChallenge.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveChallengeId(ch.id)}
                    className={`relative flex-1 w-full px-5 py-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-4 overflow-hidden ${
                      isSelected
                        ? 'text-white'
                        : 'bg-white text-[#0e1d2a] hover:bg-[#F3F8FA]'
                    }`}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="activeChallengeFluidPill"
                        transition={{
                          type: 'spring',
                          stiffness: 260,
                          damping: 30,
                        }}
                        className="absolute inset-0 bg-[#0e1d2a] border-l-[3px] border-l-[#00FFFF]"
                      />
                    )}

                    <span
                      className={`relative z-10 oracle-body transition-colors duration-150 ${
                        isSelected
                          ? 'font-medium text-white'
                          : 'font-normal text-[#0e1d2a]'
                      }`}
                    >
                      {ch.question}
                    </span>
                    <ArrowRight
                      className={`relative z-10 w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'text-[#00FFFF] translate-x-0.5'
                          : 'text-[#8C9AB0]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Card: Matched Cool Slate Surface + Staggered Reveal + Subtle Auto-Play Progress Line */}
            <div className="lg:col-span-6 bg-[#F3F8FA] border border-[#DCE4EE] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
              {/* Subtle Top Progress Bar during Auto-Cycle */}
              {!isChallengeHovered && (
                <motion.div
                  key={`progress-${currentChallenge.id}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 5.2, ease: 'linear' }}
                  style={{ transformOrigin: '0% 50%' }}
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[#007B94]/80"
                />
              )}

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentChallenge.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.34, ease: EASE_SMOOTH },
                  }}
                  exit={{
                    opacity: 0,
                    y: -4,
                    transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
                  }}
                  className="flex flex-col h-full justify-between"
                >
                  <div className="space-y-5">
                    <div className="oracle-eyebrow text-[#007B94]">
                      {currentChallenge.recommendedCategory}
                    </div>
                    <h3 className="oracle-h3 text-[#0e1d2a]">
                      {currentChallenge.question}
                    </h3>
                    <div className="w-8 h-[2px] bg-[#70CDDD]" />
                    <ul className="space-y-3 oracle-body text-[#14233a] pt-1">
                      {currentChallenge.advisorySummary
                        .split(' · ')
                        .map((pt, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.34,
                              delay: 0.05 * i,
                              ease: EASE_SMOOTH,
                            }}
                            className="flex items-start gap-2.5"
                          >
                            <span className="text-[#007B94] font-bold">•</span>
                            <span>{pt}</span>
                          </motion.li>
                        ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-8 border-t border-[#DCE4EE] flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('about', currentChallenge.question)}
                      className="group flexport-btn inline-flex items-center gap-2.5 text-white bg-[#0e1d2a] hover:bg-[#14233a] transition-colors cursor-pointer"
                    >
                      <span>{t.home.interactivePromptCta}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#00FFFF] transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    );
  }
);

export const HomePage: React.FC<HomePageProps> = ({
  t,
  customHeroSlides,
  onNavigate,
}) => {
  const isVi = t.nav.home === 'Trang chủ';

  const heroSlides = useMemo(
    () =>
      customHeroSlides && customHeroSlides.length > 0
        ? customHeroSlides
        : getHeroSlides(
            isVi,
            t.home.heroKicker,
            t.home.heroHeading,
            t.home.primaryAction,
            t.home.secondaryAction
          ),
    [
      customHeroSlides,
      isVi,
      t.home.heroKicker,
      t.home.heroHeading,
      t.home.primaryAction,
      t.home.secondaryAction,
    ]
  );

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroBgLayerRef = useRef<HTMLDivElement | null>(null);
  const heroCardLayerRef = useRef<HTMLDivElement | null>(null);
  const heroGlowRef = useRef<HTMLDivElement | null>(null);
  const heroCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const go = useCallback(
    (page: PageId, subTabId?: string) => {
      onNavigate(page, subTabId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [onNavigate]
  );

  // JS Canvas Data Stream Light Pulses + Multi-Layer Depth Parallax (Mouse & Scroll)
  useEffect(() => {
    const section = heroSectionRef.current;
    const canvas = heroCanvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    // Parallax interpolation state
    const parallax = {
      targetX: 0,
      targetY: 0,
      currentX: 0,
      currentY: 0,
      scrollY: 0,
      rightProximity: 0,
    };

    const supportsHover = window.matchMedia('(hover: hover)').matches;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = width < 640 ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5; // -0.5 to 0.5
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5; // -0.5 to 0.5
      parallax.targetX = nx;
      parallax.targetY = ny;
      // Boost core convergence glow slightly when cursor moves toward right side
      parallax.rightProximity = Math.max(0, Math.min(1, nx + 0.5));
    };

    const handleMouseLeave = () => {
      parallax.targetX = 0;
      parallax.targetY = 0;
      parallax.rightProximity = 0.35;
    };

    const handleScroll = () => {
      parallax.scrollY = Math.min(window.scrollY, 700);
    };

    if (supportsHover) {
      section.addEventListener('mousemove', handleMouseMove);
      section.addEventListener('mouseleave', handleMouseLeave);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Initialize light packets traveling along the 7 data streams
    const packets: LightPacket[] = [];
    HERO_DATA_STREAMS.forEach((_, curveIdx) => {
      const count = 2;
      for (let i = 0; i < count; i++) {
        packets.push({
          curveIndex: curveIdx,
          progress: (i / count + curveIdx * 0.13) % 1,
          speed: 0.0018 + ((curveIdx * 17 + i * 31) % 10) * 0.00014,
          length: 0.14 + (i % 2) * 0.05,
          alpha: 0.42 + (i % 2) * 0.22,
          width: i === 0 ? 2.2 : 1.5,
        });
      }
    });

    const render = (timeMs: number) => {
      const tSec = timeMs * 0.001;

      // Smooth lerp for multi-layer depth parallax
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

      if (heroGlowRef.current) {
        // 5-second breathing cycle + subtle cursor responsiveness
        const breath = Math.sin(tSec * ((Math.PI * 2) / 5)) * 0.5 + 0.5;
        const scale = 0.94 + breath * 0.14 + parallax.rightProximity * 0.06;
        const opacity = 0.34 + breath * 0.22 + parallax.rightProximity * 0.12;
        heroGlowRef.current.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(
          3
        )})`;
        heroGlowRef.current.style.opacity = opacity.toFixed(3);
      }

      // Render data stream light packets on Canvas
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      const steps = width < 640 ? 10 : 18;
      for (let pIdx = 0; pIdx < packets.length; pIdx++) {
        const pkt = packets[pIdx];
        pkt.progress += pkt.speed;
        if (pkt.progress > 1 + pkt.length) {
          pkt.progress = 0;
        }

        const curve = HERO_DATA_STREAMS[pkt.curveIndex];
        const headT = Math.min(1, pkt.progress);
        const tailT = Math.max(0, pkt.progress - pkt.length);
        if (headT <= tailT) continue;

        // Envelope fade near stream start (0) and convergence hub (1)
        const midT = (headT + tailT) * 0.5;
        const edgeFade = Math.sin(midT * Math.PI);

        for (let s = 0; s < steps; s++) {
          const t0 = tailT + ((headT - tailT) * s) / steps;
          const t1 = tailT + ((headT - tailT) * (s + 1)) / steps;
          const pt0 = evalCubicBezier(curve, t0);
          const pt1 = evalCubicBezier(curve, t1);

          const segRatio = (s + 1) / steps; // 0 at tail -> 1 at head
          const segAlpha = pkt.alpha * edgeFade * Math.pow(segRatio, 1.7);
          if (segAlpha <= 0.01) continue;

          ctx.beginPath();
          ctx.moveTo(pt0.x * width, pt0.y * height);
          ctx.lineTo(pt1.x * width, pt1.y * height);
          ctx.strokeStyle =
            segRatio > 0.82
              ? `rgba(220, 248, 255, ${segAlpha.toFixed(3)})`
              : `rgba(112, 205, 221, ${segAlpha.toFixed(3)})`;
          ctx.lineWidth = pkt.width * (0.5 + 0.6 * segRatio);
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Glowing leading node at the head of each light pulse
        if (headT > 0.04 && headT < 0.96) {
          const headPt = evalCubicBezier(curve, headT);
          const hx = headPt.x * width;
          const hy = headPt.y * height;
          const nodeAlpha = pkt.alpha * edgeFade * 0.85;

          const grad = ctx.createRadialGradient(hx, hy, 0, hx, hy, 9);
          grad.addColorStop(0, `rgba(255, 255, 255, ${nodeAlpha.toFixed(3)})`);
          grad.addColorStop(
            0.45,
            `rgba(112, 205, 221, ${(nodeAlpha * 0.55).toFixed(3)})`
          );
          grad.addColorStop(1, 'rgba(112, 205, 221, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(hx, hy, 9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      section.removeEventListener('mousemove', handleMouseMove);
      section.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="bg-white">
      {/* Component 1: SSG Full-Bleed Hero Section with 4-Layer Interactive Motion */}
      <section
        ref={heroSectionRef}
        className="relative overflow-hidden bg-[#0e1d2a] text-white pt-24 pb-12 sm:pt-32 sm:pb-20 md:pt-36 md:pb-28 lg:min-h-[650px] flex items-center border-b border-[#14233a]"
      >
        {/* Layer 1 & 2: Parallax Background Image + Synchronized Data Stream Canvas + Core Convergence Glow */}
        <div
          ref={heroBgLayerRef}
          className="pointer-events-none absolute inset-0 will-change-transform scale-[1.035]"
        >
          <img
            src="/assets/aistudio/banner3_826fb0c7.jpg"
            alt="SSG Enterprise IT & Management Consulting"
            className="w-full h-full object-cover object-center select-none"
          />

          {/* Layer 3: Core Convergence Breathing Optical Glow at (70%, 46%) */}
          <div
            ref={heroGlowRef}
            className="absolute pointer-events-none rounded-full -translate-x-1/2 -translate-y-1/2"
            style={{
              left: '70%',
              top: '46%',
              width: '440px',
              height: '290px',
              background:
                'radial-gradient(ellipse at center, rgba(0, 255, 255, 0.42) 0%, rgba(112, 205, 221, 0.28) 40%, rgba(20, 35, 58, 0.08) 70%, transparent 100%)',
              mixBlendMode: 'screen',
              filter: 'blur(8px)',
            }}
          />

          {/* Layer 1: JS Canvas Data Stream Light Pulses */}
          <canvas
            ref={heroCanvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
          />
        </div>

        {/* Contrast protection gradient on left side */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e1d2a]/70 via-[#0e1d2a]/28 to-transparent pointer-events-none" />

        {/* Layer 4: Isolated Hero Frosted Glass Content Box + Option 2 Bottom-Right Controls */}
        <HeroSlideOverlay
          isVi={isVi}
          slides={heroSlides}
          heroCardLayerRef={heroCardLayerRef}
          onNavigate={go}
        />
      </section>


      {/* Component 2: Editorial Vertical Stack + JS Count-Up & Top Accent Line */}
      <section className="bg-[#F7F9FB] py-12 md:py-20 border-b border-[#E3E8EE]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 sm:gap-10 lg:gap-12">
            {t.home.companyHighlights.map((item, idx) => (
              <div key={idx} className="group flex flex-col items-start">
                {/* Top Accent Line with Interactive Fill (Unified Cyan/Cobalt Palette) */}
                <div className="w-full h-[2px] bg-[#DCE4EE] relative overflow-hidden mb-4 sm:mb-6">
                  <span
                    className={`absolute left-0 top-0 bottom-0 w-10 group-hover:w-full transition-all duration-500 ease-out ${
                      idx === 0 ? 'bg-[#0e1d2a]' : 'bg-[#007B94]'
                    }`}
                  />
                </div>

                {/* Large Light-Weight Animated Metric Figure */}
                <div className="mb-2.5 sm:mb-3.5">
                  <AnimatedMetricFigure rawFigure={item.figure} />
                </div>

                {/* Clear Vertical Metric Title */}
                <div className="text-[15px] sm:text-[17px] font-medium tracking-[-0.015em] text-[#111315] mb-1">
                  {item.unit}
                </div>

                {/* Balanced Single-Line Caption */}
                <p className="text-[12.5px] sm:text-[13.5px] leading-[1.5] text-[#5C646E]">
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Component 3: Interactive 4-Tier Enterprise Architecture Explorer */}
      <section
        id="oracle-solutions-showcase"
        className="py-12 sm:py-16 md:py-24 bg-white border-b border-[#E3E8EE]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-6 sm:mb-10">
            <h2 className="oracle-h2 text-[#111315]">
              {t.home.solutionsIntroTitle}
            </h2>
          </div>

          {/* 4-Tier Interactive Architecture Explorer */}
          <OracleSolutionsExplorer
            isVi={t.nav.home === 'Trang chủ'}
            onNavigate={go}
          />
        </div>
      </section>

      {/* Strategic Technology Partners Showcase (Oracle + Global Ecosystem) */}
      <TechnologyPartnersSection isVi={t.nav.home === 'Trang chủ'} />

      {/* Component 4: 4 Core Service Domains (Unified Left-Aligned Header & 4 Open Columns Layout) */}
      <section
        id="ssg-services-grid"
        className="py-12 sm:py-16 md:py-24 bg-white border-b border-[#E3E8EE]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Unified Left-Aligned Editorial Header */}
          <div className="mb-8 sm:mb-14 max-w-3xl">
            <h2 className="oracle-h2 text-[#111315]">
              {t.nav.home === 'Trang chủ'
                ? 'Tư vấn, Triển khai & Hỗ trợ Vận hành.'
                : 'Consulting, Implementation & Operations Support.'}
            </h2>
          </div>

          {/* 4 Open, Borderless Executive Service Pillars (Horizontal Swipe on Mobile) */}
          <MobileSwipeDeck
            breakpoint="sm"
            desktopGridClassName="sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-8 lg:gap-x-12 sm:gap-y-12"
            slideWidthClassName="w-[82%]"
            mobileCardClassName="bg-[#F7F9FB] border border-[#E3E8EE] p-5 sm:bg-transparent sm:border-0 sm:p-0"
            ariaLabel={isVi ? 'Dịch vụ cốt lõi SSG' : 'SSG Core Services'}
          >
            {[
              {
                id: 'oracle-erp-implementation',
                icon: <Layers className="w-5 h-5 text-[#0B253A]" strokeWidth={2} />,
                title: isVi
                  ? 'Triển khai & Nâng cấp Oracle ERP'
                  : 'Oracle ERP & Modernization',
                body: isVi
                  ? 'Tư vấn chuyển đổi số, triển khai trọn gói Oracle EBS, Fusion Cloud ERP, Hyperion EPM và hiện đại hóa, nâng cấp hệ thống lõi an toàn không gián đoạn.'
                  : 'End-to-end consulting, Oracle EBS & Fusion Cloud ERP implementation, Hyperion EPM, and low-risk ERP modernization and data migration.',
              },
              {
                id: 'custom-development',
                icon: <Code2 className="w-5 h-5 text-[#0B253A]" strokeWidth={2} />,
                title: isVi
                  ? 'Phát triển Ứng dụng & Mở rộng ERP'
                  : 'ERP Extensions & App Dev',
                body: isVi
                  ? 'Thiết kế và xây dựng các ứng dụng đặc thù, giải pháp mở rộng quanh Core ERP trên nền tảng Low-Code (Oracle APEX, Mendix, Power Platform) và Full-Stack.'
                  : 'Design and engineering of tailored enterprise applications and specialized software extensions around Core ERP using Low-Code and modern full-stack architectures.',
              },
              {
                id: 'system-integration',
                icon: <Network className="w-5 h-5 text-[#0B253A]" strokeWidth={2} />,
                title: isVi
                  ? 'Tích hợp Hệ thống & Dữ liệu'
                  : 'System & Data Integration',
                body: isVi
                  ? 'Xây dựng trục tích hợp ESB, Master Data Hub và Payment Hub kết nối thời gian thực Core ERP với Ngân hàng, Hóa đơn điện tử, POS và tự động hóa AI.'
                  : 'Centralized ESB, Master Data Hub, and Payment Hub connecting Core ERP in real time with host-to-host banking, e-invoicing, POS networks, and AI automation.',
              },
              {
                id: 'maintenance-training',
                icon: <Users className="w-5 h-5 text-[#0B253A]" strokeWidth={2} />,
                title: isVi
                  ? 'Vận hành, Bảo trì & Thuê ngoài CNTT'
                  : 'Operations, AMS & Outsourcing',
                body: isVi
                  ? 'Hỗ trợ vận hành AMS 24/7 theo cam kết SLA, tối ưu hiệu năng Oracle Database, đào tạo chuyển giao và cung cấp đội ngũ chuyên gia CNTT / Offshore (ODC).'
                  : '24/7 SLA Application Management (AMS), Oracle Database performance tuning, user training, and dedicated IT specialists or Offshore Development Centers (ODC).',
              },
            ].map((item) => (
              <div
                key={item.id}
                onClick={() => go('services', item.id)}
                className="group cursor-pointer flex flex-col items-start h-full"
              >
                <div className="w-10 h-10 rounded-[2px] bg-[#DCEBF7] group-hover:bg-[#C6E0F5] flex items-center justify-center mb-4 sm:mb-7 transition-colors duration-200">
                  {item.icon}
                </div>

                <h3 className="oracle-h3 text-[#111315] group-hover:text-[#00688C] transition-colors mb-2.5 sm:mb-3.5">
                  {item.title}
                </h3>

                <p className="oracle-body text-[#5C646E]">{item.body}</p>
              </div>
            ))}
          </MobileSwipeDeck>
        </div>
      </section>

      {/* Component 5: Selected Enterprise Clients Strip (SSG Ice-Cyan Pixel Dithering Matrix) */}
      <section
        className="relative overflow-hidden py-12 sm:py-16 md:py-24 border-b border-[#C2DFE8]"
        style={{
          background:
            'linear-gradient(180deg, #F0F8FA 0%, #D5EEF5 38%, #B7E2EE 68%, #E6F4F8 100%)',
        }}
      >
        {/* Radial atmospheric glow behind the pixel matrix */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 72% 62% at 50% 54%, rgba(112, 205, 221, 0.34) 0%, rgba(112, 205, 221, 0.14) 64%, rgba(240, 248, 250, 0) 100%)',
          }}
        />

        {/* Interactive JS Canvas Pixel Dithering Matrix */}
        <CobaltPixelDitheringCanvas />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 mb-6 sm:mb-10">
          <h2 className="oracle-h2 text-[#0e1d2a]">
            {t.home.clientsTitle}
          </h2>
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto">
          <DualRowClientMarquee
            isVi={t.nav.home === 'Trang chủ'}
            scale={0.84}
            onClick={() => go('solutions', 'clients')}
          />
        </div>
      </section>

      {/* Component 6: Isolated Interactive Business Advisory Prompt */}
      <EnterpriseChallengesSection t={t} onNavigate={go} />
    </div>
  );
};

