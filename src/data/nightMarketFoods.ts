export type FoodCategory =
  | '經典鹹食'
  | '炸物碳烤'
  | '麵線湯品'
  | '甜品飲品';

export type NightMarketId =
  | 'shilin'
  | 'raohe'
  | 'ningxia'
  | 'fengchia'
  | 'liuhe'
  | 'huayuan';

export interface NightMarketInfo {
  id: NightMarketId;
  name: string;
  englishName: string;
  city: string;
  mrtOrAccess: string;
  hours: string;
  specialty: string;
}

export interface NightMarketDish {
  id: string;
  nameZh: string;
  pinyin: string;
  category: FoodCategory;
  caloriesKcal: number;
  priceNtd: number;
  servingSize: string;
  marketId: NightMarketId;
  marketName: string;
  city: string;
  stallLocation: string;
  description: string;
  calorieNote: string;
  imageUrl?: string;
}

export const NIGHT_MARKETS: NightMarketInfo[] = [
  {
    id: 'shilin',
    name: '士林夜市',
    englishName: 'Shilin Night Market',
    city: '台北市',
    mrtOrAccess: '捷運劍潭站 1 號出口步行 3 分鐘',
    hours: '16:00 – 00:00',
    specialty: '台北規模最大的觀光夜市，以豪大大雞排、大餅包小餅與地下美食街聞名。',
  },
  {
    id: 'raohe',
    name: '饒河街觀光夜市',
    englishName: 'Raohe Night Market',
    city: '台北市',
    mrtOrAccess: '捷運松山站 5 號出口旁',
    hours: '17:00 – 23:30',
    specialty: '緊鄰松山慈祐宮，單一動線好逛好買，必吃窯烤胡椒餅與藥燉排骨。',
  },
  {
    id: 'ningxia',
    name: '寧夏夜市',
    englishName: 'Ningxia Night Market',
    city: '台北市',
    mrtOrAccess: '捷運雙連站或中山站步行約 8 分鐘',
    hours: '17:00 – 00:30',
    specialty: '老台北人的美食廚房，聚集多家米其林必比登推薦傳統小吃攤位。',
  },
  {
    id: 'fengchia',
    name: '逢甲夜市',
    englishName: 'Fengchia Night Market',
    city: '台中市',
    mrtOrAccess: '台中車站轉乘公車至逢甲大學站',
    hours: '16:00 – 01:00',
    specialty: '台灣創意小吃發源地之一，大腸包小腸、特色飲品與平價美食密集。',
  },
  {
    id: 'liuhe',
    name: '六合夜市',
    englishName: 'Liuhe Night Market',
    city: '高雄市',
    mrtOrAccess: '捷運美麗島站 11 號出口',
    hours: '17:00 – 02:00',
    specialty: '南台灣代表性寬敞徒步夜市，現烤海產與鄭老牌木瓜牛奶最具人氣。',
  },
  {
    id: 'huayuan',
    name: '花園夜市',
    englishName: 'Tainan Flower Night Market',
    city: '台南市',
    mrtOrAccess: '每週四、六、日營業（台南北區海安路）',
    hours: '17:00 – 00:00',
    specialty: '府城最具代表性的大型流動夜市，匯集南台灣道地小吃與熱鬧攤位。',
  },
];

