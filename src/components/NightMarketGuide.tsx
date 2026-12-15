import React from 'react';
import {
  NIGHT_MARKETS,
  NIGHT_MARKET_DISHES,
  NightMarketId,
} from '../data/nightMarketFoods';
import { Clock, Train } from 'lucide-react';

interface NightMarketGuideProps {
  activeMarket: NightMarketId | 'all';
  onSelectMarket: (marketId: NightMarketId | 'all') => void;
}

export const NightMarketGuide: React.FC<NightMarketGuideProps> = ({
  activeMarket,
  onSelectMarket,
}) => {
  return (
    <section id="cho-dem" className="scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium tracking-wider uppercase text-[#5A6270] mb-1.5">
            夜市地點指南
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#111315] text-balance">
            台灣 6 大代表性觀光夜市
          </h2>
        </div>
        {activeMarket !== 'all' && (
          <button
            type="button"
            onClick={() => onSelectMarket('all')}
            className="text-xs font-medium text-[#B91C1C] hover:underline cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            檢視全部夜市
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {NIGHT_MARKETS.map((market) => {
          const marketDishes = NIGHT_MARKET_DISHES.filter(
            (d) => d.marketId === market.id
          );
          const avgPrice = Math.round(
            marketDishes.reduce((s, d) => s + d.priceNtd, 0) /
              Math.max(1, marketDishes.length)
          );
          const isSelected = activeMarket === market.id;

          return (
            <button
              key={market.id}
              type="button"
              onClick={() =>
                onSelectMarket(isSelected ? 'all' : market.id)
              }
              className={`text-left p-5 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-white border-[#B91C1C] ring-1 ring-[#B91C1C]'
                  : 'bg-white border-[#E2E5E9] hover:border-[#9CA3AF]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#5A6270] mb-2">
                  <span>{market.city}</span>
                  <span className="font-mono">{market.englishName}</span>
                </div>
                <h3 className="text-base font-semibold text-[#111315]">
                  {market.name}
                </h3>
                <p className="text-sm text-[#434A54] leading-relaxed mt-2">
                  {market.specialty}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#ECEEF1] space-y-2 text-xs text-[#5A6270]">
                <div className="flex items-center gap-2">
                  <Train className="w-3.5 h-3.5 shrink-0 text-[#111315]" aria-hidden="true" />
                  <span className="truncate">{market.mrtOrAccess}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 shrink-0 text-[#111315]" aria-hidden="true" />
                    <span className="font-mono">{market.hours}</span>
                  </span>
                  <span className="font-mono text-[#111315] font-medium">
                    {marketDishes.length} 道 · 均價 NT$ {avgPrice}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
