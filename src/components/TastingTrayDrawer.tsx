import React, { useMemo } from 'react';
import {
  NIGHT_MARKET_DISHES,
  NightMarketDish,
} from '../data/nightMarketFoods';
import { MapPin, Trash2 } from 'lucide-react';

interface TastingTraySectionProps {
  trayIds: string[];
  onRemoveFromTray: (dishId: string) => void;
  onClearTray: () => void;
  onSelectDish: (dish: NightMarketDish) => void;
}

export const TastingTraySection: React.FC<TastingTraySectionProps> = ({
  trayIds,
  onRemoveFromTray,
  onClearTray,
  onSelectDish,
}) => {
  const selectedDishes = useMemo(
    () => NIGHT_MARKET_DISHES.filter((d) => trayIds.includes(d.id)),
    [trayIds]
  );

  const totals = useMemo(() => {
    const calories = selectedDishes.reduce((s, d) => s + d.caloriesKcal, 0);
    const priceNtd = selectedDishes.reduce((s, d) => s + d.priceNtd, 0);
    const markets = Array.from(new Set(selectedDishes.map((d) => d.marketName)));
    return { calories, priceNtd, markets };
  }, [selectedDishes]);

  return (
    <section id="khay-an" className="scroll-mt-20">
      <div className="bg-white border border-[#E2E5E9] rounded-xl p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#ECEEF1]">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#5A6270] mb-1.5">
              個人夜市行程試算
            </p>
            <h2 className="text-2xl font-semibold text-[#111315]">
              我的夜市美食餐盤
            </h2>
          </div>
          {selectedDishes.length > 0 && (
            <button
              type="button"
              onClick={onClearTray}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#5A6270] hover:text-[#B91C1C] border border-[#E2E5E9] rounded-lg transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>清空餐盤</span>
            </button>
          )}
        </div>

        {selectedDishes.length === 0 ? (
          <div className="py-10 text-center max-w-md mx-auto">
            <p className="text-sm font-medium text-[#111315]">
              目前尚未加入任何美食
            </p>
            <p className="text-xs text-[#5A6270] mt-1.5 leading-relaxed">
              點擊上方圖表或總表中的「加入」按鈕，即可自動加總熱量（kcal）、新台幣預算與建議造訪的夜市清單。
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
            <div className="lg:col-span-8 divide-y divide-[#ECEEF1]">
              {selectedDishes.map((dish) => (
                <div
                  key={dish.id}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                >
                  <button
                    type="button"
                    onClick={() => onSelectDish(dish)}
                    className="text-left min-w-0 flex-1 cursor-pointer group"
                  >
                    <div className="text-sm font-semibold text-[#111315] group-hover:text-[#B91C1C] transition-colors truncate">
                      {dish.nameZh}
                    </div>
                    <div className="text-xs text-[#5A6270] mt-0.5 truncate">
                      {dish.marketName}（{dish.city}）· {dish.stallLocation}
                    </div>
                  </button>
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right font-mono">
                      <div className="text-xs font-semibold text-[#111315]">
                        {dish.caloriesKcal} kcal
                      </div>
                      <div className="text-xs text-[#B91C1C]">
                        NT$ {dish.priceNtd}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveFromTray(dish.id)}
                      aria-label={`從餐盤移除 ${dish.nameZh}`}
                      className="p-2 text-[#5A6270] hover:text-[#B91C1C] rounded-md hover:bg-[#F3F4F6] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 bg-[#F8F9FA] border border-[#ECEEF1] rounded-lg p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4 pb-4 border-b border-[#E2E5E9]">
                <div>
                  <p className="text-xs text-[#5A6270]">總計熱量</p>
                  <p className="text-2xl font-semibold font-mono text-[#111315] mt-0.5">
                    {totals.calories.toLocaleString('zh-TW')}
                  </p>
                  <p className="text-xs text-[#5A6270]">kcal（共 {selectedDishes.length} 道）</p>
                </div>
                <div>
                  <p className="text-xs text-[#5A6270]">預估花費</p>
                  <p className="text-2xl font-semibold font-mono text-[#B91C1C] mt-0.5">
                    NT$ {totals.priceNtd}
                  </p>
                  <p className="text-xs text-[#5A6270]">
                    新台幣總額
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#111315] mb-2 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B91C1C]" aria-hidden="true" />
                  <span>涵蓋推薦夜市</span>
                </p>
                <ul className="space-y-1 text-xs text-[#434A54]">
                  {totals.markets.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-[#5A6270] leading-relaxed">
                {totals.calories > 1600
                  ? '此組合總熱量較高，建議 2 至 3 位同行分食，能一次品嚐更多樣台灣小吃。'
                  : '熱量配置適中，適合規劃為一晚輕鬆的台灣夜市巡禮。'}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
