import React, { useState, useEffect } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PageId } from '../data/translations';

export interface SolutionGroupArchitecture {
  id: string;
  title: string;
  badge: string;
  tier: 1 | 2 | 3 | 4;
  subSolutions: string[];
}

// Exact 6 Solution Groups & 40 Sub-Solutions from SSG Profile diagram (image_4ce02276.png)
export const SSG_ARCHITECTURE_GROUPS: SolutionGroupArchitecture[] = [
  // Tier 1: Decision
  {
    id: 'enterprise-insight',
    title: 'Enterprise Insight and Command Center',
    badge: 'Decision',
    tier: 1,
    subSolutions: [
      'Enterprise KPI',
      'Scenario / What-if Analysis',
      'Risk & Compliance Monitoring',
      'Visionary Dashboard Command Center',
      'Intranet & AI Chatbot',
    ],
  },
  // Tier 2: Orchestration
  {
    id: 'workflow-intelligence',
    title: 'Workflow Intelligence & Automation',
    badge: 'Orchestration',
    tier: 2,
    subSolutions: [
      'Business Process Automation',
      'Embedded AI Agents',
      'Enterprise Service Bus & Data Hub',
      'Data Governance & Master Data Management',
      'Identity Access Management',
      'Process Orchestration',
    ],
  },
  // Tier 3 (3 parallel columns): Value Chain
  {
    id: 'operation-excellence',
    title: 'Operation Excellence',
    badge: 'Value Chain',
    tier: 3,
    subSolutions: [
      'Planning & Scheduling Optimization',
      'Asset & Maintenance Reliability',
      'Manufacturing Execution & Quality Control',
      'Procurement Suite',
      'Inventory & Warehouse Optimization',
      'Supplier Collaboration',
      'Logistics & Delivery Performance',
      'eDocument & Process Management',
    ],
  },
  {
    id: 'financial-control',
    title: 'Financial Control & Performance',
    badge: 'Value Chain',
    tier: 3,
    subSolutions: [
      'Accounting Management',
      'Planning and Budgeting',
      'Vendor Invoice & iExpense Management',
      'Financial Consolidation',
      'Loan & Treasury Management',
      'Profitability & Cost Management',
      'IFRS, GAAP, ESG Transformation',
      'Cash Flow Management',
    ],
  },
  {
    id: 'growth-market',
    title: 'Growth & Market Response',
    badge: 'Value Chain',
    tier: 3,
    subSolutions: [
      'Demand Forecast & Market Insight',
      'Customer Data Platform & Scoring',
      'Omni-channel Ordering',
      'Customer Service Portal',
      'Trade Promotion & Pricing Management',
      'ATP / CTP',
      'Retailer Applications',
      'Product Lifecycle',
    ],
  },
  // Tier 4: Stability & Scale
  {
    id: 'it-operation',
    title: 'IT Operation',
    badge: 'Stability & Scale',
    tier: 4,
    subSolutions: [
      'System Maintenance',
      'Technology Outsourcing',
      'Offshore Development',
      'DX Assessment & Consulting Services',
      'Fining and Tuning Systems',
    ],
  },
];

interface OracleSolutionsExplorerProps {
  isVi: boolean;
  onSelectSolution?: (solutionGroupId: string, subSolutionName?: string) => void;
  onGroupExpand?: (solutionGroupId: string) => void;
  onNavigate?: (page: PageId, subTabId?: string) => void;
  defaultOpenId?: string | null;
}

const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ExpandableTrayProps {
  isOpen: boolean;
  group: SolutionGroupArchitecture | null;
  onClose: () => void;
  onSelectSub: (groupId: string, subName: string) => void;
  lockMinHeight?: boolean;
}

/**
 * Smooth CSS-Grid (0fr <-> 1fr) expandable tray:
 * - Zero JS height:'auto' layout thrashing and zero margin-collapse jump.
 * - Preserves last rendered group during collapse so content fades out smoothly instead of vanishing abruptly.
 * - When switching tabs within Tier 3, keeps the outer tray open & fixed-height while smoothly crossfading inner items.
 */
