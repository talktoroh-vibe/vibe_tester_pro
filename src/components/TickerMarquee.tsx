import React from 'react';
import { IndexItem, StockItem } from '../types';

interface TickerMarqueeProps {
  indices: IndexItem[];
  stocks: StockItem[];
  onSelectItem: (item: StockItem | IndexItem) => void;
}

export const TickerMarquee: React.FC<TickerMarqueeProps> = ({ indices, stocks, onSelectItem }) => {
  const allTickers = [
    ...indices.map(i => ({ id: i.id, symbol: i.name, price: i.value, change: i.changePercent, isPositive: i.isPositive, raw: i })),
    ...stocks.map(s => ({ id: s.symbol, symbol: s.symbol, price: `$${s.price}`, change: `${s.isPositive ? '+' : ''}${s.changePercent}%`, isPositive: s.isPositive, raw: s }))
  ];

  return (
    <div className="bg-[#131722] text-[#d1d4dc] border-b border-[#2a2e39] py-1.5 px-4 overflow-hidden select-none text-[11px] font-mono flex items-center shadow-inner">
      <div className="flex items-center gap-2 pr-4 shrink-0 border-r border-[#2a2e39]">
        <span className="w-2 h-2 rounded-full bg-[#089981] animate-ping" />
        <span className="font-bold text-[#0049db] dark:text-[#b6c4ff] tracking-wider uppercase text-[10px]">
          PRO FEED
        </span>
      </div>

      <div className="flex items-center gap-6 overflow-x-auto no-scrollbar whitespace-nowrap pl-4 scroll-smooth">
        {allTickers.concat(allTickers).map((t, idx) => (
          <button
            key={`${t.id}-${idx}`}
            onClick={() => onSelectItem(t.raw as any)}
            className="flex items-center gap-2 hover:bg-[#2a2e39] px-2 py-0.5 rounded transition-colors group cursor-pointer"
          >
            <span className="font-bold text-[#f0f3fa] group-hover:text-[#2962ff]">{t.symbol}</span>
            <span className="text-[#9b9fb1]">{t.price}</span>
            <span className={`font-semibold flex items-center ${t.isPositive ? 'text-[#089981]' : 'text-[#F23645]'}`}>
              {t.isPositive ? '▲' : '▼'} {t.change}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
