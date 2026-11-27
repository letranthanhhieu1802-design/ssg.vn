import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CorporateDictionary } from '../data/translations';
import { MobileSwipeDeck } from './MobileSwipeDeck';

interface DeliveryWorkflowSectionProps {
  title: string;
  stages: CorporateDictionary['servicesPage']['deliveryStages'];
  surface?: 'warm' | 'white';
}

const TECH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const DeliveryWorkflowSection: React.FC<DeliveryWorkflowSectionProps> = ({
  title,
  stages,
  surface = 'warm',
}) => {
  const bgClass = surface === 'white' ? 'bg-white' : 'bg-[#F7F6F3]';
  const mobileCardBg = surface === 'white' ? 'bg-[#FAF9F7]' : 'bg-white';

  return (
    <section className={`${bgClass} border-t border-[#E5E3DF] py-12 md:py-20`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Clean Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: TECH_EASE }}
          className="mb-7 sm:mb-10"
        >
          <h2 className="oracle-h2 text-[#161513]">{title}</h2>
        </motion.div>

        {/* Horizontal Swipe on Mobile (< md) · Open 3-Column Progression on Desktop (md+) */}
        <MobileSwipeDeck
          breakpoint="md"
          desktopGridClassName="md:grid md:grid-cols-3 md:gap-10 lg:gap-14"
          slideWidthClassName="w-[85%]"
          mobileCardClassName={`${mobileCardBg} border border-[#E5E3DF] p-5 md:bg-transparent md:border-0 md:p-0`}
          tone={surface === 'warm' ? 'warm' : 'light'}
          ariaLabel={title}
        >
          {stages.map((stage, idx) => (
            <motion.div
              key={stage.step}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.01 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.1,
                ease: TECH_EASE,
              }}
              className="group h-full flex flex-col"
            >
              {/* Minimal step number + single light horizontal progression line */}
              <div className="flex items-center gap-4 mb-5">
                <span className="text-[13px] font-semibold tracking-[0.12em] text-[#007B94]">
                  {stage.step}
                </span>
                <div className="relative flex-1 h-[1px] bg-[#E5E3DF] overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#007B94] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                </div>
                {idx < stages.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-[#B5B0A8] transition-all duration-300 group-hover:text-[#007B94] group-hover:translate-x-0.5 hidden md:block shrink-0" />
                )}
              </div>

              <h3 className="text-[20px] font-semibold text-[#161513] tracking-tight mb-2.5 transition-colors duration-300 group-hover:text-[#007B94]">
                {stage.title}
              </h3>

              <p className="text-[14px] text-[#59554E] leading-relaxed">
                {stage.summary}
              </p>

              <ul className="mt-5 space-y-2">
                {stage.highlights.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2.5 text-[13px] text-[#3F3C38]"
                  >
                    <span className="w-1 h-1 bg-[#007B94] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </MobileSwipeDeck>
      </div>
    </section>
  );
};
