import React from 'react';
import { TableStock } from '../types';

interface MarketTablesProps {
  highestVolume: TableStock[];
  mostVolatile: TableStock[];
  onSelectTableStock: (stockSymbol: string) => void;
  onOpenVolumeModal: () => void;
  onOpenVolatileModal: () => void;
}

export const MarketTables: React.FC<MarketTablesProps> = ({
  highestVolume,
  mostVolatile,
  onSelectTableStock,
  onOpenVolumeModal,
  onOpenVolatileModal
}) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
      {/* Highest Volume Table */}
      <div className="bg-white dark:bg-[#1e222d] p-4 rounded-xl border border-[#E0E3EB] dark:border-[#2a2e39] shadow-xs">
        <div className="flex items-center justify-between mb-3 border-b border-[#E0E3EB] dark:border-[#2a2e39] pb-2">
          <h4 className="text-[15px] font-bold text-[#191b24] dark:text-[#f0f3fa] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#0049db] dark:text-[#2962ff] text-[18px]">bar_chart</span>
            <span>Highest Volume Leaders</span>
          </h4>
          <button
            onClick={onOpenVolumeModal}
            className="text-[12px] text-[#0049db] dark:text-[#2962ff] hover:underline font-semibold"
          >
            More →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E0E3EB] dark:border-[#2a2e39] text-[10px] font-bold text-[#6A6D78] dark:text-[#9b9fb1] uppercase tracking-wider">
                <th className="py-2 font-semibold">Symbol</th>
                <th className="py-2 font-semibold text-right">Price</th>
              </tr>
            </thead>
            <tbody className="text-[12px]">
              {highestVolume.slice(0, 4).map((item) => (
                <tr
                  key={item.symbol}
                  onClick={() => onSelectTableStock(item.symbol)}
                  className="border-b border-[#F0F3FA] dark:border-[#2a2e39]/50 hover:bg-[#F0F3FA] dark:hover:bg-[#2a2e39] transition-colors cursor-pointer group"
                >
                  <td className="py-2.5 flex flex-col">
                    <span className="font-bold text-[#191b24] dark:text-[#f0f3fa] group-hover:text-[#0049db] dark:group-hover:text-[#2962ff]">{item.symbol}</span>
                    <span className="text-[10px] text-[#6A6D78] dark:text-[#9b9fb1] truncate max-w-[140px]">
                      {item.name}
                    </span>
                  </td>
                  <td className="py-2.5 text-right font-mono font-bold text-[#191b24] dark:text-[#f0f3fa]">
                    {item.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Most Volatile Table */}
      <div className="bg-white dark:bg-[#1e222d] p-4 rounded-xl border border-[#E0E3EB] dark:border-[#2a2e39] shadow-xs">
        <div className="flex items-center justify-between mb-3 border-b border-[#E0E3EB] dark:border-[#2a2e39] pb-2">
          <h4 className="text-[15px] font-bold text-[#191b24] dark:text-[#f0f3fa] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#F23645] text-[18px]">bolt</span>
            <span>Most Volatile Movers</span>
          </h4>
          <button
            onClick={onOpenVolatileModal}
            className="text-[12px] text-[#0049db] dark:text-[#2962ff] hover:underline font-semibold"
          >
            More →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E0E3EB] dark:border-[#2a2e39] text-[10px] font-bold text-[#6A6D78] dark:text-[#9b9fb1] uppercase tracking-wider">
                <th className="py-2 font-semibold">Symbol</th>
                <th className="py-2 font-semibold text-right">Chg %</th>
              </tr>
            </thead>
            <tbody className="text-[12px]">
              {mostVolatile.slice(0, 4).map((item) => (
                <tr
                  key={item.symbol}
                  onClick={() => onSelectTableStock(item.symbol)}
                  className="border-b border-[#F0F3FA] dark:border-[#2a2e39]/50 hover:bg-[#F0F3FA] dark:hover:bg-[#2a2e39] transition-colors cursor-pointer group"
                >
                  <td className="py-2.5 flex flex-col">
                    <span className="font-bold text-[#191b24] dark:text-[#f0f3fa] group-hover:text-[#0049db] dark:group-hover:text-[#2962ff]">{item.symbol}</span>
                    <span className="text-[10px] text-[#6A6D78] dark:text-[#9b9fb1] truncate max-w-[140px]">
                      {item.name}
                    </span>
                  </td>
                  <td
                    className={`py-2.5 text-right font-mono font-extrabold ${
                      item.isPositive ? 'text-[#089981]' : 'text-[#F23645]'
                    }`}
                  >
                    {item.changePercent}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
