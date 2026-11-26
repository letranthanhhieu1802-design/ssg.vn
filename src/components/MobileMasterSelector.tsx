import React, { useState } from 'react';
import { Check, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export interface MobileSelectorItem {
  id: string;
  label: string;
  sublabel?: string;
  groupLabel?: string;
}

interface MobileMasterSelectorProps {
  eyebrow: string;
  items: MobileSelectorItem[];
  activeId: string;
  onSelect: (id: string) => void;
  prevAriaLabel: string;
  nextAriaLabel: string;
  className?: string;
}

const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MobileMasterSelector: React.FC<MobileMasterSelectorProps> = ({
  eyebrow,
  items,
  activeId,
  onSelect,
  prevAriaLabel,
  nextAriaLabel,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);

  if (items.length === 0) return null;

  const activeIdx = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const currentItem = items[activeIdx] || items[0];

  const stepItem = (delta: number) => {
    const nextIdx = (activeIdx + delta + items.length) % items.length;
    onSelect(items[nextIdx].id);
  };

  return (
    <div className={`lg:hidden ${className}`}>
      {/* Header Row: Eyebrow Label + Index Counter + Compact Prev/Next Buttons */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#007B94] leading-tight">
          {eyebrow}
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="text-[11.5px] font-mono tabular-nums text-[#78716C] mr-1">
            {String(activeIdx + 1).padStart(2, '0')} /{' '}
            {String(items.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => stepItem(-1)}
            aria-label={prevAriaLabel}
            className="w-9 h-9 border border-[#DCE4EE] bg-white active:bg-[#F2F7F9] text-[#0e1d2a] flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => stepItem(1)}
            aria-label={nextAriaLabel}
            className="w-9 h-9 border border-[#DCE4EE] bg-white active:bg-[#F2F7F9] text-[#0e1d2a] flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Full-Width Multi-Line Trigger Button (Zero Text Truncation) */}
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full min-h-[48px] px-3.5 py-3 text-left flex items-center justify-between gap-3 border transition-colors cursor-pointer ${
          isOpen
            ? 'bg-[#0e1d2a] border-[#0e1d2a] text-white'
            : 'bg-[#F7F9FB] border-[#DCE4EE] text-[#0e1d2a] active:bg-[#EDF4F7]'
        }`}
      >
        <div className="flex items-baseline gap-2.5 min-w-0">
          <span
            className={`text-[12px] font-mono tabular-nums font-semibold shrink-0 ${
              isOpen ? 'text-[#70CDDD]' : 'text-[#007B94]'
            }`}
          >
            {String(activeIdx + 1).padStart(2, '0')}
          </span>
          <span className="text-[14.5px] font-semibold leading-snug whitespace-normal break-words">
            {currentItem.label}
          </span>
        </div>

        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#70CDDD]' : 'text-[#007B94]'
          }`}
        />
      </button>

      {/* Expandable Full-Title List Drawer */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_SMOOTH }}
            className="overflow-hidden border-x border-b border-[#DCE4EE] bg-white"
          >
            <div className="divide-y divide-[#ECE9E2] max-h-[360px] overflow-y-auto">
              {items.map((item, idx) => {
                const isSelected = item.id === currentItem.id;
                const prevGroup = idx > 0 ? items[idx - 1].groupLabel : undefined;
                const showGroupHeader =
                  item.groupLabel && item.groupLabel !== prevGroup;

                return (
                  <React.Fragment key={item.id}>
                    {showGroupHeader && (
                      <div className="px-3.5 py-2 bg-[#FAF9F7] text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#78716C]">
                        {item.groupLabel}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        onSelect(item.id);
                        setIsOpen(false);
                      }}
                      className={`w-full px-3.5 py-3 text-left flex items-start justify-between gap-3 transition-colors cursor-pointer border-l-[2.5px] ${
                        isSelected
                          ? 'bg-[#F2F7F9] border-l-[#007B94] text-[#0e1d2a]'
                          : 'bg-white border-l-transparent text-[#3F3C38] active:bg-[#F7F9FB]'
                      }`}
                    >
                      <div className="flex items-baseline gap-2.5 min-w-0">
                        <span
                          className={`text-[11px] font-mono tabular-nums shrink-0 ${
                            isSelected
                              ? 'text-[#007B94] font-semibold'
                              : 'text-[#A8A29E]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`text-[14px] leading-snug whitespace-normal break-words ${
                              isSelected ? 'font-semibold text-[#0e1d2a]' : 'font-medium'
                            }`}
                          >
                            {item.label}
                          </div>
                          {item.sublabel && (
                            <div className="text-[12px] text-[#78716C] mt-0.5 leading-snug">
                              {item.sublabel}
                            </div>
                          )}
                        </div>
                      </div>

                      {isSelected && (
                        <Check className="w-4 h-4 text-[#007B94] shrink-0 mt-0.5" />
                      )}
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
