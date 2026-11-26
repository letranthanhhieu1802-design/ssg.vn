import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';

interface TechnologyPartnersSectionProps {
  isVi: boolean;
}

interface PartnerItem {
  id: string;
  name: string;
  accentColor: string;
  renderLogo: () => React.ReactNode;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PARTNER_ITEMS: PartnerItem[] = [
  {
    id: 'microsoft',
    name: 'Microsoft',
    accentColor: '#00A4EF',
    renderLogo: () => (
      <div className="inline-flex items-center gap-2.5">
        <svg
          width="21"
          height="21"
          viewBox="0 0 21 21"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            x="1"
            y="1"
            width="9"
            height="9"
            className="fill-[#334454] group-hover:fill-[#F25022] transition-colors duration-300"
          />
          <rect
            x="11"
            y="1"
            width="9"
            height="9"
            className="fill-[#334454]/75 group-hover:fill-[#7FBA00] transition-colors duration-300"
          />
          <rect
            x="1"
            y="11"
            width="9"
            height="9"
            className="fill-[#334454]/75 group-hover:fill-[#00A4EF] transition-colors duration-300"
          />
          <rect
            x="11"
            y="11"
            width="9"
            height="9"
            className="fill-[#334454]/55 group-hover:fill-[#FFB900] transition-colors duration-300"
          />
        </svg>
        <span className="text-[20px] font-semibold tracking-[-0.02em] text-[#22313F] group-hover:text-[#0e1d2a] transition-colors duration-300">
          Microsoft
        </span>
      </div>
    ),
  },
  {
    id: 'siemens',
    name: 'Siemens',
    accentColor: '#009999',
    renderLogo: () => (
      <span className="text-[21px] font-extrabold uppercase tracking-[0.08em] text-[#22313F] group-hover:text-[#009999] transition-colors duration-300">
        SIEMENS
      </span>
    ),
  },
  {
    id: 'kinaxis',
    name: 'Kinaxis',
    accentColor: '#E31B23',
    renderLogo: () => (
      <div className="inline-flex items-center gap-2">
        <svg
          width="19"
          height="19"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M3 3H7.5V17H3V3Z"
            className="fill-[#22313F] group-hover:fill-[#0e1d2a] transition-colors duration-300"
          />
          <path
            d="M8.5 10L15.5 3H18L11.5 10L18 17H15.5L8.5 10Z"
            className="fill-[#5E7488] group-hover:fill-[#E31B23] transition-colors duration-300"
          />
        </svg>
        <span className="text-[20px] font-semibold tracking-[-0.015em] text-[#22313F] group-hover:text-[#0e1d2a] transition-colors duration-300">
          Kinaxis
        </span>
      </div>
    ),
  },
  {
    id: 'sas',
    name: 'SAS',
    accentColor: '#0078C1',
    renderLogo: () => (
      <span className="text-[26px] font-black lowercase tracking-[-0.04em] text-[#22313F] group-hover:text-[#0078C1] transition-colors duration-300 leading-none">
        sas
      </span>
    ),
  },
  {
    id: 'manageengine',
    name: 'ManageEngine',
    accentColor: '#D9272E',
    renderLogo: () => (
      <span className="text-[19px] font-bold tracking-[-0.025em] text-[#22313F] group-hover:text-[#0e1d2a] transition-colors duration-300">
        Manage
        <span className="text-[#4F6578] group-hover:text-[#D9272E] transition-colors duration-300">
          Engine
        </span>
      </span>
    ),
  },
  {
    id: 'mendix',
    name: 'Mendix',
    accentColor: '#0CABF9',
    renderLogo: () => (
      <span className="text-[22px] font-bold lowercase tracking-[-0.025em] text-[#22313F] group-hover:text-[#0CABF9] transition-colors duration-300 leading-none">
        mendix
      </span>
    ),
  },
  {
    id: 'idempiere',
    name: 'iDempiere',
    accentColor: '#007B94',
    renderLogo: () => (
      <span className="text-[20px] font-semibold tracking-[-0.02em] text-[#22313F] group-hover:text-[#0e1d2a] transition-colors duration-300">
        <span className="text-[#4F6578] group-hover:text-[#007B94] font-bold transition-colors duration-300">
          i
        </span>
        Dempiere
      </span>
    ),
  },
  {
    id: 'hwacom',
    name: 'HwaCom Systems',
    accentColor: '#005BAC',
    renderLogo: () => (
      <span className="text-[19px] font-bold tracking-[-0.015em] text-[#22313F] group-hover:text-[#005BAC] transition-colors duration-300">
        HwaCom
        <span className="font-normal text-[#6C7A89] ml-1 text-[15px]">
          Systems
        </span>
      </span>
    ),
  },
];

export const TechnologyPartnersSection: React.FC<
  TechnologyPartnersSectionProps
> = ({ isVi }) => {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const rect = gridRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <section
      id="ssg-technology-partners"
      className="py-12 sm:py-16 md:py-24 bg-[#F4F8FA] border-b border-[#E3E8EE] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Clean Minimalist Single-Line Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="mb-6 sm:mb-10"
        >
          <h2 className="oracle-h2 text-[#0e1d2a]">
            {isVi
              ? 'Đối tác Công nghệ Chiến lược'
              : 'Strategic Technology Partners'}
          </h2>
        </motion.div>

        {/* Precision Interactive Matrix with Cursor-Tracking Optical Halo */}
        <div
          ref={gridRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
          className="relative bg-[#DCE6EE] p-[1px] overflow-hidden"
        >
          {/* Smooth Cursor-Tracking Luminous Border Layer */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: cursor.active ? 1 : 0,
              background: `radial-gradient(380px circle at ${cursor.x}px ${cursor.y}px, rgba(0, 123, 148, 0.55), rgba(112, 205, 221, 0.18) 45%, transparent 72%)`,
            }}
          />

          <div className="relative z-10 flex flex-col gap-[1px]">
            {/* Flagship Anchor Showcase — ORACLE */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="group relative bg-white h-[112px] md:h-[126px] flex items-center justify-center overflow-hidden select-none"
            >
              {/* Subtle Continuous Optical Light Sweep along Top Hairline */}
              <motion.div
                aria-hidden="true"
                initial={{ x: '-100%' }}
                animate={{ x: '220%' }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  repeatDelay: 2.5,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute top-0 left-0 w-1/3 h-[1.5px]"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(199,70,52,0.55) 50%, transparent 100%)',
                }}
              />

              {/* Subtle Hover Radial Warmth Behind Oracle Wordmark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    'radial-gradient(420px circle at 50% 50%, rgba(199, 70, 52, 0.055), transparent 70%)',
                }}
              />

              {/* Crisp ORACLE Wordmark */}
              <span
                className="relative z-10 text-[30px] md:text-[34px] font-bold uppercase tracking-[0.2em] text-[#C74634] leading-none transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                aria-label="Oracle"
              >
                ORACLE
              </span>
            </motion.div>

            {/* 4×2 Global Technology Partners Pure Logo Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-[1px]">
              {PARTNER_ITEMS.map((partner, idx) => (
                <motion.div
                  key={partner.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.42,
                    delay: 0.04 * idx,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="group relative bg-white hover:bg-[#FAFDFE] h-[88px] sm:h-[104px] md:h-[116px] px-4 sm:px-6 flex items-center justify-center transition-colors duration-300 overflow-hidden select-none"
                >
                  {/* Razor-Thin Center-Out Accent Hairline on Hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-1/4 right-1/4 h-[1.5px] origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                    style={{ backgroundColor: partner.accentColor }}
                  />

                  {/* Subtle Optical Glow on Hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background:
                        'radial-gradient(220px circle at 50% 50%, rgba(112, 205, 221, 0.1), transparent 72%)',
                    }}
                  />

                  <div className="relative z-10 opacity-75 group-hover:opacity-100 transition-all duration-300 ease-out group-hover:scale-[1.05]">
                    {partner.renderLogo()}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
