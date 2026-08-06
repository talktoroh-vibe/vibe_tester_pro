import React from 'react';
import { StockItem, MarketCategory } from '../types';

interface StockGridProps {
  category: MarketCategory;
  stocks: StockItem[];
  onSelectStock: (stock: StockItem) => void;
  onSeeAll: () => void;
}

export const StockGrid: React.FC<StockGridProps> = ({
  category,
  stocks,
  onSelectStock,
  onSeeAll
}) => {
  return (
    <section>
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4 border-b border-[#E0E3EB] dark:border-[#2a2e39] pb-2">
        <h3 className="text-[20px] font-semibold text-[#191b24] dark:text-[#f0f3fa] flex items-center gap-2">
          <span className="material-symbols-outlined text-[#0049db] dark:text-[#2962ff] text-[20px]">
            {category === 'US stocks'
              ? 'flag'
              : category === 'World stocks'
              ? 'public'
              : category === 'Crypto'
              ? 'currency_bitcoin'
              : category === 'Futures'
              ? 'trending_up'
              : category === 'Forex'
              ? 'currency_exchange'
              : category === 'Government bonds' || category === 'Corporate bonds'
              ? 'account_balance'
              : category === 'ETFs'
              ? 'pie_chart'
              : 'monitoring'}
          </span>
          <span>{category}</span>
        </h3>
        <button
          onClick={onSeeAll}
          className="text-[12px] font-medium text-[#0049db] dark:text-[#2962ff] hover:underline flex items-center gap-1"
        >
          <span>See all ({stocks.length})</span>
          <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
        </button>
      </div>

      {/* Grid of stock cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {stocks.map((stock) => (
          <div
            key={stock.symbol}
            onClick={() => onSelectStock(stock)}
            className="p-3.5 border border-[#E0E3EB] dark:border-[#2a2e39] rounded-xl bg-white dark:bg-[#1e222d] hover:bg-[#F0F3FA] dark:hover:bg-[#2a2e39] cursor-pointer transition-all hover:border-[#0049db] dark:hover:border-[#2962ff] shadow-2xs group"
          >
            <div className="text-[12px] font-semibold text-[#191b24] dark:text-[#f0f3fa] mb-1 truncate flex items-center justify-between">
              <span className="truncate group-hover:text-[#0049db] dark:group-hover:text-[#2962ff] transition-colors">{stock.name}</span>
              <span className="text-[#6A6D78] dark:text-[#9b9fb1] font-mono text-[11px] font-bold bg-[#F0F3FA] dark:bg-[#131722] px-1.5 py-0.5 rounded ml-1">
                {stock.symbol}
              </span>
            </div>
            <div className="flex justify-between items-end mt-2">
              <span className="text-[14px] font-mono font-bold text-[#191b24] dark:text-[#f0f3fa]">
                {typeof stock.price === 'number'
                  ? stock.price >= 1000
                    ? stock.price.toLocaleString('en-US', { minimumFractionDigits: 2 })
                    : stock.price.toFixed(stock.price < 10 ? 4 : 2)
                  : stock.price}
              </span>
              <span
                className={`text-[11px] font-extrabold tracking-wider ${
                  stock.isPositive ? 'text-[#089981]' : 'text-[#F23645]'
                }`}
              >
                {stock.isPositive ? '+' : ''}
                {stock.changePercent}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
