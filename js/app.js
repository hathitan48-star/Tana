'use strict';

(function () {
  var FAVORITES_KEY = 'vn_cuisine_favorites_v1';
  var data = window.VIETNAM_CUISINE_DATA || { regions: [], dishes: [] };

  var state = {
    route: 'explore',
    selectedDishId: null,
    searchQuery: '',
    regionFilter: 'all',
    categoryFilter: 'all',
    sortBy: 'name',
    chartMetric: 'both',
    favorites: loadFavorites(),
  };

  function loadFavorites() {
    try {
      var raw = localStorage.getItem(FAVORITES_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      // Ignore storage errors
    }
    return ['pho-bo', 'banh-mi', 'ca-phe-sua-da'];
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(state.favorites));
    } catch (e) {
      // Ignore storage errors
    }
    updateHeaderFavCount();
  }

  function updateHeaderFavCount() {
    var countEl = document.getElementById('nav-fav-count');
    if (countEl) {
      countEl.textContent = String(state.favorites.length);
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatVnd(amount) {
    return Number(amount).toLocaleString('zh-TW') + ' ₫';
  }

  function isFavorite(dishId) {
    return state.favorites.indexOf(dishId) !== -1;
  }

  function toggleFavorite(dishId) {
    var idx = state.favorites.indexOf(dishId);
    if (idx === -1) {
      state.favorites.push(dishId);
    } else {
      state.favorites.splice(idx, 1);
    }
    saveFavorites();
    render();
  }

  function parseHash() {
    var hash = window.location.hash || '#/explore';
    if (hash.indexOf('#/dish/') === 0) {
      var dishId = decodeURIComponent(hash.slice(7));
      var exists = data.dishes.some(function (d) {
        return d.id === dishId;
      });
      if (exists) {
        state.route = 'dish';
        state.selectedDishId = dishId;
        return;
      }
    }
    if (hash === '#/regions') {
      state.route = 'regions';
      return;
    }
    if (hash === '#/chart') {
      state.route = 'chart';
      return;
    }
    if (hash === '#/favorites') {
      state.route = 'favorites';
      return;
    }
    state.route = 'explore';
  }

  function navigateTo(hash) {
    if (window.location.hash === hash) {
      parseHash();
      render();
    } else {
      window.location.hash = hash;
    }
  }

  function getFilteredDishes(onlyFavorites) {
    var q = state.searchQuery.trim().toLowerCase();
    var list = data.dishes.filter(function (dish) {
      if (onlyFavorites && !isFavorite(dish.id)) return false;
      if (state.regionFilter !== 'all' && dish.region !== state.regionFilter) return false;
      if (state.categoryFilter !== 'all' && dish.category !== state.categoryFilter) return false;
      if (!q) return true;
      var haystack = [
        dish.nameZh,
        dish.nameVi,
        dish.city,
        dish.region,
        dish.category,
        dish.summary,
        dish.recommendedSpots,
        dish.ingredients.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    list.sort(function (a, b) {
      if (state.sortBy === 'calories-desc') return b.calories - a.calories;
      if (state.sortBy === 'calories-asc') return a.calories - b.calories;
      if (state.sortBy === 'price-asc') return a.priceVnd - b.priceVnd;
      if (state.sortBy === 'price-desc') return b.priceVnd - a.priceVnd;
      return a.nameZh.localeCompare(b.nameZh, 'zh-Hant');
    });

    return list;
  }

  function updateActiveNav() {
    var navLinks = document.querySelectorAll('.nav-link[data-route]');
    navLinks.forEach(function (link) {
      var targetRoute = link.getAttribute('data-route');
      var isActive =
        state.route === targetRoute ||
        (state.route === 'dish' && targetRoute === 'explore');
      if (isActive) {
        link.classList.add('is-active');
      } else {
        link.classList.remove('is-active');
      }
    });
  }

  function renderDishCard(dish) {
    var saved = isFavorite(dish.id);
    return (
      '<article class="dish-card">' +
      '<div class="dish-thumb-wrap" data-open-dish="' + escapeHtml(dish.id) + '" role="button" tabindex="0" aria-label="檢視 ' + escapeHtml(dish.nameZh) + ' 詳細資料">' +
      '<img src="' + escapeHtml(dish.image) + '" alt="' + escapeHtml(dish.nameZh + '（' + dish.nameVi + '）') + '" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';" />' +
      '<div class="dish-thumb-fallback">' +
      '<span class="kicker">' + escapeHtml(dish.region + ' · ' + dish.city) + '</span>' +
      '<strong class="dish-title">' + escapeHtml(dish.nameZh) + '</strong>' +
      '<span class="dish-vi-name">' + escapeHtml(dish.nameVi) + '</span>' +
      '</div>' +
      '</div>' +
      '<div class="dish-body">' +
      '<div class="dish-meta-line">' +
      '<span class="dish-meta-region">' + escapeHtml(dish.region) + '</span>' +
      '<span aria-hidden="true">·</span>' +
      '<span>' + escapeHtml(dish.city) + '</span>' +
      '<span aria-hidden="true">·</span>' +
      '<span>' + escapeHtml(dish.category) + '</span>' +
      '</div>' +
      '<button type="button" class="dish-title-btn" data-open-dish="' + escapeHtml(dish.id) + '">' +
      '<h3 class="dish-title">' + escapeHtml(dish.nameZh) + '</h3>' +
      '</button>' +
      '<p class="dish-vi-name">' + escapeHtml(dish.nameVi) + '</p>' +
      '<p class="dish-summary">' + escapeHtml(dish.summary) + '</p>' +
      '</div>' +
      '<div class="dish-footer">' +
      '<div class="dish-metrics mono-num">' +
      '<span class="metric-cal">' + escapeHtml(dish.calories) + ' kcal</span>' +
      '<span aria-hidden="true">·</span>' +
      '<span class="metric-price">NT$ ' + escapeHtml(dish.priceTwd) + '</span>' +
      '</div>' +
      '<div class="card-actions">' +
      '<button type="button" class="btn-text-action" data-open-dish="' + escapeHtml(dish.id) + '">詳情</button>' +
      '<button type="button" class="btn-text-action ' + (saved ? 'is-saved' : '') + '" data-toggle-fav="' + escapeHtml(dish.id) + '">' +
      (saved ? '已收藏' : '收藏') +
      '</button>' +
      '</div>' +
      '</div>' +
      '</article>'
    );
  }

  function renderFilterPanel(resultCount, onlyFavorites) {
    var categories = ['all', '湯粉麵食', '米食煎餅', '街頭小食', '飲品甜品'];
    var regions = ['all', '北越', '中越', '南越'];

    var categoryTabs = categories
      .map(function (cat) {
        var label = cat === 'all' ? '全部分類' : cat;
        var active = state.categoryFilter === cat ? 'is-active' : '';
        return (
          '<button type="button" class="tab-btn ' + active + '" data-cat-filter="' + escapeHtml(cat) + '">' +
          escapeHtml(label) +
          '</button>'
        );
      })
      .join('');

    var regionOptions = regions
      .map(function (reg) {
        var label = reg === 'all' ? '全部地區（北中南越）' : reg;
        var selected = state.regionFilter === reg ? 'selected' : '';
        return '<option value="' + escapeHtml(reg) + '" ' + selected + '>' + escapeHtml(label) + '</option>';
      })
      .join('');

    var sortOptions = [
      { value: 'name', label: '依名稱筆畫' },
      { value: 'calories-asc', label: '熱量：由低到高' },
      { value: 'calories-desc', label: '熱量：由高到低' },
      { value: 'price-asc', label: '價格：由低到高' },
      { value: 'price-desc', label: '價格：由高到低' },
    ]
      .map(function (opt) {
        var selected = state.sortBy === opt.value ? 'selected' : '';
        return '<option value="' + opt.value + '" ' + selected + '>' + opt.label + '</option>';
      })
      .join('');

    var hasFilter =
      state.searchQuery.trim() !== '' ||
      state.regionFilter !== 'all' ||
      state.categoryFilter !== 'all';

    return (
      '<section class="filter-panel" aria-label="美食搜尋與篩選">' +
      '<div class="filter-top-row">' +
      '<div class="search-box">' +
      '<input id="search-input" class="search-input" type="search" placeholder="搜尋菜名、越南文、城市或關鍵食材..." value="' +
      escapeHtml(state.searchQuery) +
      '" aria-label="搜尋越南美食" />' +
      '</div>' +
      '<div class="select-group">' +
      '<label for="region-select" class="select-label">地區：</label>' +
      '<select id="region-select" class="select-control">' + regionOptions + '</select>' +
      '<label for="sort-select" class="select-label">排序：</label>' +
      '<select id="sort-select" class="select-control">' + sortOptions + '</select>' +
      (hasFilter
        ? '<button type="button" id="btn-reset-filters" class="btn-text-action">重設條件</button>'
        : '') +
      '</div>' +
      '</div>' +
      '<div class="filter-tabs-row">' +
      '<div class="segmented-group" role="group" aria-label="依料理類型篩選">' +
      categoryTabs +
      '</div>' +
      '<div class="result-count mono-num">' +
      (onlyFavorites ? '已收藏篩選結果：' : '共顯示 ') +
      resultCount +
      ' 道料理' +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  function renderExploreView() {
    var dishes = getFilteredDishes(false);
    var cardsHtml =
      dishes.length > 0
        ? '<section class="dish-grid" aria-label="越南美食清單">' +
          dishes.map(renderDishCard).join('') +
          '</section>'
        : '<div class="empty-state">' +
          '<h3>找不到符合條件的越南料理</h3>' +
          '<p>請嘗試更換搜尋關鍵字，或重設地區與分類篩選條件。</p>' +
          '<button type="button" id="btn-empty-reset" class="btn-primary">顯示全部料理</button>' +
          '</div>';

    return (
      '<section aria-label="網站簡介與重點數據">' +
      '<div class="hero-split">' +
      '<div class="hero-copy">' +
      '<p class="kicker">純靜態單頁式資料庫 · 北越 · 中越 · 南越</p>' +
      '<h1 class="hero-title">探索越南美食的文化脈絡與風味圖鑑</h1>' +
      '<p class="hero-subtitle">彙整 12 道橫跨河內、順化、會安與胡志明市的代表性越南料理，完整呈現中文與越文名稱、關鍵食材、道地品嚐禮儀、熱量估計與參考售價。</p>' +
      '<div class="hero-actions">' +
      '<button type="button" class="btn-primary" data-go-route="#/chart">檢視熱量與價格圖表</button>' +
      '<button type="button" class="btn-secondary" data-go-route="#/regions">瀏覽北中南越地區特色</button>' +
      '</div>' +
      '</div>' +
      '<div class="hero-media">' +
      '<img src="./images/pho-bo.jpg" alt="河內傳統牛肉河粉與新鮮香草佐料" />' +
      '<div class="hero-media-scrim">' +
      '<p class="hero-caption-title">河內牛肉河粉 Phở Bò Hà Nội</p>' +
      '<p class="hero-caption-meta">430 kcal · 約 NT$ 82（65,000 ₫）· 北越經典湯麵</p>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="kpi-strip">' +
      '<div class="kpi-cell">' +
      '<p class="kpi-label">資料庫收錄料理</p>' +
      '<p class="kpi-value">12 道</p>' +
      '<p class="kpi-note">含 6 張寫實攝影與 6 幅向量插畫</p>' +
      '</div>' +
      '<div class="kpi-cell">' +
      '<p class="kpi-label">涵蓋地理區域</p>' +
      '<p class="kpi-value">3 大區</p>' +
      '<p class="kpi-note">北越・中越・南越風味分明</p>' +
      '</div>' +
      '<div class="kpi-cell">' +
      '<p class="kpi-label">熱量分佈區間</p>' +
      '<p class="kpi-value">195–690 kcal</p>' +
      '<p class="kpi-note">從輕食生春捲到飽足烤排骨飯</p>' +
      '</div>' +
      '<div class="kpi-cell">' +
      '<p class="kpi-label">越南當地均價</p>' +
      '<p class="kpi-value">NT$ 32–190</p>' +
      '<p class="kpi-note">約 25,000 – 150,000 越南盾</p>' +
      '</div>' +
      '</div>' +
      '</section>' +
      renderFilterPanel(dishes.length, false) +
      cardsHtml
    );
  }

  function renderRegionsView() {
    var cardsHtml = data.regions
      .map(function (region) {
        var regionDishes = data.dishes.filter(function (d) {
          return d.region === region.id;
        });
        var links = regionDishes
          .map(function (d) {
            return (
              '<li>' +
              '<a href="#/dish/' + escapeHtml(d.id) + '" class="region-dish-link">' +
              '<span>' + escapeHtml(d.nameZh) + ' <span class="dish-vi-name">(' + escapeHtml(d.nameVi) + ')</span></span>' +
              '<span class="mono-num">NT$ ' + escapeHtml(d.priceTwd) + '</span>' +
              '</a>' +
              '</li>'
            );
          })
          .join('');

        return (
          '<article class="region-card">' +
          '<div>' +
          '<p class="kicker">' + escapeHtml(region.cities) + '</p>' +
          '<h3>' + escapeHtml(region.name) + '</h3>' +
          '<p>' + escapeHtml(region.summary) + '</p>' +
          '<p class="dish-vi-name" style="margin-top:10px;">風味核心：' + escapeHtml(region.signatureFlavor) + '</p>' +
          '</div>' +
          '<ul class="region-dish-links">' + links + '</ul>' +
          '</article>'
        );
      })
      .join('');

    return (
      '<section>' +
      '<div class="section-header">' +
      '<p class="kicker">地理與風土對照</p>' +
      '<h1 class="section-title">北越、中越與南越飲食文化地圖</h1>' +
      '<p class="section-desc">越南地形狹長，從北部的紅河三角洲到南部的湄公河平原，氣候與歷史背景塑造出截然不同的湯頭、香料與調味偏好。點擊任一料理名稱即可進入單頁詳情。</p>' +
      '</div>' +
      '<div class="regions-grid">' + cardsHtml + '</div>' +
      '</section>'
    );
  }

  function renderChartView() {
    var sorted = data.dishes.slice().sort(function (a, b) {
      if (state.chartMetric === 'price') return b.priceTwd - a.priceTwd;
      return b.calories - a.calories;
    });

    var maxCal = 720;
    var maxPrice = 200;

    var barsHtml = sorted
      .map(function (dish) {
        var calPct = Math.min(100, Math.round((dish.calories / maxCal) * 100));
        var pricePct = Math.min(100, Math.round((dish.priceTwd / maxPrice) * 100));

        return (
          '<div class="chart-bar-row" data-open-dish="' + escapeHtml(dish.id) + '" role="button" tabindex="0">' +
          '<div>' +
          '<div class="chart-bar-name">' + escapeHtml(dish.nameZh) + '</div>' +
          '<div class="chart-bar-sub">' + escapeHtml(dish.region + ' · ' + dish.category) + '</div>' +
          '</div>' +
          '<div class="chart-track-stack">' +
          (state.chartMetric !== 'price'
            ? '<div class="chart-track" title="熱量 ' + dish.calories + ' kcal"><div class="chart-fill-cal" style="width:' + calPct + '%"></div></div>'
            : '') +
          (state.chartMetric !== 'calories'
            ? '<div class="chart-track" title="約合台幣 NT$ ' + dish.priceTwd + '"><div class="chart-fill-price" style="width:' + pricePct + '%"></div></div>'
            : '') +
          '</div>' +
          '<div class="chart-values mono-num">' +
          '<div><strong>' + escapeHtml(dish.calories) + ' kcal</strong></div>' +
          '<div style="color:var(--accent-amber);">NT$ ' + escapeHtml(dish.priceTwd) + ' · ' + formatVnd(dish.priceVnd) + '</div>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    var rowsHtml = sorted
      .map(function (dish) {
        return (
          '<tr data-open-dish="' + escapeHtml(dish.id) + '">' +
          '<td><strong>' + escapeHtml(dish.nameZh) + '</strong><br><span class="dish-vi-name">' + escapeHtml(dish.nameVi) + '</span></td>' +
          '<td>' + escapeHtml(dish.region + ' · ' + dish.city) + '</td>' +
          '<td>' + escapeHtml(dish.category) + '</td>' +
          '<td class="num-col mono-num">' + escapeHtml(dish.calories) + ' kcal</td>' +
          '<td class="num-col mono-num">' + formatVnd(dish.priceVnd) + '</td>' +
          '<td class="num-col mono-num">NT$ ' + escapeHtml(dish.priceTwd) + '</td>' +
          '<td>' + escapeHtml(dish.recommendedSpots) + '</td>' +
          '</tr>'
        );
      })
      .join('');

    return (
      '<section>' +
      '<div class="section-header">' +
      '<p class="kicker">量化比較</p>' +
      '<h1 class="section-title">越南料理熱量與參考售價對照表</h1>' +
      '<p class="section-desc">透過視覺化長條圖與結構化數據表快速比較 12 道越南美食的能量密度與當地售價，點擊任一列即可開啟完整料理檔案。</p>' +
      '</div>' +
      '<div class="chart-surface">' +
      '<div class="chart-controls">' +
      '<div class="segmented-group" role="group" aria-label="圖表比較指標">' +
      '<button type="button" class="tab-btn ' + (state.chartMetric === 'both' ? 'is-active' : '') + '" data-chart-metric="both">雙指標對照</button>' +
      '<button type="button" class="tab-btn ' + (state.chartMetric === 'calories' ? 'is-active' : '') + '" data-chart-metric="calories">熱量排行（kcal）</button>' +
      '<button type="button" class="tab-btn ' + (state.chartMetric === 'price' ? 'is-active' : '') + '" data-chart-metric="price">售價排行（NTD）</button>' +
      '</div>' +
      '<div class="dish-meta-line" style="margin:0;">' +
      '<span style="color:var(--accent-jade);font-weight:600;">綠色條：熱量（kcal）</span>' +
      '<span aria-hidden="true">·</span>' +
      '<span style="color:var(--accent-amber);font-weight:600;">琥珀條：新台幣估價（NTD）</span>' +
      '</div>' +
      '</div>' +
      '<div class="chart-bars-list">' + barsHtml + '</div>' +
      '</div>' +
      '<div class="table-wrap">' +
      '<table class="data-table">' +
      '<thead><tr>' +
      '<th>料理名稱</th><th>地區與城市</th><th>分類</th><th class="num-col">熱量</th><th class="num-col">越南當地售價</th><th class="num-col">約合台幣</th><th>推薦名店地點</th>' +
      '</tr></thead>' +
      '<tbody>' + rowsHtml + '</tbody>' +
      '</table>' +
      '</div>' +
      '</section>'
    );
  }

  function renderFavoritesView() {
    var dishes = getFilteredDishes(true);
    var totalCalories = dishes.reduce(function (sum, d) {
      return sum + d.calories;
    }, 0);
    var totalTwd = dishes.reduce(function (sum, d) {
      return sum + d.priceTwd;
    }, 0);

    var contentHtml =
      dishes.length > 0
        ? '<section class="dish-grid">' + dishes.map(renderDishCard).join('') + '</section>'
        : '<div class="empty-state">' +
          '<h3>您的收藏清單目前是空的</h3>' +
          '<p>回到美食總覽點擊「收藏」，即可建立個人的越南必吃美食清單（資料自動儲存於瀏覽器）。</p>' +
          '<button type="button" class="btn-primary" data-go-route="#/explore">瀏覽越南美食總覽</button>' +
          '</div>';

    return (
      '<section>' +
      '<div class="section-header" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;">' +
      '<div>' +
      '<p class="kicker">個人化美食筆記</p>' +
      '<h1 class="section-title">我的越南必吃收藏清單</h1>' +
      '<p class="section-desc">目前收藏 <span class="mono-num">' + state.favorites.length + '</span> 道料理，合計熱量 <span class="mono-num">' + totalCalories.toLocaleString('zh-TW') + ' kcal</span>、預估花費 <span class="mono-num">NT$ ' + totalTwd + '</span>。</p>' +
      '</div>' +
      (state.favorites.length > 0
        ? '<button type="button" id="btn-clear-favs" class="btn-secondary">清空收藏</button>'
        : '') +
      '</div>' +
      contentHtml +
      '</section>'
    );
  }

  function renderDishDetailView() {
    var dish = data.dishes.find(function (d) {
      return d.id === state.selectedDishId;
    });

    if (!dish) {
      return (
        '<div class="empty-state">' +
        '<h3>找不到該道料理資料</h3>' +
        '<p>請返回美食總覽重新選擇。</p>' +
        '<button type="button" class="btn-primary" data-go-route="#/explore">返回美食總覽</button>' +
        '</div>'
      );
    }

    var saved = isFavorite(dish.id);
    var ingredientsHtml = dish.ingredients
      .map(function (ing) {
        return '<li>' + escapeHtml(ing) + '</li>';
      })
      .join('');

    return (
      '<section>' +
      '<div class="detail-back-row">' +
      '<button type="button" class="btn-secondary" data-go-route="#/explore">← 返回美食總覽</button>' +
      '</div>' +
      '<article class="detail-card">' +
      '<div class="detail-image-col">' +
      '<img src="' + escapeHtml(dish.image) + '" alt="' + escapeHtml(dish.nameZh + '（' + dish.nameVi + '）') + '" />' +
      '</div>' +
      '<div class="detail-info-col">' +
      '<div>' +
      '<div class="dish-meta-line">' +
      '<span class="dish-meta-region">' + escapeHtml(dish.region) + '</span>' +
      '<span aria-hidden="true">·</span>' +
      '<span>' + escapeHtml(dish.city) + '</span>' +
      '<span aria-hidden="true">·</span>' +
      '<span>' + escapeHtml(dish.category) + '</span>' +
      '</div>' +
      '<h1 class="detail-heading">' + escapeHtml(dish.nameZh) + '</h1>' +
      '<p class="dish-vi-name">' + escapeHtml(dish.nameVi) + '</p>' +
      '<dl class="detail-dl">' +
      '<div class="detail-dl-item"><dt>預估熱量</dt><dd class="mono-num">' + escapeHtml(dish.calories) + ' kcal</dd></div>' +
      '<div class="detail-dl-item"><dt>當地售價 / 約合台幣</dt><dd class="mono-num" style="color:var(--accent-amber);">' + formatVnd(dish.priceVnd) + '（NT$ ' + escapeHtml(dish.priceTwd) + '）</dd></div>' +
      '<div class="detail-dl-item"><dt>料理工序</dt><dd>' + escapeHtml(dish.prepTime) + '</dd></div>' +
      '<div class="detail-dl-item"><dt>代表城市</dt><dd>' + escapeHtml(dish.city) + '</dd></div>' +
      '</dl>' +
      '<h2 class="detail-section-title">料理介紹</h2>' +
      '<p class="detail-text">' + escapeHtml(dish.summary) + '</p>' +
      '<h2 class="detail-section-title">核心食材與佐料</h2>' +
      '<ul class="ingredient-list">' + ingredientsHtml + '</ul>' +
      '<h2 class="detail-section-title">道地品嚐方式</h2>' +
      '<p class="detail-text">' + escapeHtml(dish.diningEtiquette) + '</p>' +
      '<h2 class="detail-section-title">推薦品嚐地點</h2>' +
      '<p class="detail-text" style="margin-bottom:0;">' + escapeHtml(dish.recommendedSpots) + '</p>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px;">' +
      '<button type="button" class="btn-secondary ' + (saved ? 'is-saved' : '') + '" data-toggle-fav="' + escapeHtml(dish.id) + '">' +
      (saved ? '✓ 已加入收藏清單' : '+ 加入我的收藏清單') +
      '</button>' +
      '<button type="button" class="btn-secondary" data-go-route="#/chart">前往熱量價格圖表</button>' +
      '</div>' +
      '</div>' +
      '</article>' +
      '</section>'
    );
  }

  function exportCsv() {
    var headers = ['中文名稱', '越南文原名', '地區', '代表城市', '分類', '熱量(kcal)', '越南售價(VND)', '約合台幣(NTD)', '核心食材', '推薦地點'];
    var esc = function (v) {
      return '"' + String(v).replace(/"/g, '""') + '"';
    };
    var rows = data.dishes.map(function (d) {
      return [
        d.nameZh,
        d.nameVi,
        d.region,
        d.city,
        d.category,
        d.calories,
        d.priceVnd,
        d.priceTwd,
        d.ingredients.join('、'),
        d.recommendedSpots,
      ]
        .map(esc)
        .join(',');
    });
    var csv = '\uFEFF' + [headers.map(esc).join(','), rows.join('\n')].join('\n');
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'vietnam-cuisine-database.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function attachViewEvents() {
    var root = document.getElementById('app-root');
    if (!root) return;

    var searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        var cursorPos = e.target.selectionStart;
        state.searchQuery = e.target.value;
        render();
        var nextInput = document.getElementById('search-input');
        if (nextInput) {
          nextInput.focus();
          if (typeof cursorPos === 'number') {
            nextInput.setSelectionRange(cursorPos, cursorPos);
          }
        }
      });
    }

    var regionSelect = document.getElementById('region-select');
    if (regionSelect) {
      regionSelect.addEventListener('change', function (e) {
        state.regionFilter = e.target.value;
        render();
      });
    }

    var sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', function (e) {
        state.sortBy = e.target.value;
        render();
      });
    }

    var resetBtn = document.getElementById('btn-reset-filters') || document.getElementById('btn-empty-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.searchQuery = '';
        state.regionFilter = 'all';
        state.categoryFilter = 'all';
        render();
      });
    }

    var clearFavBtn = document.getElementById('btn-clear-favs');
    if (clearFavBtn) {
      clearFavBtn.addEventListener('click', function () {
        state.favorites = [];
        saveFavorites();
        render();
      });
    }

    root.querySelectorAll('[data-cat-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.categoryFilter = btn.getAttribute('data-cat-filter');
        render();
      });
    });

    root.querySelectorAll('[data-chart-metric]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.chartMetric = btn.getAttribute('data-chart-metric');
        render();
      });
    });

    root.querySelectorAll('[data-open-dish]').forEach(function (el) {
      el.addEventListener('click', function () {
        var id = el.getAttribute('data-open-dish');
        navigateTo('#/dish/' + encodeURIComponent(id));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          var id = el.getAttribute('data-open-dish');
          navigateTo('#/dish/' + encodeURIComponent(id));
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });

    root.querySelectorAll('[data-toggle-fav]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleFavorite(btn.getAttribute('data-toggle-fav'));
      });
    });

    root.querySelectorAll('[data-go-route]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigateTo(btn.getAttribute('data-go-route'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function render() {
    var root = document.getElementById('app-root');
    if (!root) return;

    updateActiveNav();
    updateHeaderFavCount();

    if (state.route === 'regions') {
      root.innerHTML = renderRegionsView();
    } else if (state.route === 'chart') {
      root.innerHTML = renderChartView();
    } else if (state.route === 'favorites') {
      root.innerHTML = renderFavoritesView();
    } else if (state.route === 'dish') {
      root.innerHTML = renderDishDetailView();
    } else {
      root.innerHTML = renderExploreView();
    }

    attachViewEvents();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var exportBtn = document.getElementById('btn-export-csv');
    if (exportBtn) {
      exportBtn.addEventListener('click', exportCsv);
    }

    window.addEventListener('hashchange', function () {
      parseHash();
      render();
    });

    parseHash();
    render();
  });
})();
