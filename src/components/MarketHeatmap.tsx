import React from 'react';
import { StockItem } from '../types';

interface MarketHeatmapProps {
  stocks: StockItem[];
  onSelectStock: (stock: StockItem) => void;
}

export const MarketHeatmap: React.FC<MarketHeatmapProps> = ({ stocks, onSelectStock }) => {
  if (stocks.length === 0) return null;

  return (
    <div className="bg-white dark:bg-[#1e222d] border border-[#E0E3EB] dark:border-[#2a2e39] rounded-xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3 text-[12px] text-[#6A6D78] dark:text-[#9b9fb1]">
        <span className="font-semibold text-[#191b24] dark:text-[#f0f3fa]">
          Market Heatmap Relative Performers
        </span>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="px-2 py-0.5 rounded bg-[#F23645] text-white font-bold">-3%+</span>
          <span className="px-2 py-0.5 rounded bg-[#f77c80] text-[#131722] font-bold">-1%</span>
          <span className="px-2 py-0.5 rounded bg-[#2a2e39] text-[#9b9fb1]">0%</span>
          <span className="px-2 py-0.5 rounded bg-[#36be9b] text-[#131722] font-bold">+1%</span>
          <span className="px-2 py-0.5 rounded bg-[#089981] text-white font-bold">+3%+</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 h-72">
        {stocks.map((stock, idx) => {
          // Heatmap color shading based on changePercent
          const change = stock.changePercent;
          let bgColor = 'bg-[#2a2e39]';
          let textColor = 'text-white';

          if (change >= 3) bgColor = 'bg-[#089981]';
          else if (change > 0) bgColor = 'bg-[#089981]/80';
          else if (change <= -3) bgColor = 'bg-[#F23645]';
          else if (change < 0) bgColor = 'bg-[#F23645]/80';

          // First 2 items get larger span for heatmap density feel
          const spanClass = idx === 0 ? 'col-span-2 row-span-2' : idx === 1 ? 'col-span-1 row-span-2' : 'col-span-1 row-span-1';

          return (
            <div
              key={stock.symbol}
              onClick={() => onSelectStock(stock)}
              className={`${spanClass} ${bgColor} ${textColor} p-3 rounded-lg cursor-pointer transition-all hover:scale-[0.99] hover:opacity-90 flex flex-col justify-between shadow-xs border border-white/10 relative overflow-hidden group`}
            >
              <div className="flex justify-between items-start">
                <span className="font-bold text-[14px] md:text-[16px] tracking-tight">{stock.symbol}</span>
                <span className="text-[10px] opacity-80 font-mono hidden sm:inline">{stock.marketCap || '$1.5T'}</span>
              </div>
              <div>
                <div className="text-[11px] font-medium opacity-90 truncate max-w-[140px]">{stock.name}</div>
                <div className="flex items-baseline justify-between mt-1 font-mono">
                  <span className="text-[13px] font-bold">${stock.price}</span>
                  <span className="text-[12px] font-black">{stock.isPositive ? '+' : ''}{stock.changePercent}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
