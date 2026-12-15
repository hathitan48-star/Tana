import React, { useMemo, useState } from 'react';
import {
  CATEGORY_COLORS,
  FoodCategory,
  NightMarketDish,
} from '../data/nightMarketFoods';
import { BarChart3, Check, MapPin, Plus, ScatterChart, Utensils } from 'lucide-react';

export type ChartMode = 'scatter' | 'bars';

interface CulinaryChartProps {
  dishes: NightMarketDish[];
  selectedDish: NightMarketDish | null;
  onSelectDish: (dish: NightMarketDish) => void;
  trayIds: string[];
  onToggleTray: (dishId: string) => void;
}

const CATEGORIES: FoodCategory[] = [
  '經典鹹食',
  '炸物碳烤',
  '麵線湯品',
  '甜品飲品',
];

function CategoryGlyph({
  category,
  x,
  y,
  r,
  fill,
  stroke,
  isSelected,
}: {
  category: FoodCategory;
  x: number;
  y: number;
  r: number;
  fill: string;
  stroke: string;
  isSelected: boolean;
}) {
  const strokeWidth = isSelected ? 2.5 : 1.5;
  if (category === '炸物碳烤') {
    const s = r * 1.45;
    return (
      <polygon
        points={`${x},${y - s} ${x + s},${y} ${x},${y + s} ${x - s},${y}`}
        fill={fill}
        stroke={isSelected ? '#111315' : stroke}
        strokeWidth={strokeWidth}
      />
    );
  }
  if (category === '麵線湯品') {
    const s = r * 1.5;
    return (
      <polygon
        points={`${x},${y - s} ${x + s * 0.9},${y + s * 0.75} ${x - s * 0.9},${y + s * 0.75}`}
        fill={fill}
        stroke={isSelected ? '#111315' : stroke}
        strokeWidth={strokeWidth}
      />
    );
  }
  if (category === '甜品飲品') {
    const s = r * 1.15;
    return (
      <rect
        x={x - s}
        y={y - s}
        width={s * 2}
        height={s * 2}
        rx={2}
        fill={fill}
        stroke={isSelected ? '#111315' : stroke}
        strokeWidth={strokeWidth}
      />
    );
  }
  return (
    <circle
      cx={x}
      cy={y}
      r={r * 1.2}
      fill={fill}
      stroke={isSelected ? '#111315' : stroke}
      strokeWidth={strokeWidth}
    />
  );
}

