import React from 'react';
import { MarketCategory, ProViewMode } from '../types';

interface CategoryNavProps {
  activeCategory: MarketCategory;
  onSelectCategory: (category: MarketCategory) => void;
  viewMode: ProViewMode;
  onSelectViewMode: (mode: ProViewMode) => void;
}

const CATEGORIES: MarketCategory[] = [
  'US stocks',
  'World stocks',
  'Crypto',
  'Futures',
  'Forex',
  'Government bonds',
  'Corporate bonds',
  'ETFs',
  'Economy'
];

export const CategoryNav: React.FC<CategoryNavProps> = ({
  activeCategory,
  onSelectCategory,
  viewMode,
  onSelectViewMode
}) => {
  return (
    <section className="mb-8">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        {/* Active Section Title & View Switcher */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 cursor-pointer group" onClick={() => onSelectCategory('US stocks')}>
            <h2 className="text-[28px] font-semibold text-[#191b24] dark:text-[#f0f3fa]">
              {activeCategory === 'US stocks' ? 'Indices & Markets' : activeCategory}
            </h2>
            <span className="material-symbols-outlined text-[20px] text-[#434656] dark:text-[#9b9fb1] mt-1 group-hover:translate-x-1 transition-transform">
              chevron_right
            </span>
          </div>

          {/* Pro View Mode Switcher */}
          <div className="flex items-center p-0.5 bg-[#F0F3FA] dark:bg-[#1e222d] border border-[#E0E3EB] dark:border-[#2a2e39] rounded-lg text-[11px] font-medium">
            <button
              onClick={() => onSelectViewMode('grid')}
              className={`px-2.5 py-1 rounded-md flex items-center gap-1 transition-all ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-[#2a2e39] text-[#0049db] dark:text-[#2962ff] shadow-xs font-bold'
                  : 'text-[#6A6D78] dark:text-[#9b9fb1] hover:text-[#191b24] dark:hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined text-[15px]">grid_view</span>
              <span>Grid</span>
            </button>
            <button
              onClick={() => onSelectViewMode('heatmap')}
              className={`px-2.5 py-1 rounded-md flex items-center gap-1 transition-all ${
                viewMode === 'heatmap'
                  ? 'bg-white dark:bg-[#2a2e39] text-[#0049db] dark:text-[#2962ff] shadow-xs font-bold'
                  : 'text-[#6A6D78] dark:text-[#9b9fb1] hover:text-[#191b24] dark:hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined text-[15px]">space_dashboard</span>
              <span>Heatmap</span>
            </button>
          </div>
        </div>

        {/* Capsule Navigation */}
        <div className="w-full lg:w-auto overflow-x-auto no-scrollbar">
          <nav className="flex items-center p-1 bg-[#ededfa] dark:bg-[#1e222d] rounded-full border border-[#E0E3EB] dark:border-[#2a2e39] whitespace-nowrap">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => onSelectCategory(category)}
                  className={`px-4 py-1.5 rounded-full text-[12px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#191b24] dark:bg-[#2962ff] text-white font-semibold shadow-xs'
                      : 'text-[#191b24] dark:text-[#b2b5c2] hover:bg-[#F0F3FA] dark:hover:bg-[#2a2e39]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
};
