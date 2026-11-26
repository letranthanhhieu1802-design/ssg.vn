import React from 'react';
import { motion } from 'motion/react';
import { PageId } from '../data/translations';
import { SsgTrianglePattern } from './SsgBrandElements';

interface PageHeaderProps {
  breadcrumbHome: string;
  currentPageLabel: string;
  currentSubTabLabel?: string;
  title: string;
  subtitle: string;
  onNavigateHome: () => void;
  onNavigatePage?: (page: PageId) => void;
  backgroundImage?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  backgroundImage = '/assets/aistudio/banner3_826fb0c7.jpg',
}) => {
  return (
    <div className="relative overflow-hidden bg-[#0e1d2a] text-white pt-28 pb-12 md:pt-34 md:pb-16 border-b border-[#14233a]">
      {/* Background Image */}
      <img
        src={backgroundImage}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center opacity-80 select-none"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0e1d2a]/88 via-[#0e1d2a]/50 to-[#0e1d2a]/20 pointer-events-none" />

      {/* Subtle SSG Auxiliary Triangle Pattern (Guideline Page 17-18) */}
      <SsgTrianglePattern
        accentColor="#00FFFF"
        className="hidden md:block absolute top-0 right-0 w-44 h-28 opacity-35"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <h1 className="oracle-h1 text-white mb-3.5">{title}</h1>
          <p className="oracle-lead text-[#D5E1EC]">{subtitle}</p>
        </motion.div>
      </div>
    </div>
  );
};

