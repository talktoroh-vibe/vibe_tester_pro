import React, { useState } from 'react';
import { EarningsEvent, IpoEvent } from '../types';

interface EarningsSidebarProps {
  earnings: EarningsEvent[];
  ipos: IpoEvent[];
  onSelectStock: (symbol: string) => void;
  onOpenAllEarnings: () => void;
  onOpenAllIpos: () => void;
}

export const EarningsSidebar: React.FC<EarningsSidebarProps> = ({
  earnings,
  ipos,
  onSelectStock,
  onOpenAllEarnings,
  onOpenAllIpos
}) => {
  const [showUpcomingIpos, setShowUpcomingIpos] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      {/* Earnings Calendar Card */}
      <div className="bg-white dark:bg-[#1e222d] border border-[#E0E3EB] dark:border-[#2a2e39] rounded-xl p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4 border-b border-[#E0E3EB] dark:border-[#2a2e39] pb-2">
          <h3 className="text-[18px] font-bold text-[#191b24] dark:text-[#f0f3fa] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#0049db] dark:text-[#2962ff] text-[20px]">
              event
            </span>
            <span>Earnings Radar</span>
          </h3>
          <button
            onClick={onOpenAllEarnings}
            className="text-[12px] text-[#0049db] dark:text-[#2962ff] hover:underline font-semibold"
          >
            All events →
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {earnings.slice(0, 3).map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectStock(item.symbol)}
              className="flex items-center justify-between p-2.5 hover:bg-[#F0F3FA] dark:hover:bg-[#2a2e39] transition-colors rounded-lg cursor-pointer border border-transparent hover:border-[#E0E3EB] dark:hover:border-[#363a45] group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#ededfa] dark:bg-[#2a2e39] rounded flex items-center justify-center text-[10px] font-extrabold font-mono text-[#0049db] dark:text-[#2962ff] shrink-0">
                  {item.symbol}
                </div>
                <div className="flex flex-col">
                  <span className="text-[12px] font-semibold text-[#191b24] dark:text-[#f0f3fa] group-hover:text-[#0049db] dark:group-hover:text-[#2962ff] transition-colors">{item.name}</span>
                  <span className="text-[10px] text-[#6A6D78] dark:text-[#9b9fb1]">{item.date}</span>
                </div>
              </div>
              <div className="text-right flex flex-col">
                <span className="text-[12px] font-mono text-[#191b24] dark:text-[#f0f3fa] font-bold">{item.actual}</span>
                <span className="text-[10px] font-mono text-[#6A6D78] dark:text-[#9b9fb1]">{item.estimated}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* IPO Calendar Card */}
      <div className="bg-white dark:bg-[#1e222d] border border-[#E0E3EB] dark:border-[#2a2e39] rounded-xl p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4 border-b border-[#E0E3EB] dark:border-[#2a2e39] pb-2">
          <h3 className="text-[18px] font-bold text-[#191b24] dark:text-[#f0f3fa] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#0049db] dark:text-[#2962ff] text-[20px]">
              rocket_launch
            </span>
            <span>IPO Pipeline</span>
          </h3>
          <button
            onClick={() => {
              setShowUpcomingIpos(!showUpcomingIpos);
              onOpenAllIpos();
            }}
            className="text-[12px] text-[#0049db] dark:text-[#2962ff] hover:underline font-semibold"
          >
            All events →
          </button>
        </div>

        {!showUpcomingIpos ? (
          <div className="text-[12px] text-[#6A6D78] dark:text-[#9b9fb1] text-center py-6 flex flex-col items-center gap-2">
            <span>No major IPOs scheduled for today.</span>
            <button
              onClick={() => setShowUpcomingIpos(true)}
              className="text-[11px] text-[#0049db] dark:text-[#2962ff] font-bold hover:underline bg-[#F0F3FA] dark:bg-[#2a2e39] px-3.5 py-1.5 rounded-full border border-[#E0E3EB] dark:border-[#363a45]"
            >
              View Upcoming IPO Pipeline
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {ipos.map((ipo) => (
              <div
                key={ipo.id}
                onClick={() => onSelectStock(ipo.symbol)}
                className="flex items-center justify-between p-2.5 bg-white dark:bg-[#131722] rounded-lg border border-[#E0E3EB] dark:border-[#2a2e39] hover:border-[#0049db] dark:hover:border-[#2962ff] cursor-pointer transition-colors"
              >
                <div>
                  <div className="text-[12px] font-semibold text-[#191b24] dark:text-[#f0f3fa]">{ipo.name} ({ipo.symbol})</div>
                  <div className="text-[10px] text-[#6A6D78] dark:text-[#9b9fb1]">Exp: {ipo.expectedDate} • {ipo.exchange}</div>
                </div>
                <div className="text-[11px] font-mono text-[#0049db] dark:text-[#2962ff] font-bold">
                  {ipo.priceRange}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