export const NIGHT_MARKET_DISHES: NightMarketDish[] = [
  {
    id: 'ga-ran-hao-dai-dai',
    nameZh: '豪大大雞排',
    pinyin: 'Háo Dà Dà Jī Pái',
    category: '炸物碳烤',
    caloriesKcal: 685,
    priceNtd: 95,
    servingSize: '1 大片（約 320g）',
    marketId: 'shilin',
    marketName: '士林夜市',
    city: '台北市',
    stallLocation: '文林路主入口旁（陽明戲院前）',
    description: '比臉還大的酥脆炸雞排，裹粉薄脆鎖住肉汁，灑上特製中藥胡椒鹽與辣粉香氣十足。',
    calorieNote: '熱量較高，建議兩人分食（每人約 340 kcal），能保留胃口品嚐其他小吃。',
    imageUrl: '/src/assets/images/dish_crispy_chicken_cutlet_1796722464292.jpg',
  },
  {
    id: 'banh-tieu-ho-tieu-binh',
    nameZh: '福州世祖胡椒餅',
    pinyin: 'Hú Jiāo Bǐng',
    category: '炸物碳烤',
    caloriesKcal: 360,
    priceNtd: 65,
    servingSize: '1 顆（約 145g）',
    marketId: 'raohe',
    marketName: '饒河街觀光夜市',
    city: '台北市',
    stallLocation: '東側牌樓入口（松山慈祐宮對面）',
    description: '高溫炭火貼壁窯烤出爐，外皮金黃酥脆滿佈白芝麻，內餡包入黑胡椒醃漬豬肉與大量青蔥。',
    calorieNote: '非油炸製法且瘦肉比例高，飽足感佳。',
    imageUrl: '/src/assets/images/dish_pepper_bun_raohe_1796722464717.jpg',
  },
  {
    id: 'hau-chien-trung-o-a-jian',
    nameZh: '圓環邊蚵仔煎',
    pinyin: 'É Zǐ Jiān',
    category: '經典鹹食',
    caloriesKcal: 495,
    priceNtd: 85,
    servingSize: '1 份（約 260g）',
    marketId: 'ningxia',
    marketName: '寧夏夜市',
    city: '台北市',
    stallLocation: '寧夏夜市 46 號旁（圓環邊蚵仔煎老店）',
    description: '飽滿鮮蚵搭配地瓜粉漿、土雞蛋與清脆茼蒿煎至邊緣焦香，淋上特調甜鹹海山醬。',
    calorieNote: '蚵仔富含鋅與蛋白質；熱量主要來自粉漿與鐵板煎油。',
    imageUrl: '/src/assets/images/dish_oyster_omelette_1796722464930.jpg',
  },
  {
    id: 'tra-sua-tran-chau-duong-den',
    nameZh: '黑糖珍珠鮮奶',
    pinyin: 'Hēi Táng Zhēn Zhū Xiān Nǎi',
    category: '甜品飲品',
    caloriesKcal: 430,
    priceNtd: 70,
    servingSize: '1 杯 500ml（正常甜度）',
    marketId: 'shilin',
    marketName: '士林夜市',
    city: '台北市',
    stallLocation: '大南路與文林路巷弄手搖飲區',
    description: '現熬黑糖蜜漬的溫熱Q彈大珍珠，倒入冰涼濃醇鮮奶形成虎紋掛杯，奶香與焦糖香交織。',
    calorieNote: '選擇微糖或少糖可減少約 90–120 kcal 熱量攝取。',
    imageUrl: '/src/assets/images/dish_brown_sugar_boba_1796722465692.jpg',
  },
  {
    id: 'dau-hu-thoi-chien-gion',
    nameZh: '脆皮臭豆腐',
    pinyin: 'Cuì Pí Chòu Dòu Fu',
    category: '炸物碳烤',
    caloriesKcal: 410,
    priceNtd: 65,
    servingSize: '1 份 5 塊（附台式泡菜）',
    marketId: 'raohe',
    marketName: '饒河街觀光夜市',
    city: '台北市',
    stallLocation: '饒河街中段（下港名彭臭豆腐）',
    description: '外酥內嫩的多汁臭豆腐，戳洞填入蒜泥醬油膏與辣椒，搭配酸甜爽脆台式泡菜解膩。',
    calorieNote: '發酵蔬菜與高麗菜泡菜能幫助消化並平衡油炸感。',
  },
  {
    id: 'xuc-xich-kep-com-nep',
    nameZh: '官芝霖大腸包小腸',
    pinyin: 'Dà Cháng Bāo Xiǎo Cháng',
    category: '經典鹹食',
    caloriesKcal: 530,
    priceNtd: 75,
    servingSize: '1 份（約 240g）',
    marketId: 'fengchia',
    marketName: '逢甲夜市',
    city: '台中市',
    stallLocation: '逢甲路與福星路交叉口附近',
    description: '炭烤糯米腸切開夾入多汁台式豬肉香腸，再依喜好鋪上酸菜、小黃瓜、菜脯與蒜片。',
    calorieNote: '兼具糯米碳水化合物與肉類蛋白質，份量相當於一頓輕正餐。',
  },
  {
    id: 'com-thit-heo-kho-lu-rou-fan',
    nameZh: '台式滷肉飯',
    pinyin: 'Lǔ Ròu Fàn',
    category: '經典鹹食',
    caloriesKcal: 445,
    priceNtd: 50,
    servingSize: '1 小碗（約 230g）',
    marketId: 'ningxia',
    marketName: '寧夏夜市',
    city: '台北市',
    stallLocation: '寧夏夜市 061 號攤或鬍鬚張總店',
    description: '帶皮五花肉切丁以醬油、紅蔥頭與五香慢火熬滷至膠質濃郁，淋在熱騰騰白飯上油香四溢。',
    calorieNote: '高 CP 值國民美食，若加點滷蛋約增加 75 kcal。',
  },
  {
    id: 'sup-suon-thuoc-bac-duoc-don',
    nameZh: '陳董藥燉排骨',
    pinyin: 'Yào Dùn Pái Gǔ',
    category: '麵線湯品',
    caloriesKcal: 340,
    priceNtd: 100,
    servingSize: '1 碗（約 420ml）',
    marketId: 'raohe',
    marketName: '饒河街觀光夜市',
    city: '台北市',
    stallLocation: '饒河街中後段（米其林必比登推薦店面）',
    description: '採用十餘種中藥材與豚骨慢熬的溫潤深褐湯頭，排骨肉質軟嫩脫骨，沾腐乳辣醬風味絕佳。',
    calorieNote: '清燉不油膩、蛋白質豐富，是鹹食中相對輕盈的選擇。',
  },
  {
    id: 'mi-bo-dai-loan',
    nameZh: '紅燒牛肉麵',
    pinyin: 'Hóng Shāo Niú Ròu Miàn',
    category: '麵線湯品',
    caloriesKcal: 620,
    priceNtd: 160,
    servingSize: '1 大碗（約 600g）',
    marketId: 'shilin',
    marketName: '士林夜市',
    city: '台北市',
    stallLocation: '大東路夜市商圈（近士林市場舊址）',
    description: '牛骨與豆瓣醬、八角熬製的濃厚紅燒湯底，搭配彈牙家常麵、軟嫩牛腱心與酸菜。',
    calorieNote: '營養飽足感高；若不喝完浮油湯底可減少約 110 kcal。',
  },
  {
    id: 'mien-hau-dai-bac',
    nameZh: '大腸蚵仔麵線',
    pinyin: 'Dà Cháng É Zǐ Miàn Xiàn',
    category: '麵線湯品',
    caloriesKcal: 325,
    priceNtd: 65,
    servingSize: '1 碗（約 300g）',
    marketId: 'ningxia',
    marketName: '寧夏夜市',
    city: '台北市',
    stallLocation: '寧夏夜市北端（民生西路口）',
    description: '柴魚高湯勾芡細滑紅麵線，鋪上滷香大腸與裹粉鮮蚵，淋上烏醋、蒜泥與香菜提味。',
    calorieNote: '份量適中易消化，適合作為夜市散步的開胃暖胃首選。',
  },
  {
    id: 'khoai-mon-vien-trung-muoi',
    nameZh: '劉芋仔蛋黃芋餅',
    pinyin: 'Dàn Huáng Yù Bǐng',
    category: '炸物碳烤',
    caloriesKcal: 265,
    priceNtd: 35,
    servingSize: '1 顆（約 95g）',
    marketId: 'ningxia',
    marketName: '寧夏夜市',
    city: '台北市',
    stallLocation: '寧夏夜市 091 號攤（米其林必比登推薦）',
    description: '選用大甲芋頭蒸熟搗泥，包入鹹蛋黃與豬肉脯後下鍋油炸，外層微酥內餡綿密鹹甜。',
    calorieNote: '單顆小巧精緻，熱量可控，適合邊走邊吃。',
  },
  {
    id: 'muc-nuong-sa-te',
    nameZh: '炭烤大魷魚',
    pinyin: 'Tàn Kǎo Dà Yóu Yú',
    category: '炸物碳烤',
    caloriesKcal: 290,
    priceNtd: 130,
    servingSize: '1 尾（約 220g）',
    marketId: 'liuhe',
    marketName: '六合夜市',
    city: '高雄市',
    stallLocation: '六合二路中段海鮮燒烤攤區',
    description: '整尾新鮮魷魚直火炭烤，刷上蒜蓉沙茶烤肉醬並撒上白芝麻與椒鹽，口感爽脆鮮甜。',
    calorieNote: '高蛋白低澱粉的海鮮小吃，適合控制碳水化合物的旅人。',
  },
  {
    id: 'sinh-to-du-du-sua',
    nameZh: '鄭老牌木瓜牛奶',
    pinyin: 'Mù Guā Niú Nǎi',
    category: '甜品飲品',
    caloriesKcal: 245,
    priceNtd: 65,
    servingSize: '1 杯 500ml',
    marketId: 'liuhe',
    marketName: '六合夜市',
    city: '高雄市',
    stallLocation: '六合夜市入口處（近中山一路）',
    description: '嚴選南台灣熟成木瓜與高牧鮮奶現打，不加水稀釋，口感綿密滑順、果香濃郁。',
    calorieNote: '富含維生素 A 與 C，搭配炸物或炭烤小吃十分解膩。',
  },
  {
    id: 'banh-mi-quan-tai-dai-nam',
    nameZh: '台南棺材板',
    pinyin: 'Guān Cái Bǎn',
    category: '經典鹹食',
    caloriesKcal: 560,
    priceNtd: 75,
    servingSize: '1 份（約 280g）',
    marketId: 'huayuan',
    marketName: '花園夜市',
    city: '台南市',
    stallLocation: '花園夜市美食區（近海安路三段入口）',
    description: '厚片吐司炸至金黃酥脆後挖空，填入以鮮奶、雞肉、花枝與玉米熬煮的香濃白醬濃湯。',
    calorieNote: '炸吐司吸油加上奶油濃湯，熱量偏高，建議分食享用。',
  },
  {
    id: 'banh-hanh-trung-cuon',
    nameZh: '蔥抓餅加蛋',
    pinyin: 'Cōng Zhuā Bǐng Jiā Dàn',
    category: '經典鹹食',
    caloriesKcal: 420,
    priceNtd: 55,
    servingSize: '1 份（約 200g）',
    marketId: 'shilin',
    marketName: '士林夜市',
    city: '台北市',
    stallLocation: '安平街與基河路側巷口攤位',
    description: '千層麵糰鐵板煎香並拍打蓬鬆，夾入半熟荷包蛋與九層塔葉，抹上甜辣醬趁熱入口。',
    calorieNote: '現點現煎趁熱吃口感最佳，單吃原味約可少 70 kcal。',
  },
  {
    id: 'tau-hu-khoai-deo-dau-hua',
    nameZh: '芋圓嫩豆花',
    pinyin: 'Yù Yuán Dòu Huā',
    category: '甜品飲品',
    caloriesKcal: 260,
    priceNtd: 60,
    servingSize: '1 碗（約 350g）',
    marketId: 'fengchia',
    marketName: '逢甲夜市',
    city: '台中市',
    stallLocation: '逢甲路與文華路周邊傳統甜品攤',
    description: '手工鹽滷細嫩豆花搭配手揉芋圓、地瓜圓與紅豆，可選冰碎冰或溫熱薑汁糖水。',
    calorieNote: '低脂清爽的傳統甜品，適合作為整晚夜市美食之旅的收尾。',
  },
];

export const CATEGORY_COLORS: Record<
  FoodCategory,
  { fill: string; stroke: string; text: string; bar: string }
> = {
  '經典鹹食': {
    fill: '#B91C1C',
    stroke: '#7F1D1D',
    text: 'text-[#B91C1C]',
    bar: 'bg-[#B91C1C]',
  },
  '炸物碳烤': {
    fill: '#D97706',
    stroke: '#92400E',
    text: 'text-[#B45309]',
    bar: 'bg-[#D97706]',
  },
  '麵線湯品': {
    fill: '#0F766E',
    stroke: '#115E59',
    text: 'text-[#0F766E]',
    bar: 'bg-[#0F766E]',
  },
  '甜品飲品': {
    fill: '#334155',
    stroke: '#0F172A',
    text: 'text-[#334155]',
    bar: 'bg-[#334155]',
  },
};
