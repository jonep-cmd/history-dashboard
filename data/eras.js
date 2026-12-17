// 细化后的 16 个全球连续时序阶段
// 说明：各阶段路线在后续阶段累积保留；迁徙人口 ≤ 500万 统一显示 1 个小人
const ERAS = [
  {
    label: "约 7万年前 · 东非高地集聚与出发",
    histYear: "bc10000",
    tracks: ["out_of_africa"],
    summary: "早期智人主干在东非高地与裂谷带集聚，并向南部非洲及红海门户方向移动。",
    popSpots: [
      { name: "东非高地与裂谷带", coords: [37.5, 4.5], r: 75, intensity: 0.85 },
      { name: "南部非洲沿海", coords: [24.0, -31.0], r: 55, intensity: 0.45 }
    ],
    routes: [
      { from: [37.5, 4.5], to: [43.5, 13.0], label: "东非 → 红海门户", sea: false, count: 100000, track: "out_of_africa" }
    ],
    nodeIds: ["east_africa"]
  },
  {
    label: "约 6万年前 · 跨红海进入西亚混合带",
    histYear: "bc10000",
    tracks: ["out_of_africa"],
    summary: "接续红海门户进入西亚（黎凡特与两河边缘），与当地古人类发生基因接触与混合。",
    popSpots: [
      { name: "东非与红海沿岸", coords: [39.5, 9.0], r: 70, intensity: 0.65 },
      { name: "黎凡特与波斯湾边缘", coords: [44.0, 29.0], r: 65, intensity: 0.58 }
    ],
    routes: [
      { from: [43.5, 13.0], to: [44.0, 29.0], label: "红海门户 → 西亚接触带", sea: false, count: 200000, track: "out_of_africa" }
    ],
    nodeIds: ["levant_contact"]
  },
  {
    label: "约 5万年前 · 沿南亚与东南亚陆架推进",
    histYear: "bc10000",
    tracks: ["out_of_africa"],
    summary: "自西亚出发沿南亚沿海与中南半岛/巽他陆架向东扩散，为跨海进入大洋洲奠定起点。",
    popSpots: [
      { name: "黎凡特与波斯湾边缘", coords: [44.0, 29.0], r: 65, intensity: 0.55 },
      { name: "南亚与巽他陆架沿海", coords: [85.0, 14.0], r: 85, intensity: 0.65 }
    ],
    routes: [
      { from: [44.0, 29.0], to: [85.0, 14.0], label: "西亚 → 南亚沿海扩散", sea: false, count: 150000, track: "out_of_africa" },
      { from: [85.0, 14.0], to: [104.0, 3.0], label: "南亚 → 东南亚/巽他门户", sea: false, count: 140000, track: "out_of_africa" }
    ],
    nodeIds: ["levant_contact"]
  },
  {
    label: "约 4.5万年前 · 跨海抵萨胡尔与澳洲内部沿海扩散",
    histYear: "bc10000",
    tracks: ["out_of_africa", "internal_continents"],
    summary: "由东南亚跨海抵达萨胡尔北端，随后在澳洲内部沿东南与西南海岸线向南推进。",
    popSpots: [
      { name: "萨胡尔与澳洲沿海", coords: [135.0, -22.0], r: 78, intensity: 0.55 }
    ],
    routes: [
      { from: [104.0, 3.0], to: [135.0, -12.0], label: "东南亚 → 萨胡尔北端跨海", sea: true, count: 80000, track: "out_of_africa" },
      { from: [135.0, -12.0], to: [149.0, -34.0], label: "澳洲北端 → 东南部海岸", sea: false, count: 100000, track: "internal_continents" },
      { from: [135.0, -12.0], to: [116.0, -32.0], label: "澳洲北端 → 西南部海岸", sea: false, count: 80000, track: "internal_continents" }
    ],
    nodeIds: ["sahul_crossing"]
  },
  {
    label: "约 4万 - 3.5万年前 · 自西亚分赴欧洲与东亚",
    histYear: "bc10000",
    tracks: ["out_of_africa"],
    summary: "从西亚分别向西进入南欧/多瑙河流域、向东进入东亚中纬度河谷与沿海地带。",
    popSpots: [
      { name: "南欧与多瑙河流域", coords: [16.0, 44.0], r: 70, intensity: 0.58 },
      { name: "东亚中纬度河谷与沿海", coords: [114.0, 32.0], r: 85, intensity: 0.68 }
    ],
    routes: [
      { from: [44.0, 29.0], to: [16.0, 44.0], label: "西亚 → 欧洲", sea: false, count: 300000, track: "out_of_africa" },
      { from: [44.0, 29.0], to: [114.0, 32.0], label: "西亚 → 东亚", sea: false, count: 350000, track: "out_of_africa" }
    ],
    nodeIds: ["europe_paleo"]
  },
  {
    label: "约 2万 - 1.5万年前 · 经白令陆桥进入北美",
    histYear: "bc10000",
    tracks: ["out_of_africa", "internal_continents"],
    summary: "末次盛冰期前后，人群自东亚/东北亚向白令门户推进，跨越白令陆桥进入阿拉斯加与北美内陆。",
    popSpots: [
      { name: "白令与阿拉斯加边缘", coords: [-155.0, 62.0], r: 55, intensity: 0.42 },
      { name: "北美西部与中部", coords: [-105.0, 39.0], r: 75, intensity: 0.48 }
    ],
    routes: [
      { from: [114.0, 32.0], to: [165.0, 62.0], label: "东亚 → 白令门户", sea: false, count: 150000, track: "out_of_africa" },
      { from: [165.0, 62.0], to: [-155.0, 62.0], label: "白令陆桥 → 北美", sea: false, count: 120000, track: "out_of_africa" },
      { from: [-155.0, 62.0], to: [-105.0, 39.0], label: "阿拉斯加/西北 → 北美内陆", sea: false, count: 180000, track: "internal_continents" }
    ],
    nodeIds: ["beringia_americas"]
  },
  {
    label: "约 1.5万 - 1万年前 · 美洲内部向东岸、中美与南美扩散",
    histYear: "bc10000",
    tracks: ["internal_continents"],
    summary: "在美洲内部由北美向东海岸、中美洲、安第斯山脉及亚马逊流域分支扩散。",
    popSpots: [
      { name: "北美中部与东岸", coords: [-90.0, 38.0], r: 78, intensity: 0.52 },
      { name: "安第斯与南美沿海", coords: [-72.0, -14.0], r: 72, intensity: 0.5 }
    ],
    routes: [
      { from: [-105.0, 39.0], to: [-76.0, 39.0], label: "北美内陆 → 大西洋沿岸", sea: false, count: 250000, track: "internal_continents" },
      { from: [-105.0, 39.0], to: [-96.0, 19.0], label: "北美 → 中美洲核心区", sea: false, count: 400000, track: "internal_continents" },
      { from: [-96.0, 19.0], to: [-72.0, -14.0], label: "中美 → 安第斯山脉", sea: false, count: 180000, track: "internal_continents" },
      { from: [-72.0, -14.0], to: [-60.0, -4.0], label: "安第斯 → 亚马逊流域", sea: false, count: 200000, track: "internal_continents" }
    ],
    nodeIds: ["beringia_americas"]
  },
  {
    label: "约前 3500 - 前 500 年 · 古典版图、非洲班图与早期外部称谓",
    histYear: "bc500",
    tracks: ["internal_continents", "external_east_asia"],
    summary: "加载约前 500 年历史版图；非洲内部由西非/中非向东非与南部扩散（班图迁徙）；外部文献开始出现 Cīna / Seres 等记录。",
    popSpots: [
      { name: "美索不达米亚两河流域", coords: [44.4, 33.3], r: 75, intensity: 0.9 },
      { name: "尼罗河三角洲与河谷", coords: [31.2, 29.8], r: 70, intensity: 0.9 },
      { name: "印度河与恒河平原", coords: [78.0, 26.5], r: 85, intensity: 0.85 },
      { name: "黄河与长江冲积平原", coords: [114.5, 33.5], r: 95, intensity: 0.88 }
    ],
    routes: [
      { from: [11.5, 5.0], to: [32.0, 1.0], label: "西非/中非 → 东非大湖区（班图迁徙）", sea: false, count: 1200000, track: "internal_continents" },
      { from: [32.0, 1.0], to: [28.0, -26.0], label: "东非 → 南部非洲扩散", sea: false, count: 1000000, track: "internal_continents" },
      { from: [44.4, 33.3], to: [31.2, 29.8], label: "两河 ↔ 尼罗河交流", sea: false, count: 1200000, track: "out_of_africa" },
      { from: [44.4, 33.3], to: [78.0, 26.5], label: "西亚 → 印度河定居带", sea: false, count: 900000, track: "out_of_africa" }
    ],
    nodeIds: ["mesopotamia_nile", "ext_cina_seres"]
  },
  {
    label: "公元 1 - 3 世纪 · 北欧南下与欧亚丝路/伊朗-印度联系",
    histYear: "200",
    tracks: ["internal_continents", "external_east_asia"],
    summary: "加载公元 200 年前后历史版图；欧洲内部北欧（挪威/丹麦）向日耳曼与不列颠延伸；东西方经中亚与印度洋保持商贸与使节接触。",
    popSpots: [
      { name: "地中海与意大利/高卢", coords: [12.0, 42.0], r: 85, intensity: 0.85 },
      { name: "伊朗高原与河中绿洲", coords: [56.0, 35.0], r: 75, intensity: 0.8 },
      { name: "恒河与德干定居带", coords: [78.5, 23.0], r: 90, intensity: 0.88 },
      { name: "东亚平原与河西绿洲", coords: [113.5, 33.0], r: 95, intensity: 0.9 }
    ],
    routes: [
      { from: [10.0, 60.0], to: [10.5, 55.5], label: "北欧（挪威/丹麦）南下日耳曼走廊", sea: false, count: 400000, track: "internal_continents" },
      { from: [10.5, 55.5], to: [-1.5, 52.5], label: "丹麦/北欧 → 不列颠群岛", sea: true, count: 350000, track: "internal_continents" },
      { from: [108.9, 34.3], to: [66.9, 39.7], label: "东亚绿洲 → 中亚商路", sea: false, count: 2200000, track: "external_east_asia" }
    ],
    nodeIds: ["ext_cina_seres"]
  },
  {
    label: "4 - 6 世纪 · 北欧/日耳曼向罗马地中海推进与粟特/突厥视角",
    histYear: "200",
    tracks: ["internal_continents", "external_east_asia"],
    summary: "北欧与日耳曼人群持续向南进入罗马地中海世界；粟特商队文书与突厥碑铭（Tabgach）从外部记录北方与中亚动向。",
    popSpots: [
      { name: "地中海与意大利/高卢", coords: [12.0, 42.0], r: 88, intensity: 0.86 },
      { name: "伊朗高原与河中绿洲", coords: [56.0, 35.0], r: 76, intensity: 0.82 },
      { name: "东亚平原与草原边缘", coords: [113.5, 33.0], r: 95, intensity: 0.9 }
    ],
    routes: [
      { from: [10.5, 55.5], to: [12.5, 41.9], label: "北欧/日耳曼 → 罗马地中海", sea: false, count: 800000, track: "internal_continents" },
      { from: [104.0, 40.0], to: [66.9, 39.7], label: "草原与河西 → 粟特商贸带", sea: false, count: 2500000, track: "external_east_asia" }
    ],
    nodeIds: ["ext_sogdian_turkic"]
  },
  {
    label: "7 - 9 世纪 · 波斯/阿拉伯怛罗斯接触与日本僧侣巡礼观察",
    histYear: "1300",
    tracks: ["external_east_asia"],
    summary: "中亚与伊朗/阿拉伯史书记录跨区域接触与技术传播；日本僧侣日记（如圆仁）从域外第一手记录运河、城市与社会秩序。",
    popSpots: [
      { name: "中东与伊朗高原", coords: [53.0, 33.0], r: 80, intensity: 0.84 },
      { name: "东亚与日本列岛定居带", coords: [116.0, 32.0], r: 96, intensity: 0.92 }
    ],
    routes: [
      { from: [71.5, 42.5], to: [52.0, 35.0], label: "中亚 → 伊朗高原与波斯通道", sea: false, count: 1800000, track: "external_east_asia" },
      { from: [118.8, 32.0], to: [135.8, 35.0], label: "长江口/东海 → 日本列岛航线", sea: true, count: 1200000, track: "external_east_asia" }
    ],
    nodeIds: ["ext_talas_persia", "ext_enin_japan"]
  },
  {
    label: "12 - 14 世纪 · 中世纪版图、伊利汗国《史集》与游记视角",
    histYear: "1300",
    tracks: ["external_east_asia"],
    summary: "加载公元 1300 年前后历史版图；波斯《史集》与阿拉伯游记从外部视角记录 Khitai / Manzi 与印度洋—南海航线。",
    popSpots: [
      { name: "西欧与地中海沿岸", coords: [8.0, 45.0], r: 85, intensity: 0.82 },
      { name: "中东与印度洋沿岸", coords: [55.0, 25.0], r: 80, intensity: 0.82 },
      { name: "南亚与东南亚港湾", coords: [80.0, 20.0], r: 90, intensity: 0.88 },
      { name: "东亚与日本列岛定居带", coords: [116.0, 32.0], r: 98, intensity: 0.94 }
    ],
    routes: [
      { from: [58.0, 36.0], to: [116.4, 39.9], label: "伊朗/伊利汗国 ↔ 欧亚陆路", sea: false, count: 3200000, track: "external_east_asia" },
      { from: [55.0, 24.0], to: [113.2, 23.1], label: "波斯湾/印度洋 → 南海航线", sea: true, count: 2800000, track: "external_east_asia" }
    ],
    nodeIds: ["ext_rashid_ibn"]
  },
  {
    label: "16 世纪 · 早期大航海与沿海商贸接触",
    histYear: "1800",
    tracks: ["external_east_asia", "out_of_africa"],
    summary: "欧洲航海力量进入印度洋与东亚沿海，并开辟跨大西洋航线，商馆账本与航海日志留下外部观察。",
    popSpots: [
      { name: "欧洲与大西洋沿岸", coords: [4.0, 48.0], r: 86, intensity: 0.86 },
      { name: "南亚与东南亚贸易带", coords: [79.0, 21.0], r: 90, intensity: 0.9 }
    ],
    routes: [
      { from: [-9.0, 38.7], to: [113.5, 22.2], label: "伊比利亚/欧洲 → 印度洋与东亚沿海", sea: true, count: 3500000, track: "external_east_asia" },
      { from: [-9.0, 38.7], to: [-70.0, 18.0], label: "欧洲 → 美洲跨大西洋早期航线", sea: true, count: 4800000, track: "out_of_africa" }
    ],
    nodeIds: ["ext_european_maritime"]
  },
  {
    label: "17 世纪 · 沙俄西伯利亚推进与《尼布楚条约》界务档案",
    histYear: "1800",
    tracks: ["external_east_asia"],
    summary: "沙俄勘察与军事推进抵达西伯利亚与黑龙江流域，俄国国家档案与界务文书从北亚视角记录边界交涉。",
    popSpots: [
      { name: "欧洲与北亚推进带", coords: [35.0, 56.0], r: 82, intensity: 0.82 },
      { name: "东亚密集定居带", coords: [114.0, 31.5], r: 100, intensity: 0.95 }
    ],
    routes: [
      { from: [80.0, 56.0], to: [122.0, 53.0], label: "西伯利亚 → 黑龙江北疆推进", sea: false, count: 3000000, track: "external_east_asia" }
    ],
    nodeIds: ["ext_russia_nerchinsk"]
  },
  {
    label: "18 - 19 世纪 · 近代早期版图与跨洋贸易/移民扩大",
    histYear: "1800",
    tracks: ["external_east_asia", "out_of_africa"],
    summary: "加载 1800 年前后历史版图；跨大西洋与印度洋—东亚沿海航线人员与物资流动进一步扩大。",
    popSpots: [
      { name: "欧洲与大西洋沿岸", coords: [4.0, 48.0], r: 90, intensity: 0.9 },
      { name: "美洲沿海与殖民定居区", coords: [-75.0, 22.0], r: 85, intensity: 0.72 },
      { name: "南亚与东南亚贸易带", coords: [79.0, 21.0], r: 92, intensity: 0.92 },
      { name: "东亚密集定居带", coords: [114.0, 31.5], r: 105, intensity: 0.98 }
    ],
    routes: [
      { from: [-9.0, 38.7], to: [-70.0, 18.0], label: "欧洲 → 美洲跨大西洋航线", sea: true, count: 12000000, track: "out_of_africa" }
    ],
    nodeIds: ["ext_russia_nerchinsk", "ext_european_maritime"]
  },
  {
    label: "20 - 21 世纪 · 现代全球人口与都市网络",
    histYear: "1994",
    tracks: ["out_of_africa", "internal_continents"],
    summary: "加载晚近历史底图（1994）；全球人口规模跃升，形成跨大西洋与跨太平洋的现代大规模人口流动。",
    popSpots: [
      { name: "东亚都市群", coords: [114.0, 31.0], r: 108, intensity: 1.0 },
      { name: "南亚人口稠密区", coords: [79.0, 22.5], r: 102, intensity: 1.0 },
      { name: "欧洲都市带", coords: [10.0, 48.0], r: 85, intensity: 0.82 },
      { name: "北美都市带", coords: [-92.0, 38.0], r: 88, intensity: 0.78 },
      { name: "拉美与撒哈拉以南非洲增长区", coords: [-52.0, -15.0], r: 85, intensity: 0.75 },
      { name: "西非与东非人口集聚区", coords: [8.0, 10.0], r: 82, intensity: 0.82 }
    ],
    routes: [
      { from: [10.0, 48.0], to: [-92.0, 38.0], label: "欧洲 ↔ 北美现代跨大西洋流动", sea: true, count: 22000000, track: "out_of_africa" },
      { from: [114.0, 31.0], to: [-118.0, 34.0], label: "东亚 ↔ 北美现代跨太平洋流动", sea: true, count: 18000000, track: "out_of_africa" }
    ],
    nodeIds: ["modern_global"]
  }
];
