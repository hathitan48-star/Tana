import React, { useEffect, useMemo, useState } from 'react';
import {
  FoodCategory,
  NIGHT_MARKETS,
  NIGHT_MARKET_DISHES,
  NightMarketDish,
  NightMarketId,
} from './data/nightMarketFoods';
import { CulinaryChart } from './components/CulinaryChart';
import { FoodDataTable, SortDir, SortField } from './components/FoodDataTable';
import { NightMarketGuide } from './components/NightMarketGuide';
import { TastingTraySection } from './components/TastingTrayDrawer';
import { Download, RotateCcw, Search } from 'lucide-react';

const HERO_IMAGE = '/src/assets/images/taiwan_night_market_hero_1796722462219.jpg';
const TRAY_STORAGE_KEY = 'taiwan_night_market_tray_v1';

const CATEGORY_OPTIONS: Array<FoodCategory | 'all'> = [
  'all',
  '經典鹹食',
  '炸物碳烤',
  '麵線湯品',
  '甜品飲品',
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory | 'all'>('all');
  const [selectedMarket, setSelectedMarket] = useState<NightMarketId | 'all'>('all');
  const [sortField, setSortField] = useState<SortField>('calories');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [selectedDish, setSelectedDish] = useState<NightMarketDish | null>(
    NIGHT_MARKET_DISHES[0]
  );
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const [trayIds, setTrayIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(TRAY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return ['banh-tieu-ho-tieu-binh', 'hau-chien-trung-o-a-jian', 'tra-sua-tran-chau-duong-den'];
  });

  useEffect(() => {
    try {
      localStorage.setItem(TRAY_STORAGE_KEY, JSON.stringify(trayIds));
    } catch {
      // Ignore storage write errors
    }
  }, [trayIds]);

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = NIGHT_MARKET_DISHES.filter((dish) => {
      if (selectedCategory !== 'all' && dish.category !== selectedCategory) {
        return false;
      }
      if (selectedMarket !== 'all' && dish.marketId !== selectedMarket) {
        return false;
      }
      if (!q) return true;
      return (
        dish.nameZh.toLowerCase().includes(q) ||
        dish.pinyin.toLowerCase().includes(q) ||
        dish.marketName.toLowerCase().includes(q) ||
        dish.city.toLowerCase().includes(q) ||
        dish.stallLocation.toLowerCase().includes(q)
      );
    });

    const sorted = [...list].sort((a, b) => {
      let cmp = 0;
      if (sortField === 'calories') {
        cmp = a.caloriesKcal - b.caloriesKcal;
      } else if (sortField === 'price') {
        cmp = a.priceNtd - b.priceNtd;
      } else {
        cmp = a.nameZh.localeCompare(b.nameZh, 'zh-Hant');
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });

    return sorted;
  }, [searchQuery, selectedCategory, selectedMarket, sortField, sortDir]);

  useEffect(() => {
    if (
      filteredDishes.length > 0 &&
      (!selectedDish || !filteredDishes.some((d) => d.id === selectedDish.id))
    ) {
      setSelectedDish(filteredDishes[0]);
    }
  }, [filteredDishes, selectedDish]);

  const handleSortChange = (field: SortField) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir(field === 'name' ? 'asc' : 'desc');
    }
  };

  const handleToggleTray = (dishId: string) => {
    setTrayIds((prev) =>
      prev.includes(dishId)
        ? prev.filter((id) => id !== dishId)
        : [...prev, dishId]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedMarket('all');
  };

  const handleExportCsv = () => {
    const headers = [
      '美食名稱',
      '拼音',
      '分類',
      '份量基準',
      '熱量 (kcal)',
      '參考價格 (NTD)',
      '推薦夜市',
      '所在城市',
      '攤位位置建議',
    ];
    const escapeCell = (val: string | number) =>
      `"${String(val).replace(/"/g, '""')}"`;

    const rows = filteredDishes.map((d) =>
      [
        d.nameZh,
        d.pinyin,
        d.category,
        d.servingSize,
        d.caloriesKcal,
        d.priceNtd,
        d.marketName,
        d.city,
        d.stallLocation,
      ]
        .map(escapeCell)
        .join(',')
    );

    const csvContent = '\uFEFF' + [headers.map(escapeCell).join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'taiwan-night-market-food-chart.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedMarket !== 'all';

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F8] text-[#111315]">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-[#E2E5E9]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#111315] whitespace-nowrap shrink-0"
          >
            台灣夜市美食
          </a>

          <nav
            aria-label="主要導覽"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#434A54]"
          >
            <a
              href="#bieu-do"
              className="hover:text-[#111315] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              互動圖表
            </a>
            <a
              href="#bang-du-lieu"
              className="hover:text-[#111315] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              美食總表
            </a>
            <a
              href="#cho-dem"
              className="hover:text-[#111315] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              推薦夜市
            </a>
            <a
              href="#khay-an"
              className="hover:text-[#111315] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              美食餐盤（{trayIds.length}）
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>匯出 CSV</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-14">
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <p className="text-xs font-medium tracking-wider uppercase text-[#B91C1C] mb-3">
                台灣在地飲食數據圖鑑
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#111315] leading-[1.15] text-balance">
                台灣夜市美食圖表
              </h1>
              <p className="text-base text-[#434A54] leading-relaxed mt-4 max-w-xl">
                整合 16 道台灣經典夜市小吃的名稱、每份熱量（kcal）、參考售價（新台幣 NTD）與推薦夜市攤位，涵蓋台北、台中、高雄與台南人氣夜市。
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-7">
                <a
                  href="#bieu-do"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#111315] hover:bg-[#272B30] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  瀏覽熱量價格圖表
                </a>
                <a
                  href="#bang-du-lieu"
                  className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-[#111315] hover:text-[#B91C1C] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  查看完整明細表
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[260px] lg:min-h-[340px] rounded-xl overflow-hidden border border-[#E2E5E9] bg-[#1C1F24]">
                {!heroImgFailed ? (
                  <>
                    <img
                      src={HERO_IMAGE}
                      alt="台灣傳統夜市街景，紅燈籠高掛與熱氣騰騰的小吃攤位"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 text-white flex flex-wrap items-end justify-between gap-2">
                      <div>
                        <p className="text-xs font-mono opacity-85">
                          士林 · 饒河街 · 寧夏 · 逢甲 · 六合 · 花園夜市
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full p-8 flex flex-col justify-between text-white bg-gradient-to-br from-[#1C1F24] to-[#2B1D1D]">
                    <p className="text-xs font-mono uppercase tracking-widest text-white/70">
                      Taiwan Night Market Index
                    </p>
                    <p className="font-display text-3xl">
                      台灣夜市美食圖表
                    </p>
                    <p className="text-sm text-white/80">
                      16 道經典小吃 · 熱量、售價與推薦攤位總覽
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-[#E2E5E9] rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-[#ECEEF1]">
            <div className="p-5">
              <p className="text-xs text-[#5A6270]">收錄小吃數量</p>
              <p className="text-2xl font-semibold font-mono text-[#111315] mt-1">
                {NIGHT_MARKET_DISHES.length} 道
              </p>
              <p className="text-xs text-[#5A6270] mt-1">涵蓋 4 大風味分類</p>
            </div>
            <div className="p-5">
              <p className="text-xs text-[#5A6270]">熱量分佈區間</p>
              <p className="text-2xl font-semibold font-mono text-[#111315] mt-1">
                245 – 685 <span className="text-sm font-normal">kcal</span>
              </p>
              <p className="text-xs text-[#5A6270] mt-1">平均每份約 415 kcal</p>
            </div>
            <div className="p-5">
              <p className="text-xs text-[#5A6270]">常見售價區間</p>
              <p className="text-2xl font-semibold font-mono text-[#B91C1C] mt-1">
                NT$ 35 – 160
              </p>
              <p className="text-xs text-[#5A6270] mt-1">銅板價即可輕鬆品嚐</p>
            </div>
            <div className="p-5">
              <p className="text-xs text-[#5A6270]">涵蓋夜市地點</p>
              <p className="text-2xl font-semibold font-mono text-[#111315] mt-1">
                6 大夜市
              </p>
              <p className="text-xs text-[#5A6270] mt-1">台北、台中、高雄、台南</p>
            </div>
          </div>
        </section>

        <section
          aria-label="小吃篩選列"
          className="bg-white border border-[#E2E5E9] rounded-xl p-4 md:p-5 space-y-4"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#5A6270] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜尋美食名稱、夜市名稱或城市..."
                aria-label="搜尋夜市小吃或地點"
                className="w-full pl-10 pr-4 py-2 text-sm bg-[#F8F9FA] border border-[#E2E5E9] rounded-lg text-[#111315] placeholder:text-[#8C94A0] focus:outline-none focus:border-[#111315]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="market-filter" className="text-xs font-medium text-[#5A6270]">
                推薦夜市：
              </label>
              <select
                id="market-filter"
                value={selectedMarket}
                onChange={(e) =>
                  setSelectedMarket(e.target.value as NightMarketId | 'all')
                }
                className="px-3 py-2 text-sm bg-[#F8F9FA] border border-[#E2E5E9] rounded-lg text-[#111315] focus:outline-none focus:border-[#111315] cursor-pointer"
              >
                <option value="all">全部 6 大夜市</option>
                {NIGHT_MARKETS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}（{m.city}）
                  </option>
                ))}
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#B91C1C] hover:bg-[#FEF2F2] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>重設條件</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#ECEEF1]">
            <span className="text-xs font-medium text-[#5A6270] mr-2 py-1">
              分類篩選：
            </span>
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="依美食分類篩選"
            >
              {CATEGORY_OPTIONS.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#111315] text-white'
                        : 'bg-[#F3F4F6] text-[#434A54] hover:bg-[#E5E7EB] hover:text-[#111315]'
                    }`}
                  >
                    {cat === 'all' ? '全部分類' : cat}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <CulinaryChart
          dishes={filteredDishes}
          selectedDish={selectedDish}
          onSelectDish={setSelectedDish}
          trayIds={trayIds}
          onToggleTray={handleToggleTray}
        />

        <FoodDataTable
          dishes={filteredDishes}
          selectedDishId={selectedDish?.id ?? null}
          onSelectDish={setSelectedDish}
          trayIds={trayIds}
          onToggleTray={handleToggleTray}
          sortField={sortField}
          sortDir={sortDir}
          onSortChange={handleSortChange}
        />

        <NightMarketGuide
          activeMarket={selectedMarket}
          onSelectMarket={setSelectedMarket}
        />

        <TastingTraySection
          trayIds={trayIds}
          onRemoveFromTray={handleToggleTray}
          onClearTray={() => setTrayIds([])}
          onSelectDish={setSelectedDish}
        />
      </main>

      <footer className="border-t border-[#E2E5E9] bg-white mt-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5A6270]">
          <p>
            台灣夜市美食圖表 · 熱量數值依一般夜市單份標準份量估算，實際依各攤位烹調與調味略有差異。
          </p>
          <p className="font-mono">
            參考售價單位：新台幣（NTD）
          </p>
        </div>
      </footer>
    </div>
  );
}
