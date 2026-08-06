import React, { useState } from 'react';
import { StockItem, IndexItem, ChartType, TechnicalIndicator } from '../types';

interface StockDetailModalProps {
  item: StockItem | IndexItem | null;
  onClose: () => void;
  isInWatchlist: boolean;
  onToggleWatchlist: (symbol: string) => void;
}

export const StockDetailModal: React.FC<StockDetailModalProps> = ({
  item,
  onClose,
  isInWatchlist,
  onToggleWatchlist
}) => {
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '1Y' | 'ALL'>('1M');
  const [activeTab, setActiveTab] = useState<'chart' | 'orderbook' | 'stats' | 'news'>('chart');
  const [chartType, setChartType] = useState<ChartType>('area');
  const [indicators, setIndicators] = useState<TechnicalIndicator[]>(['MA50']);

  if (!item) return null;

  const symbol = 'symbol' in item ? item.symbol : item.id;
  const name = item.name;
  const isPositive = item.isPositive;
  const priceVal = typeof ('price' in item ? item.price : item.value) === 'number'
    ? ('price' in item ? (item as StockItem).price : parseFloat(String((item as IndexItem).value).replace(/,/g, '')))
    : 150.00;
  const priceStr = 'price' in item ? `$${item.price}` : item.value;
  const changePercent = item.changePercent;

  const toggleIndicator = (ind: TechnicalIndicator) => {
    setIndicators(prev => 
      prev.includes(ind) ? prev.filter(i => i !== ind) : [...prev, ind]
    );
  };

  // Simulated order book bids and asks around current price
  const bids = [
    { price: (priceVal * 0.999).toFixed(2), size: 1420, total: 1420 },
    { price: (priceVal * 0.997).toFixed(2), size: 2850, total: 4270 },
    { price: (priceVal * 0.995).toFixed(2), size: 5100, total: 9370 },
    { price: (priceVal * 0.992).toFixed(2), size: 8900, total: 18270 },
    { price: (priceVal * 0.990).toFixed(2), size: 12400, total: 30670 }
  ];

  const asks = [
    { price: (priceVal * 1.001).toFixed(2), size: 1100, total: 1100 },
    { price: (priceVal * 1.003).toFixed(2), size: 3200, total: 4300 },
    { price: (priceVal * 1.005).toFixed(2), size: 4800, total: 9100 },
    { price: (priceVal * 1.008).toFixed(2), size: 7500, total: 16600 },
    { price: (priceVal * 1.010).toFixed(2), size: 14200, total: 30800 }
  ];

  // Dynamic Chart Paths
  const getAreaPath = () => {
    if (timeframe === '1D') return 'M 0 50 Q 25 30, 50 45 T 100 20 T 150 35 T 200 15 T 250 25 T 300 10';
    if (timeframe === '1W') return 'M 0 60 Q 30 70, 60 40 T 120 50 T 180 20 T 240 30 T 300 15';
    if (timeframe === '1M') return 'M 0 70 Q 50 30, 100 60 T 200 25 T 300 12';
    if (timeframe === '1Y') return 'M 0 80 Q 75 90, 150 40 T 300 18';
    return 'M 0 90 Q 100 100, 200 50 T 300 22';
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 md:p-4">
      <div
        className="bg-white dark:bg-[#131722] w-full max-w-3xl rounded-2xl border border-[#E0E3EB] dark:border-[#2a2e39] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pro Header */}
        <div className="p-5 border-b border-[#E0E3EB] dark:border-[#2a2e39] flex items-start justify-between bg-[#faf8ff] dark:bg-[#1e222d]">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-[22px] font-bold text-[#191b24] dark:text-[#f0f3fa]">{name}</span>
              <span className="bg-[#ededfa] dark:bg-[#2a2e39] px-2.5 py-0.5 rounded text-[12px] font-mono font-bold text-[#0049db] dark:text-[#2962ff]">
                {symbol}
              </span>
              <span className="text-[10px] uppercase bg-[#089981]/10 text-[#089981] font-extrabold px-2 py-0.5 rounded">
                REAL-TIME TICK
              </span>
            </div>

            <div className="flex items-baseline gap-3 mt-1.5">
              <span className="text-[26px] font-mono font-bold text-[#191b24] dark:text-[#f0f3fa]">
                {priceStr}
              </span>
              <span
                className={`text-[13px] font-bold flex items-center ${
                  isPositive ? 'text-[#089981]' : 'text-[#F23645]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">
                  {isPositive ? 'arrow_drop_up' : 'arrow_drop_down'}
                </span>
                {changePercent}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleWatchlist(symbol)}
              className={`px-3 py-1.5 rounded-full text-[12px] font-medium flex items-center gap-1.5 transition-colors border ${
                isInWatchlist
                  ? 'bg-[#0049db] text-white border-[#0049db]'
                  : 'bg-white dark:bg-[#2a2e39] text-[#191b24] dark:text-[#f0f3fa] border-[#E0E3EB] dark:border-[#363a45] hover:bg-[#F0F3FA]'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {isInWatchlist ? 'bookmark' : 'bookmark_add'}
              </span>
              <span>{isInWatchlist ? 'Watchlisted' : 'Add Watchlist'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-[#6A6D78] dark:text-[#9b9fb1] hover:text-[#191b24] dark:hover:text-white hover:bg-[#F0F3FA] dark:hover:bg-[#2a2e39] rounded-full transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {/* Pro Navigation Tabs */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between px-5 border-b border-[#E0E3EB] dark:border-[#2a2e39] bg-[#F0F3FA] dark:bg-[#1a1d27]">
          <div className="flex gap-4 overflow-x-auto no-scrollbar">
            {(['chart', 'orderbook', 'stats', 'news'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-2.5 text-[12px] font-semibold uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? 'border-[#0049db] dark:border-[#2962ff] text-[#0049db] dark:text-[#2962ff] font-bold'
                    : 'border-transparent text-[#6A6D78] dark:text-[#9b9fb1] hover:text-[#191b24] dark:hover:text-white'
                }`}
              >
                {tab === 'chart' ? 'Pro Chart' : tab === 'orderbook' ? 'Order Book L2' : tab === 'stats' ? 'Key Statistics' : 'News'}
              </button>
            ))}
          </div>

          {/* Timeframe Controls */}
          {activeTab === 'chart' && (
            <div className="flex items-center gap-1 py-1.5 justify-end">
              {(['1D', '1W', '1M', '1Y', 'ALL'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-2 py-0.5 rounded text-[11px] font-mono transition-colors ${
                    timeframe === tf
                      ? 'bg-[#191b24] dark:bg-[#2962ff] text-white font-bold'
                      : 'text-[#6A6D78] dark:text-[#9b9fb1] hover:bg-[#E0E3EB] dark:hover:bg-[#2a2e39]'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-5 max-h-[460px] overflow-y-auto">
          {activeTab === 'chart' && (
            <div>
              {/* Pro Controls Bar: Chart Type + Technical Indicators */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 bg-[#F0F3FA] dark:bg-[#1e222d] p-2 rounded-lg text-[11px]">
                {/* Chart Style Selector */}
                <div className="flex items-center gap-1 border-r border-[#E0E3EB] dark:border-[#363a45] pr-3">
                  <span className="text-[#9b9fb1] font-mono uppercase text-[10px] mr-1">Type:</span>
                  {(['area', 'candlestick', 'line'] as ChartType[]).map(ct => (
                    <button
                      key={ct}
                      onClick={() => setChartType(ct)}
                      className={`px-2 py-0.5 rounded capitalize ${
                        chartType === ct
                          ? 'bg-white dark:bg-[#2a2e39] text-[#0049db] dark:text-[#2962ff] font-bold shadow-xs'
                          : 'text-[#6A6D78] dark:text-[#9b9fb1] hover:text-[#191b24] dark:hover:text-white'
                      }`}
                    >
                      {ct}
                    </button>
                  ))}
                </div>

                {/* Technical Indicators */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[#9b9fb1] font-mono uppercase text-[10px] mr-1">Indicators:</span>
                  {(['MA50', 'RSI', 'MACD', 'BOLL'] as TechnicalIndicator[]).map(ind => {
                    const active = indicators.includes(ind);
                    return (
                      <button
                        key={ind}
                        onClick={() => toggleIndicator(ind)}
                        className={`px-2 py-0.5 rounded font-mono text-[10px] transition-all ${
                          active
                            ? 'bg-[#0049db] dark:bg-[#2962ff] text-white font-bold'
                            : 'bg-white dark:bg-[#2a2e39] text-[#6A6D78] dark:text-[#9b9fb1] hover:bg-[#E0E3EB]'
                        }`}
                      >
                        {ind}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Chart Visualizer */}
              <div className="w-full h-56 bg-[#faf8ff] dark:bg-[#131722] border border-[#E0E3EB] dark:border-[#2a2e39] rounded-xl p-4 relative overflow-hidden flex flex-col justify-between">
                <div className="text-[10px] text-[#6A6D78] dark:text-[#9b9fb1] font-mono flex justify-between z-10">
                  <div className="flex gap-2">
                    <span className="text-[#0049db] dark:text-[#2962ff] font-bold">PRO TERMINAL CANVAS</span>
                    {indicators.map(i => (
                      <span key={i} className="text-[#089981] font-bold">• {i} ACTIVE</span>
                    ))}
                  </div>
                  <span>OHLC FEED</span>
                </div>

                {chartType === 'candlestick' ? (
                  /* Candlestick visualization simulation */
                  <div className="flex items-end justify-between h-36 px-4 pt-4">
                    {[
                      { o: 140, h: 145, l: 138, c: 143, p: true },
                      { o: 143, h: 146, l: 141, c: 142, p: false },
                      { o: 142, h: 148, l: 140, c: 147, p: true },
                      { o: 147, h: 149, l: 144, c: 145, p: false },
                      { o: 145, h: 152, l: 144, c: 151, p: true },
                      { o: 151, h: 155, l: 149, c: 154, p: true },
                      { o: 154, h: 156, l: 150, c: 151, p: false },
                      { o: 151, h: 158, l: 151, c: 157, p: true },
                    ].map((c, i) => (
                      <div key={i} className="flex flex-col items-center group relative cursor-pointer">
                        <div className={`w-[1px] h-24 ${c.p ? 'bg-[#089981]' : 'bg-[#F23645]'}`} />
                        <div
                          className={`w-3 rounded-xs absolute ${c.p ? 'bg-[#089981]' : 'bg-[#F23645]'}`}
                          style={{
                            top: `${100 - (c.c / 160) * 100}%`,
                            height: `${Math.abs(c.c - c.o) * 2 + 6}px`
                          }}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  /* SVG Line/Area chart */
                  <svg className="w-full h-36 overflow-visible" viewBox="0 0 300 100">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={isPositive ? '#089981' : '#F23645'} stopOpacity="0.3" />
                        <stop offset="100%" stopColor={isPositive ? '#089981' : '#F23645'} stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {chartType === 'area' && (
                      <path d={`${getAreaPath()} L 300 100 L 0 100 Z`} fill="url(#chartGrad)" />
                    )}
                    <path
                      d={getAreaPath()}
                      fill="none"
                      stroke={isPositive ? '#089981' : '#F23645'}
                      strokeWidth="2.5"
                    />

                    {/* MA50 Overlay Line */}
                    {indicators.includes('MA50') && (
                      <path
                        d="M 0 65 Q 100 45, 200 35 T 300 25"
                        fill="none"
                        stroke="#2962ff"
                        strokeWidth="1.5"
                        strokeDasharray="4,4"
                      />
                    )}
                  </svg>
                )}

                <div className="flex justify-between text-[10px] text-[#6A6D78] dark:text-[#9b9fb1] font-mono border-t border-[#E0E3EB] dark:border-[#2a2e39] pt-1 z-10">
                  <span>Open: ${ (priceVal * 0.985).toFixed(2) }</span>
                  <span>High: ${ (priceVal * 1.015).toFixed(2) }</span>
                  <span>Low: ${ (priceVal * 0.980).toFixed(2) }</span>
                  <span>Close: ${ priceVal.toFixed(2) }</span>
                </div>
              </div>

              {/* Asset Description */}
              <div className="mt-4 p-4 bg-[#F0F3FA] dark:bg-[#1e222d] rounded-xl text-[13px] text-[#434656] dark:text-[#b2b5c2] leading-relaxed border border-[#E0E3EB] dark:border-[#2a2e39]">
                <div className="font-semibold text-[#191b24] dark:text-[#f0f3fa] mb-1">Company & Intelligence Overview</div>
                {'description' in item && item.description
                  ? item.description
                  : `${name} (${symbol}) is a high-volume financial instrument with institutional depth streaming live quotes on global exchanges.`}
              </div>
            </div>
          )}

          {activeTab === 'orderbook' && (
            <div className="space-y-4 font-mono text-[12px]">
              <div className="grid grid-cols-2 gap-4">
                {/* Bids Column */}
                <div className="bg-[#F0F3FA] dark:bg-[#1e222d] p-3 rounded-xl border border-[#089981]/30">
                  <div className="flex justify-between text-[11px] font-bold text-[#089981] border-b border-[#089981]/20 pb-1.5 mb-2">
                    <span>BID PRICE</span>
                    <span>SIZE</span>
                    <span>TOTAL</span>
                  </div>
                  {bids.map((b, i) => (
                    <div key={i} className="flex justify-between items-center py-1 relative">
                      <div className="absolute inset-y-0 right-0 bg-[#089981]/15 rounded-sm pointer-events-none" style={{ width: `${(b.total / 35000) * 100}%` }} />
                      <span className="text-[#089981] font-bold z-10">${b.price}</span>
                      <span className="text-[#6A6D78] dark:text-[#9b9fb1] z-10">{b.size}</span>
                      <span className="text-[#191b24] dark:text-[#f0f3fa] z-10">{b.total}</span>
                    </div>
                  ))}
                </div>

                {/* Asks Column */}
                <div className="bg-[#F0F3FA] dark:bg-[#1e222d] p-3 rounded-xl border border-[#F23645]/30">
                  <div className="flex justify-between text-[11px] font-bold text-[#F23645] border-b border-[#F23645]/20 pb-1.5 mb-2">
                    <span>ASK PRICE</span>
                    <span>SIZE</span>
                    <span>TOTAL</span>
                  </div>
                  {asks.map((a, i) => (
                    <div key={i} className="flex justify-between items-center py-1 relative">
                      <div className="absolute inset-y-0 right-0 bg-[#F23645]/15 rounded-sm pointer-events-none" style={{ width: `${(a.total / 35000) * 100}%` }} />
                      <span className="text-[#F23645] font-bold z-10">${a.price}</span>
                      <span className="text-[#6A6D78] dark:text-[#9b9fb1] z-10">{a.size}</span>
                      <span className="text-[#191b24] dark:text-[#f0f3fa] z-10">{a.total}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-[#F0F3FA] dark:bg-[#1e222d] rounded-lg border border-[#E0E3EB] dark:border-[#2a2e39]">
                <div className="text-[10px] text-[#6A6D78] dark:text-[#9b9fb1] uppercase font-bold">Volume</div>
                <div className="text-[14px] font-mono font-semibold text-[#191b24] dark:text-[#f0f3fa]">
                  {'volume' in item && item.volume ? item.volume : '42.8M'}
                </div>
              </div>

              <div className="p-3 bg-[#F0F3FA] dark:bg-[#1e222d] rounded-lg border border-[#E0E3EB] dark:border-[#2a2e39]">
                <div className="text-[10px] text-[#6A6D78] dark:text-[#9b9fb1] uppercase font-bold">Market Cap / Value</div>
                <div className="text-[14px] font-mono font-semibold text-[#191b24] dark:text-[#f0f3fa]">
                  {'marketCap' in item && item.marketCap ? item.marketCap : '$1.85T'}
                </div>
              </div>

              <div className="p-3 bg-[#F0F3FA] dark:bg-[#1e222d] rounded-lg border border-[#E0E3EB] dark:border-[#2a2e39]">
                <div className="text-[10px] text-[#6A6D78] dark:text-[#9b9fb1] uppercase font-bold">Day Range High</div>
                <div className="text-[14px] font-mono font-semibold text-[#191b24] dark:text-[#f0f3fa]">
                  {'dayHigh' in item && item.dayHigh ? item.dayHigh : `$${(priceVal * 1.02).toFixed(2)}`}
                </div>
              </div>

              <div className="p-3 bg-[#F0F3FA] dark:bg-[#1e222d] rounded-lg border border-[#E0E3EB] dark:border-[#2a2e39]">
                <div className="text-[10px] text-[#6A6D78] dark:text-[#9b9fb1] uppercase font-bold">Day Range Low</div>
                <div className="text-[14px] font-mono font-semibold text-[#191b24] dark:text-[#f0f3fa]">
                  {'dayLow' in item && item.dayLow ? item.dayLow : `$${(priceVal * 0.98).toFixed(2)}`}
                </div>
              </div>

              <div className="col-span-2 p-3 bg-[#F0F3FA] dark:bg-[#1e222d] rounded-lg border border-[#E0E3EB] dark:border-[#2a2e39]">
                <div className="text-[10px] text-[#6A6D78] dark:text-[#9b9fb1] uppercase font-bold mb-1">52-Week Price Spectrum</div>
                <div className="w-full bg-[#E0E3EB] dark:bg-[#2a2e39] h-2 rounded-full relative overflow-hidden my-1">
                  <div className="bg-[#0049db] dark:bg-[#2962ff] h-full rounded-full" style={{ width: '68%' }} />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-[#6A6D78] dark:text-[#9b9fb1]">
                  <span>52W Low: {'low52w' in item ? item.low52w : '$85.20'}</span>
                  <span>52W High: {'high52w' in item ? item.high52w : '$220.00'}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'news' && (
            <div className="flex flex-col gap-3">
              <div className="p-3 bg-[#F0F3FA] dark:bg-[#1e222d] rounded-lg border-l-4 border-[#0049db] dark:border-[#2962ff]">
                <div className="text-[12px] font-semibold text-[#191b24] dark:text-[#f0f3fa]">
                  {name} reports strong institutional liquidity as trading volumes surge 12%
                </div>
                <div className="text-[10px] text-[#6A6D78] dark:text-[#9b9fb1] mt-1">MarketWise News Wire • 25 mins ago</div>
              </div>

              <div className="p-3 bg-[#F0F3FA] dark:bg-[#1e222d] rounded-lg border-l-4 border-[#089981]">
                <div className="text-[12px] font-semibold text-[#191b24] dark:text-[#f0f3fa]">
                  Analysts revise price target upwards following macroeconomic interest rate signals
                </div>
                <div className="text-[10px] text-[#6A6D78] dark:text-[#9b9fb1] mt-1">Financial Times Analysis • 2 hours ago</div>
              </div>
            </div>
          )}
        </div>

        {/* Pro Footer */}
        <div className="p-4 border-t border-[#E0E3EB] dark:border-[#2a2e39] bg-[#faf8ff] dark:bg-[#1e222d] flex justify-between items-center text-[12px]">
          <span className="text-[#6A6D78] dark:text-[#9b9fb1] flex items-center gap-1.5 font-mono text-[11px]">
            <span className="w-2 h-2 rounded-full bg-[#089981] animate-ping" />
            PRO WEBSOCKET FEED ACTIVE
          </span>
          <button
            onClick={onClose}
            className="bg-[#191b24] dark:bg-[#2962ff] text-white px-5 py-1.5 rounded-full font-medium hover:bg-[#2e303a] dark:hover:bg-[#003ab3] transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