const ExpandableTray: React.FC<ExpandableTrayProps> = ({
  isOpen,
  group,
  onClose,
  onSelectSub,
  lockMinHeight = false,
}) => {
  const [renderedGroup, setRenderedGroup] =
    useState<SolutionGroupArchitecture | null>(group);

  useEffect(() => {
    if (group) {
      setRenderedGroup(group);
    }
  }, [group]);

  return (
    <div
      aria-hidden={!isOpen}
      className={`grid transition-[grid-template-rows,opacity] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[grid-template-rows,opacity] ${
        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
      }`}
    >
      <div className="overflow-hidden min-h-0">
        {/* Top spacing as padding (never margin) inside overflow-hidden to eliminate first/last-frame snaps */}
        <div className="pt-2.5 lg:pt-3.5">
          {renderedGroup && (
            <div
              className={`bg-white rounded-[6px] px-4 py-5 sm:px-9 sm:py-8 relative shadow-[0_6px_20px_rgba(14,29,42,0.08)] transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? 'translate-y-0' : '-translate-y-1.5'
              } ${lockMinHeight ? 'lg:min-h-[156px]' : ''}`}
            >
              {/* Top-right Close (X) button */}
              <button
                type="button"
                onClick={onClose}
                tabIndex={isOpen ? 0 : -1}
                aria-label="Close panel"
                className="absolute top-3.5 right-3.5 lg:top-4 lg:right-4 p-1.5 text-[#64748B] hover:text-[#0e1d2a] transition-colors duration-200 cursor-pointer"
              >
                <X className="w-4 h-4 lg:w-5 lg:h-5" strokeWidth={1.6} />
              </button>

              {/* Smooth crossfade when switching among parallel Tier 3 groups */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={renderedGroup.id}
                  initial={{ opacity: 0, y: 5 }}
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
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1.5 sm:gap-y-4 pr-7 sm:pr-8"
                >
                  {renderedGroup.subSolutions.map((subName) => (
                    <button
                      key={subName}
                      type="button"
                      tabIndex={isOpen ? 0 : -1}
                      onClick={() => onSelectSub(renderedGroup.id, subName)}
                      className="group/item flex items-center gap-2.5 py-1.5 sm:py-0 text-left text-[14px] sm:text-[14.5px] text-[#007B94] hover:text-[#0e1d2a] transition-colors duration-200 cursor-pointer"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#007B94]/75 group-hover/item:bg-[#00FFFF] group-hover/item:scale-110 transition-all duration-200 shrink-0" />
                      <span className="group-hover/item:translate-x-0.5 transition-transform duration-200">
                        {subName}
                      </span>
                    </button>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const OracleSolutionsExplorer: React.FC<OracleSolutionsExplorerProps> = ({
  onSelectSolution,
  onGroupExpand,
  onNavigate,
  defaultOpenId = null,
}) => {
  const [openGroupId, setOpenGroupId] = useState<string | null>(defaultOpenId);

  useEffect(() => {
    if (defaultOpenId !== undefined) {
      setOpenGroupId(defaultOpenId);
    }
  }, [defaultOpenId]);

  const toggleGroup = (id: string) => {
    const nextId = openGroupId === id ? null : id;
    setOpenGroupId(nextId);
    if (nextId && onGroupExpand) {
      onGroupExpand(nextId);
    }
  };

  const handleSubSolutionClick = (groupId: string, subName: string) => {
    if (onSelectSolution) {
      onSelectSolution(groupId, subName);
    } else if (onNavigate) {
      onNavigate('solutions', groupId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const tier1Group = SSG_ARCHITECTURE_GROUPS.find((g) => g.tier === 1)!;
  const tier2Group = SSG_ARCHITECTURE_GROUPS.find((g) => g.tier === 2)!;
  const tier3Groups = SSG_ARCHITECTURE_GROUPS.filter((g) => g.tier === 3);
  const tier4Group = SSG_ARCHITECTURE_GROUPS.find((g) => g.tier === 4)!;

  const activeTier3Group =
    tier3Groups.find((g) => g.id === openGroupId) || null;
  const hasAnyOpen = openGroupId !== null;

  // Renders an Oracle-style trigger button:
  // Mobile (< lg): stacked uppercase tier eyebrow above title (eliminates awkward dash wrapping)
  // Desktop (lg+): original single-line "Title — Tier" architectural bar
  const renderTriggerButton = (group: SolutionGroupArchitecture) => {
    const isOpen = openGroupId === group.id;

    return (
      <button
        key={group.id}
        type="button"
        onClick={() => toggleGroup(group.id)}
        aria-expanded={isOpen}
        className={`w-full px-4 py-3.5 lg:px-5 lg:py-4 rounded-[6px] flex items-center justify-between gap-3 lg:gap-4 text-left transition-[background-color,color,box-shadow] duration-300 ease-out cursor-pointer ${
          isOpen
            ? 'bg-[#0e1d2a] text-white shadow-[0_6px_18px_rgba(14,29,42,0.22)]'
            : 'bg-white text-[#0e1d2a] hover:shadow-[0_4px_14px_rgba(14,29,42,0.08)]'
        }`}
      >
        {/* Mobile (< lg): Clean stacked eyebrow + title (zero dash) */}
        <div className="lg:hidden flex flex-col gap-0.5 min-w-0">
          <span
            className={`text-[10.5px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${
              isOpen ? 'text-[#00FFFF]' : 'text-[#007B94]'
            }`}
          >
            {group.badge}
          </span>
          <span
            className={`text-[14.5px] font-bold leading-snug tracking-[-0.01em] transition-colors duration-300 ${
              isOpen ? 'text-white' : 'text-[#0e1d2a]'
            }`}
          >
            {group.title}
          </span>
        </div>

        {/* Desktop (lg+): Preserved horizontal Title — Badge layout */}
        <div className="hidden lg:flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 min-w-0">
          <span
            className={`text-[15px] font-bold tracking-[-0.01em] transition-colors duration-300 ${
              isOpen ? 'text-white' : 'text-[#0e1d2a]'
            }`}
          >
            {group.title}
          </span>
          <span
            className={`text-[13.5px] font-medium transition-colors duration-300 ${
              isOpen ? 'text-white/70' : 'text-[#64748B]'
            }`}
          >
            —
          </span>
          <span
            className={`text-[14px] font-semibold transition-colors duration-300 ${
              isOpen ? 'text-[#00FFFF]' : 'text-[#007B94]'
            }`}
          >
            {group.badge}
          </span>
        </div>

        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen ? 'rotate-180 text-[#00FFFF]' : 'rotate-0 text-[#0e1d2a]'
          }`}
          strokeWidth={2}
        />
      </button>
    );
  };

  return (
    <div
      className={`rounded-[8px] p-3 sm:p-5 lg:p-7 transition-colors duration-500 ease-out border border-[#D4E4EC] ${
        hasAnyOpen ? 'bg-[#5B768B]' : 'bg-[#EDF5F8]'
      }`}
    >
      <div className="space-y-2.5 lg:space-y-3.5">
        {/* TIER 1: Enterprise Insight and Command Center - Decision */}
        <div>
          {renderTriggerButton(tier1Group)}
          <ExpandableTray
            isOpen={openGroupId === tier1Group.id}
            group={openGroupId === tier1Group.id ? tier1Group : null}
            onClose={() => setOpenGroupId(null)}
            onSelectSub={handleSubSolutionClick}
          />
        </div>

        {/* TIER 2: Workflow Intelligence & Automation - Orchestration */}
        <div>
          {renderTriggerButton(tier2Group)}
          <ExpandableTray
            isOpen={openGroupId === tier2Group.id}
            group={openGroupId === tier2Group.id ? tier2Group : null}
            onClose={() => setOpenGroupId(null)}
            onSelectSub={handleSubSolutionClick}
          />
        </div>

        {/* TIER 3: 3 Parallel Value Chain Pillars */}
        <div>
          {/* Mobile (< lg): Unified single Value Chain tier block with 3 horizontal-swipe pillar tabs */}
          <div className="lg:hidden">
            <div className="bg-white rounded-[6px] p-3 border border-white/60">
              <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#007B94] mb-2.5 px-0.5">
                Value Chain
              </div>
              <div className="flex items-stretch gap-2 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-3 px-3 scroll-px-3">
                {tier3Groups.map((group) => {
                  const isOpen = openGroupId === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => toggleGroup(group.id)}
                      aria-expanded={isOpen}
                      className={`shrink-0 snap-start w-[74%] sm:w-[44%] px-3.5 py-3 rounded-[4px] border text-left flex items-center justify-between gap-2.5 transition-colors duration-200 cursor-pointer ${
                        isOpen
                          ? 'bg-[#0e1d2a] border-[#0e1d2a] text-white'
                          : 'bg-[#F4F8FA] border-[#DCE6EE] text-[#0e1d2a] active:bg-[#E8F2F6]'
                      }`}
                    >
                      <span className="text-[13.5px] font-bold leading-snug">
                        {group.title}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? 'rotate-180 text-[#00FFFF]'
                            : 'rotate-0 text-[#007B94]'
                        }`}
                        strokeWidth={2}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <ExpandableTray
              isOpen={activeTier3Group !== null}
              group={activeTier3Group}
              onClose={() => setOpenGroupId(null)}
              onSelectSub={handleSubSolutionClick}
            />
          </div>

          {/* Desktop (lg+): 3 Parallel Columns + Unified Smooth Tray */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-3 gap-3.5">
              {tier3Groups.map((group) => (
                <div key={group.id}>{renderTriggerButton(group)}</div>
              ))}
            </div>
            <ExpandableTray
              isOpen={activeTier3Group !== null}
              group={activeTier3Group}
              onClose={() => setOpenGroupId(null)}
              onSelectSub={handleSubSolutionClick}
              lockMinHeight
            />
          </div>
        </div>

        {/* TIER 4: IT Operation - Stability & Scale */}
        <div>
          {renderTriggerButton(tier4Group)}
          <ExpandableTray
            isOpen={openGroupId === tier4Group.id}
            group={openGroupId === tier4Group.id ? tier4Group : null}
            onClose={() => setOpenGroupId(null)}
            onSelectSub={handleSubSolutionClick}
          />
        </div>
      </div>
    </div>
  );
};
