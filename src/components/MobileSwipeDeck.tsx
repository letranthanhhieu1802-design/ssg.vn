import React, { useCallback, useEffect, useRef, useState } from 'react';

interface MobileSwipeDeckProps {
  /** Breakpoint where the deck switches back to the desktop grid layout */
  breakpoint?: 'sm' | 'md';
  /** Desktop grid classes applied from the breakpoint upward */
  desktopGridClassName: string;
  /** Width class for each slide on mobile (default: "w-[85%]") */
  slideWidthClassName?: string;
  /** Optional mobile card chrome applied ONLY below breakpoint */
  mobileCardClassName?: string;
  /** Horizontal bleed matching parent padding so cards align with headings while peeking cleanly at the right edge */
  bleed?: 'px-5' | 'none';
  /** Reset horizontal scroll to first slide whenever this key changes */
  resetKey?: string | number;
  /** Accessible label for the carousel region */
  ariaLabel?: string;
  /** Optional surface tone for minimal indicator line */
  tone?: 'light' | 'warm';
  children: React.ReactNode;
}

export const MobileSwipeDeck: React.FC<MobileSwipeDeckProps> = ({
  breakpoint = 'sm',
  desktopGridClassName,
  slideWidthClassName = 'w-[85%]',
  mobileCardClassName = '',
  bleed = 'px-5',
  resetKey,
  ariaLabel,
  tone = 'light',
  children,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const items = React.Children.toArray(children).filter(Boolean);
  const total = items.length;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (el) {
      el.scrollTo({ left: 0, behavior: 'auto' });
    }
    setActiveIndex(0);
  }, [resetKey]);

  const updateActiveIndex = useCallback(() => {
    const el = trackRef.current;
    if (!el || total <= 1) return;

    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
      setActiveIndex(total - 1);
      return;
    }

    const slideNodes = Array.from(el.children) as HTMLElement[];
    if (slideNodes.length === 0) return;

    const firstOffset = slideNodes[0].offsetLeft;
    let closestIdx = 0;
    let closestDist = Infinity;

    for (let i = 0; i < slideNodes.length; i++) {
      const targetLeft = slideNodes[i].offsetLeft - firstOffset;
      const dist = Math.abs(el.scrollLeft - targetLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = i;
      }
    }

    setActiveIndex(closestIdx);
  }, [total]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const el = trackRef.current;
      if (!el || total <= 1) return;
      const clamped = Math.max(0, Math.min(total - 1, index));
      const slideNodes = Array.from(el.children) as HTMLElement[];
      const targetNode = slideNodes[clamped];
      if (!targetNode) return;

      const firstOffset = slideNodes[0]?.offsetLeft ?? 0;
      el.scrollTo({
        left: Math.max(0, targetNode.offsetLeft - firstOffset),
        behavior: 'smooth',
      });
      setActiveIndex(clamped);
    },
    [total]
  );

  const hideMobileControlsClass = breakpoint === 'md' ? 'md:hidden' : 'sm:hidden';
  const resetDesktopTrackClass =
    breakpoint === 'md'
      ? 'md:mx-0 md:px-0 md:scroll-px-0 md:overflow-visible md:snap-none'
      : 'sm:mx-0 sm:px-0 sm:scroll-px-0 sm:overflow-visible sm:snap-none';
  const resetDesktopSlideClass =
    breakpoint === 'md'
      ? 'md:w-auto md:shrink md:snap-align-none'
      : 'sm:w-auto sm:shrink sm:snap-align-none';

  const bleedClasses =
    bleed === 'px-5'
      ? breakpoint === 'md'
        ? '-mx-5 px-5 scroll-px-5 sm:-mx-8 sm:px-8 sm:scroll-px-8'
        : '-mx-5 px-5 scroll-px-5'
      : 'px-0 scroll-px-0';

  const inactiveBarClass = tone === 'warm' ? 'bg-[#D6D1C8]' : 'bg-[#D8E0E8]';

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={updateActiveIndex}
        role="region"
        aria-label={ariaLabel}
        className={`flex items-stretch gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1 ${bleedClasses} ${resetDesktopTrackClass} ${desktopGridClassName}`}
      >
        {items.map((child, idx) => (
          <div
            key={idx}
            className={`shrink-0 snap-start flex flex-col ${slideWidthClassName} ${resetDesktopSlideClass} ${mobileCardClassName}`}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Whisper-quiet hairline position indicator only (zero numbers, zero arrow buttons) */}
      {total > 1 && (
        <div
          className={`${hideMobileControlsClass} mt-3.5 flex items-center gap-1.5`}
          aria-hidden="true"
        >
          {items.map((_, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                tabIndex={-1}
                onClick={() => scrollToSlide(idx)}
                className="py-1.5 cursor-pointer focus:outline-hidden"
              >
                <span
                  className={`block h-[2px] transition-all duration-300 ease-out ${
                    isActive
                      ? 'w-6 bg-[#007B94]'
                      : `w-3 ${inactiveBarClass}`
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