export const CulinaryChart: React.FC<CulinaryChartProps> = ({
  dishes,
  selectedDish,
  onSelectDish,
  trayIds,
  onToggleTray,
}) => {
  const [chartMode, setChartMode] = useState<ChartMode>('scatter');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [barMetric, setBarMetric] = useState<'both' | 'calories' | 'price'>('both');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const stats = useMemo(() => {
    if (dishes.length === 0) {
      return { avgCal: 410, avgPrice: 80 };
    }
    const avgCal = Math.round(
      dishes.reduce((sum, d) => sum + d.caloriesKcal, 0) / dishes.length
    );
    const avgPrice = Math.round(
      dishes.reduce((sum, d) => sum + d.priceNtd, 0) / dishes.length
    );
    return { avgCal, avgPrice };
  }, [dishes]);

  const activeDish = useMemo(() => {
    if (hoveredId) {
      return dishes.find((d) => d.id === hoveredId) ?? selectedDish ?? dishes[0] ?? null;
    }
    return selectedDish ?? dishes[0] ?? null;
  }, [hoveredId, selectedDish, dishes]);

  const svgWidth = 760;
  const svgHeight = 460;
  const pad = { top: 36, right: 32, bottom: 54, left: 68 };
  const plotW = svgWidth - pad.left - pad.right;
  const plotH = svgHeight - pad.top - pad.bottom;

  const minPrice = 20;
  const maxPrice = 175;
  const minCal = 180;
  const maxCal = 740;

  const scaleX = (price: number) =>
    pad.left + ((price - minPrice) / (maxPrice - minPrice)) * plotW;
  const scaleY = (cal: number) =>
    pad.top + plotH - ((cal - minCal) / (maxCal - minCal)) * plotH;

  const xTicks = [30, 60, 90, 120, 150, 170];
  const yTicks = [200, 300, 400, 500, 600, 700];

  const medianPriceX = scaleX(stats.avgPrice);
  const medianCalY = scaleY(stats.avgCal);

  return (
    <section id="bieu-do" className="scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium tracking-wider uppercase text-[#5A6270] mb-1.5">
            營養熱量與消費視覺化分析
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#111315] text-balance">
            熱量、價格與推薦地點互動圖表
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {chartMode === 'bars' && (
            <div
              className="inline-flex items-center p-1 bg-[#ECEEF1] rounded-lg border border-[#E2E5E9]"
              role="group"
              aria-label="選擇長條圖指標"
            >
              <button
                type="button"
                onClick={() => setBarMetric('both')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  barMetric === 'both'
                    ? 'bg-white text-[#111315] shadow-xs'
                    : 'text-[#5A6270] hover:text-[#111315]'
                }`}
              >
                雙項對照
              </button>
              <button
                type="button"
                onClick={() => setBarMetric('calories')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  barMetric === 'calories'
                    ? 'bg-white text-[#111315] shadow-xs'
                    : 'text-[#5A6270] hover:text-[#111315]'
                }`}
              >
                依熱量
              </button>
              <button
                type="button"
                onClick={() => setBarMetric('price')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  barMetric === 'price'
                    ? 'bg-white text-[#111315] shadow-xs'
                    : 'text-[#5A6270] hover:text-[#111315]'
                }`}
              >
                依價格
              </button>
            </div>
          )}

          <div
            className="inline-flex items-center p-1 bg-[#ECEEF1] rounded-lg border border-[#E2E5E9]"
            role="tablist"
            aria-label="圖表檢視模式"
          >
            <button
              type="button"
              role="tab"
              aria-selected={chartMode === 'scatter'}
              onClick={() => setChartMode('scatter')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                chartMode === 'scatter'
                  ? 'bg-white text-[#111315] shadow-xs'
                  : 'text-[#5A6270] hover:text-[#111315]'
              }`}
            >
              <ScatterChart className="w-3.5 h-3.5" aria-hidden="true" />
              <span>散佈圖（熱量 × 價格）</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={chartMode === 'bars'}
              onClick={() => setChartMode('bars')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                chartMode === 'bars'
                  ? 'bg-white text-[#111315] shadow-xs'
                  : 'text-[#5A6270] hover:text-[#111315]'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>橫向比較長條圖</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 bg-white border border-[#E2E5E9] rounded-xl p-5 md:p-6 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#ECEEF1]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#434A54]">
              {CATEGORIES.map((cat) => {
                const style = CATEGORY_COLORS[cat];
                return (
                  <div key={cat} className="inline-flex items-center gap-2">
                    <svg width="12" height="12" viewBox="-7 -7 14 14" aria-hidden="true">
                      <CategoryGlyph
                        category={cat}
                        x={0}
                        y={0}
                        r={4.2}
                        fill={style.fill}
                        stroke={style.stroke}
                        isSelected={false}
                      />
                    </svg>
                    <span>{cat}</span>
                  </div>
                );
              })}
            </div>
            <div className="text-xs text-[#5A6270] font-mono">
              顯示 {dishes.length} 道小吃
            </div>
          </div>

          {dishes.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-sm font-medium text-[#111315]">
                找不到符合目前篩選條件的夜市美食。
              </p>
              <p className="text-xs text-[#5A6270] mt-1">
                請清除搜尋關鍵字或重設夜市地點篩選。
              </p>
            </div>
          ) : chartMode === 'scatter' ? (
            <div className="relative mt-4">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-auto overflow-visible select-none"
                role="img"
                aria-label="台灣夜市小吃價格與熱量散佈圖"
              >
                <text
                  x={pad.left + 10}
                  y={pad.top + 16}
                  className="fill-[#8C94A0] text-[10px] font-medium"
                >
                  高熱量 · 銅板價
                </text>
                <text
                  x={svgWidth - pad.right - 10}
                  y={pad.top + 16}
                  textAnchor="end"
                  className="fill-[#8C94A0] text-[10px] font-medium"
                >
                  豐盛飽足 · 單價較高
                </text>
                <text
                  x={pad.left + 10}
                  y={svgHeight - pad.bottom - 10}
                  className="fill-[#0F766E] text-[10px] font-medium"
                >
                  輕盈低卡 · 實惠小點
                </text>
                <text
                  x={svgWidth - pad.right - 10}
                  y={svgHeight - pad.bottom - 10}
                  textAnchor="end"
                  className="fill-[#8C94A0] text-[10px] font-medium"
                >
                  清爽低卡 · 精緻海味
                </text>

                {yTicks.map((tick) => {
                  const y = scaleY(tick);
                  return (
                    <g key={`y-${tick}`}>
                      <line
                        x1={pad.left}
                        y1={y}
                        x2={svgWidth - pad.right}
                        y2={y}
                        stroke="#F0F2F5"
                        strokeWidth={1}
                      />
                      <text
                        x={pad.left - 10}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-[#5A6270] text-[11px] font-mono"
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}

                {xTicks.map((tick) => {
                  const x = scaleX(tick);
                  return (
                    <g key={`x-${tick}`}>
                      <line
                        x1={x}
                        y1={pad.top}
                        x2={x}
                        y2={svgHeight - pad.bottom}
                        stroke="#F0F2F5"
                        strokeWidth={1}
                      />
                      <text
                        x={x}
                        y={svgHeight - pad.bottom + 20}
                        textAnchor="middle"
                        className="fill-[#5A6270] text-[11px] font-mono"
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}

                <line
                  x1={medianPriceX}
                  y1={pad.top}
                  x2={medianPriceX}
                  y2={svgHeight - pad.bottom}
                  stroke="#CBD5E1"
                  strokeDasharray="4 4"
                  strokeWidth={1.25}
                />
                <line
                  x1={pad.left}
                  y1={medianCalY}
                  x2={svgWidth - pad.right}
                  y2={medianCalY}
                  stroke="#CBD5E1"
                  strokeDasharray="4 4"
                  strokeWidth={1.25}
                />
                <text
                  x={medianPriceX + 5}
                  y={svgHeight - pad.bottom - 6}
                  className="fill-[#64748B] text-[10px] font-mono"
                >
                  均價 {stats.avgPrice} NTD
                </text>
                <text
                  x={svgWidth - pad.right - 4}
                  y={medianCalY - 5}
                  textAnchor="end"
                  className="fill-[#64748B] text-[10px] font-mono"
                >
                  均熱量 {stats.avgCal} kcal
                </text>

                <line
                  x1={pad.left}
                  y1={pad.top}
                  x2={pad.left}
                  y2={svgHeight - pad.bottom}
                  stroke="#CBD5E1"
                  strokeWidth={1}
                />
                <line
                  x1={pad.left}
                  y1={svgHeight - pad.bottom}
                  x2={svgWidth - pad.right}
                  y2={svgHeight - pad.bottom}
                  stroke="#CBD5E1"
                  strokeWidth={1}
                />
                <text
                  x={pad.left + plotW / 2}
                  y={svgHeight - 10}
                  textAnchor="middle"
                  className="fill-[#434A54] text-[11px] font-medium"
                >
                  參考售價（新台幣 NTD）
                </text>
                <text
                  x={16}
                  y={pad.top + plotH / 2}
                  textAnchor="middle"
                  transform={`rotate(-90 16 ${pad.top + plotH / 2})`}
                  className="fill-[#434A54] text-[11px] font-medium"
                >
                  每份熱量（kcal）
                </text>

                {dishes.map((dish) => {
                  const cx = scaleX(dish.priceNtd);
                  const cy = scaleY(dish.caloriesKcal);
                  const colors = CATEGORY_COLORS[dish.category];
                  const isSelected = activeDish?.id === dish.id;
                  const isInTray = trayIds.includes(dish.id);

                  return (
                    <g
                      key={dish.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${dish.nameZh}：${dish.caloriesKcal} 大卡，新台幣 ${dish.priceNtd} 元，推薦地點 ${dish.marketName}`}
                      className="cursor-pointer focus:outline-none"
                      onMouseEnter={() => setHoveredId(dish.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => onSelectDish(dish)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectDish(dish);
                        }
                      }}
                    >
                      <circle cx={cx} cy={cy} r={16} fill="transparent" />

                      {isSelected && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={14}
                          fill={colors.fill}
                          fillOpacity={0.14}
                        />
                      )}

                      {isInTray && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={10.5}
                          fill="none"
                          stroke="#111315"
                          strokeWidth={1.25}
                          strokeDasharray="2 2"
                        />
                      )}

                      <CategoryGlyph
                        category={dish.category}
                        x={cx}
                        y={cy}
                        r={isSelected ? 7 : 5.5}
                        fill={colors.fill}
                        stroke={colors.stroke}
                        isSelected={isSelected}
                      />

                      <text
                        x={cx > svgWidth - 190 ? cx - 12 : cx + 11}
                        y={cy + 3.5}
                        textAnchor={cx > svgWidth - 190 ? 'end' : 'start'}
                        className={`text-[10.5px] transition-opacity ${
                          isSelected
                            ? 'fill-[#111315] font-semibold'
                            : 'fill-[#5A6270] font-normal opacity-80'
                        }`}
                      >
                        {dish.nameZh}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <p className="text-xs text-[#5A6270] mt-2">
                將滑鼠移至或點擊圖表上的任一座標點，即可於右側檢視推薦夜市攤位與熱量解析。
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
              {dishes.map((dish) => {
                const colors = CATEGORY_COLORS[dish.category];
                const calPct = Math.min(100, Math.round((dish.caloriesKcal / 720) * 100));
                const pricePct = Math.min(100, Math.round((dish.priceNtd / 170) * 100));
                const isSelected = activeDish?.id === dish.id;

                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => onSelectDish(dish)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#F8F9FA] border-[#111315]'
                        : 'bg-white border-[#ECEEF1] hover:border-[#CBD5E1]'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <div className="flex items-baseline gap-2 min-w-0">
                        <span className="text-sm font-semibold text-[#111315] truncate">
                          {dish.nameZh}
                        </span>
                        <span className="text-xs text-[#5A6270] shrink-0">
                          {dish.marketName} · {dish.city}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs font-mono shrink-0">
                        <span className="text-[#111315] font-medium">
                          {dish.caloriesKcal} kcal
                        </span>
                        <span className="text-[#5A6270]">·</span>
                        <span className="text-[#B91C1C] font-medium">
                          NT$ {dish.priceNtd}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      {(barMetric === 'both' || barMetric === 'calories') && (
                        <div className="flex items-center gap-2">
                          <span className="w-10 text-[11px] text-[#5A6270] shrink-0">
                            熱量
                          </span>
                          <div className="flex-1 h-2 bg-[#F1F3F5] rounded-sm overflow-hidden">
                            <div
                              className={`h-full ${colors.bar} rounded-sm`}
                              style={{ width: `${calPct}%` }}
                            />
                          </div>
                        </div>
                      )}
                      {(barMetric === 'both' || barMetric === 'price') && (
                        <div className="flex items-center gap-2">
                          <span className="w-10 text-[11px] text-[#5A6270] shrink-0">
                            價格
                          </span>
                          <div className="flex-1 h-2 bg-[#F1F3F5] rounded-sm overflow-hidden">
                            <div
                              className="h-full bg-[#111315]/75 rounded-sm"
                              style={{ width: `${pricePct}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <aside className="lg:col-span-4 bg-white border border-[#E2E5E9] rounded-xl overflow-hidden flex flex-col justify-between">
          {activeDish ? (
            <>
              <div>
                {activeDish.imageUrl && !failedImages[activeDish.id] ? (
                  <div className="relative aspect-[4/3] w-full bg-[#ECEEF1] overflow-hidden">
                    <img
                      src={activeDish.imageUrl}
                      alt={`${activeDish.nameZh} — ${activeDish.marketName}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [activeDish.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <p className="text-xs font-mono opacity-90">
                        {activeDish.pinyin}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="aspect-[4/3] w-full bg-[#F3F4F6] border-b border-[#E2E5E9] p-6 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-xs text-[#5A6270]">
                      <span>{activeDish.category}</span>
                      <span className="font-mono">{activeDish.city}</span>
                    </div>
                    <div>
                      <p className="font-display text-3xl text-[#111315] tracking-tight">
                        {activeDish.nameZh}
                      </p>
                      <p className="text-xs font-mono text-[#5A6270] mt-1">
                        {activeDish.pinyin}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#5A6270]">
                      <Utensils className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{activeDish.servingSize}</span>
                    </div>
                  </div>
                )}

                <div className="p-5 space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5A6270] mb-1">
                      <span className={CATEGORY_COLORS[activeDish.category].text}>
                        {activeDish.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeDish.servingSize}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#111315] leading-snug">
                      {activeDish.nameZh}
                    </h3>
                    <p className="text-sm text-[#434A54] leading-relaxed mt-2">
                      {activeDish.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 border-y border-[#ECEEF1] py-3 gap-4">
                    <div>
                      <p className="text-xs text-[#5A6270]">熱量估計</p>
                      <p className="text-xl font-semibold font-mono text-[#111315] mt-0.5">
                        {activeDish.caloriesKcal}{' '}
                        <span className="text-xs font-normal text-[#5A6270]">kcal</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5A6270]">參考售價</p>
                      <p className="text-xl font-semibold font-mono text-[#B91C1C] mt-0.5">
                        NT$ {activeDish.priceNtd}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111315]">
                      <MapPin className="w-3.5 h-3.5 text-[#B91C1C]" aria-hidden="true" />
                      <span>推薦地點</span>
                    </div>
                    <p className="text-sm font-medium text-[#111315]">
                      {activeDish.marketName}（{activeDish.city}）
                    </p>
                    <p className="text-xs text-[#5A6270] leading-relaxed">
                      {activeDish.stallLocation}
                    </p>
                  </div>

                  <p className="text-xs text-[#5A6270] bg-[#F8F9FA] p-3 rounded-lg border border-[#ECEEF1]">
                    <span className="font-medium text-[#111315]">飲食建議：</span>
                    {activeDish.calorieNote}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  type="button"
                  onClick={() => onToggleTray(activeDish.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    trayIds.includes(activeDish.id)
                      ? 'bg-[#0F766E] text-white hover:bg-[#115E59]'
                      : 'bg-[#111315] text-white hover:bg-[#272B30]'
                  }`}
                >
                  {trayIds.includes(activeDish.id) ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>已加入美食餐盤</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>加入美食餐盤</span>
                    </>
                  )}
                </button>
              </div>
            </>
          ) : (
            <div className="p-8 text-center text-sm text-[#5A6270]">
              請選擇任一道小吃以查看詳細資訊。
            </div>
          )}
        </aside>
      </div>
    </section>
  );
};
