import React from 'react';
import {
  CATEGORY_COLORS,
  NightMarketDish,
} from '../data/nightMarketFoods';
import { ArrowDown, ArrowUp, Check, Plus } from 'lucide-react';

export type SortField = 'calories' | 'price' | 'name';
export type SortDir = 'asc' | 'desc';

interface FoodDataTableProps {
  dishes: NightMarketDish[];
  selectedDishId: string | null;
  onSelectDish: (dish: NightMarketDish) => void;
  trayIds: string[];
  onToggleTray: (dishId: string) => void;
  sortField: SortField;
  sortDir: SortDir;
  onSortChange: (field: SortField) => void;
}

export const FoodDataTable: React.FC<FoodDataTableProps> = ({
  dishes,
  selectedDishId,
  onSelectDish,
  trayIds,
  onToggleTray,
  sortField,
  sortDir,
  onSortChange,
}) => {
  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) return null;
    return sortDir === 'asc' ? (
      <ArrowUp className="w-3.5 h-3.5 inline ml-1" aria-hidden="true" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 inline ml-1" aria-hidden="true" />
    );
  };

  return (
    <section id="bang-du-lieu" className="scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-xs font-medium tracking-wider uppercase text-[#5A6270] mb-1.5">
            完整明細清單
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#111315] text-balance">
            小吃名稱、熱量、價格與推薦地點總表
          </h2>
        </div>
        <p className="text-xs text-[#5A6270] font-mono">
          貨幣單位：新台幣（NTD）
        </p>
      </div>

      <div className="bg-white border border-[#E2E5E9] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E5E9] bg-[#F8F9FA] text-xs font-semibold text-[#434A54]">
                <th className="py-3.5 px-4">
                  <button
                    type="button"
                    onClick={() => onSortChange('name')}
                    className="inline-flex items-center hover:text-[#111315] cursor-pointer whitespace-nowrap"
                  >
                    美食名稱 {renderSortIcon('name')}
                  </button>
                </th>
                <th className="py-3.5 px-4 whitespace-nowrap">分類</th>
                <th className="py-3.5 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => onSortChange('calories')}
                    className="inline-flex items-center justify-end hover:text-[#111315] cursor-pointer whitespace-nowrap"
                  >
                    熱量（kcal）{renderSortIcon('calories')}
                  </button>
                </th>
                <th className="py-3.5 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => onSortChange('price')}
                    className="inline-flex items-center justify-end hover:text-[#111315] cursor-pointer whitespace-nowrap"
                  >
                    參考價格 {renderSortIcon('price')}
                  </button>
                </th>
                <th className="py-3.5 px-4">推薦夜市與攤位位置</th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">餐盤規劃</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEEF1] text-sm">
              {dishes.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 px-4 text-center text-[#5A6270]">
                    沒有符合目前搜尋或篩選條件的小吃資料。
                  </td>
                </tr>
              ) : (
                dishes.map((dish) => {
                  const isSelected = dish.id === selectedDishId;
                  const isInTray = trayIds.includes(dish.id);
                  const calPercent = Math.min(
                    100,
                    Math.round((dish.caloriesKcal / 720) * 100)
                  );
                  const categoryColor = CATEGORY_COLORS[dish.category];

                  return (
                    <tr
                      key={dish.id}
                      onClick={() => onSelectDish(dish)}
                      className={`transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#F8FAFC]' : 'hover:bg-[#FAFBFD]'
                      }`}
                    >
                      <td className="py-3.5 px-4 align-top">
                        <div className="font-semibold text-[#111315]">
                          {dish.nameZh}
                        </div>
                        <div className="text-xs text-[#5A6270] mt-0.5">
                          {dish.pinyin} · {dish.servingSize}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top whitespace-nowrap">
                        <span className={`text-xs font-medium ${categoryColor.text}`}>
                          {dish.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                        <div className="font-mono font-semibold text-[#111315]">
                          {dish.caloriesKcal} kcal
                        </div>
                        <div className="w-24 h-1.5 bg-[#ECEEF1] rounded-sm overflow-hidden ml-auto mt-1.5">
                          <div
                            className={`h-full ${categoryColor.bar}`}
                            style={{ width: `${calPercent}%` }}
                          />
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                        <div className="font-mono font-semibold text-[#B91C1C]">
                          NT$ {dish.priceNtd}
                        </div>
                        <div className="text-xs text-[#5A6270] mt-0.5">
                          新台幣
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top max-w-xs">
                        <div className="font-medium text-[#111315]">
                          {dish.marketName}{' '}
                          <span className="text-[#5A6270] font-normal">
                            （{dish.city}）
                          </span>
                        </div>
                        <div className="text-xs text-[#5A6270] mt-0.5 line-clamp-2">
                          {dish.stallLocation}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleTray(dish.id);
                          }}
                          className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            isInTray
                              ? 'bg-[#0F766E] border-[#0F766E] text-white hover:bg-[#115E59]'
                              : 'bg-white border-[#D1D5DB] text-[#111315] hover:bg-[#F3F4F6]'
                          }`}
                        >
                          {isInTray ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>已選</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>加入</span>
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
