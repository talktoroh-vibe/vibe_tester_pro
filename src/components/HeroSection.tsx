import React, { useState } from 'react';

interface HeroSectionProps {
  onSelectPerspective: (perspective: string) => void;
  currentPerspective: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectPerspective,
  currentPerspective
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const perspectives = [
    'Markets, everywhere',
    'Americas Session Overview',
    'Europe & Asia-Pacific Markets',
    'Crypto & Digital Asset Flow',
    'Commodities & Energy Radar'
  ];

  return (
    <section className="text-center mb-8 relative pt-2">
      <div className="inline-block relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-[28px] md:text-[38px] font-extrabold text-[#191b24] dark:text-[#f0f3fa] tracking-tight flex items-center justify-center gap-2 hover:opacity-80 transition-opacity focus:outline-none"
        >
          <span>{currentPerspective}</span>
          <span className={`material-symbols-outlined text-[28px] md:text-[36px] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
            keyboard_arrow_down
          </span>
        </button>

        {isOpen && (
          <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-80 bg-white dark:bg-[#1e222d] border border-[#E0E3EB] dark:border-[#2a2e39] rounded-xl shadow-2xl z-30 py-2 text-left">
            <div className="px-3 py-1.5 text-[11px] font-bold tracking-wider text-[#6A6D78] dark:text-[#9b9fb1] uppercase border-b border-[#E0E3EB] dark:border-[#2a2e39]">
              Select Market View
            </div>
            {perspectives.map((p) => (
              <button
                key={p}
                onClick={() => {
                  onSelectPerspective(p);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 text-[14px] font-medium transition-colors flex items-center justify-between ${
                  currentPerspective === p
                    ? 'bg-[#f3f2ff] dark:bg-[#2a2e39] text-[#0049db] dark:text-[#2962ff] font-semibold'
                    : 'text-[#191b24] dark:text-[#f0f3fa] hover:bg-[#F0F3FA] dark:hover:bg-[#2a2e39]'
                }`}
              >
                <span>{p}</span>
                {currentPerspective === p && (
                  <span className="material-symbols-outlined text-[18px]">check</span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="text-[#6A6D78] dark:text-[#9b9fb1] text-[13px] mt-1 max-w-xl mx-auto">
        Real-time financial benchmarks, high-frequency index feeds, technical chart analysis, and order depth.
      </p>

      {/* Pro Stats Strip */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-[11px] font-mono text-[#6A6D78] dark:text-[#9b9fb1]">
        <div className="flex items-center gap-1.5 bg-white dark:bg-[#1e222d] px-3 py-1 rounded-full border border-[#E0E3EB] dark:border-[#2a2e39]">
          <span className="w-2 h-2 rounded-full bg-[#089981]" />
          <span>GLOBAL VOL: <strong className="text-[#191b24] dark:text-[#f0f3fa]">$148.2B</strong></span>
        </div>
        <div className="flex items-center gap-1.5 bg-white dark:bg-[#1e222d] px-3 py-1 rounded-full border border-[#E0E3EB] dark:border-[#2a2e39]">
          <span className="w-2 h-2 rounded-full bg-[#0049db] dark:bg-[#2962ff]" />
          <span>VIX S&P INDEX: <strong className="text-[#191b24] dark:text-[#f0f3fa]">14.22 (-1.4%)</strong></span>
        </div>
        <div className="flex items-center gap-1.5 bg-white dark:bg-[#1e222d] px-3 py-1 rounded-full border border-[#E0E3EB] dark:border-[#2a2e39]">
          <span className="w-2 h-2 rounded-full bg-[#f77c80]" />
          <span>DOMINANCE: <strong className="text-[#191b24] dark:text-[#f0f3fa]">BTC 56.4%</strong></span>
        </div>
      </div>
    </section>
  );
};
