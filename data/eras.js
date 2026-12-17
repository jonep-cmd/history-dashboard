// 细化后的 16 个全球连续时序阶段
// 原则：地图上每期均有全球节点与当期迁徙/航贸路线；只不引用中国内部资料
const ERAS = [
  {
    label: "约 7万年前 · 东非高地集聚与出发",
    histYear: "bc10000",
    tracks: ["out_of_africa"],
    briefs: [
      "非洲：早期智人主干在东非高地与裂谷带集聚，南部非洲与西非/中非保留早期人群分布，并向红海推进。",
      "欧洲、俄国与中亚：此时东欧、西欧与北亚处于旧石器早期自然环境，现代智人主干尚未抵达。",
      "南亚、东南亚与澳洲：南亚、东南亚与萨胡尔尚处旧石器早期，等待后续扩散推进。",
      "美洲与东亚周边：白令通道、美洲与东亚周边尚无现代智人定居记录。"
    ],
    popSpots: [
      { name: "东非高地与裂谷带", coords: [37.5, 4.5], r: 75, intensity: 0.85 },
      { name: "南部非洲沿海", coords: [24.0, -31.0], r: 55, intensity: 0.45 }
    ],
    routes: [
      { from: [37.5, 4.5], to: [43.5, 13.0], label: "东非 → 红海门户", sea: false, count: 100000, track: "out_of_africa" }
    ],
    nodeIds: ["east_africa", "southern_africa_early", "west_central_africa_early", "russia_north_eurasia_paleo", "sahul_crossing", "beringia_americas"]
  },
  {
    label: "约 6万年前 · 跨红海进入西亚混合带",
    histYear: "bc10000",
    tracks: ["out_of_africa"],
    briefs: [
      "非洲：东非与红海沿岸持续作为向外扩散的门户与人群源地，非洲内部维持早期分布。",
      "西亚与近东：人群跨越红海进入黎凡特与波斯湾边缘，与当地古人类发生接触与混合。",
      "欧洲、俄国与中亚：东欧、西欧与北亚仍处旧石器早期环境。",
      "南亚、东南亚、澳洲与美洲：扩散主干刚进入西亚，尚未到达南亚、澳洲与美洲。"
    ],
    popSpots: [
      { name: "东非与红海沿岸", coords: [39.5, 9.0], r: 70, intensity: 0.65 },
      { name: "黎凡特与波斯湾边缘", coords: [44.0, 29.0], r: 65, intensity: 0.58 }
    ],
    routes: [
      { from: [43.5, 13.0], to: [44.0, 29.0], label: "红海门户 → 西亚接触带", sea: false, count: 200000, track: "out_of_africa" }
    ],
    nodeIds: ["levant_contact", "east_africa", "southern_africa_early", "west_central_africa_early", "russia_north_eurasia_paleo", "sahul_crossing"]
  },
  {
    label: "约 5万年前 · 沿南亚与东南亚陆架推进",
    histYear: "bc10000",
    tracks: ["out_of_africa"],
    briefs: [
      "南亚与东南亚：自西亚出发沿南亚沿海向东南亚与巽他陆架门户推进。",
      "非洲与西亚：东非与西亚走廊保持早期人群分布与扩散接续。",
      "欧洲、俄国与中亚：欧亚北部与西部维持早期旧石器生态与分布。",
      "澳洲与美洲：东南亚向南跨海准备进入萨胡尔，美洲尚无现代智人进入。"
    ],
    popSpots: [
      { name: "黎凡特与波斯湾边缘", coords: [44.0, 29.0], r: 65, intensity: 0.55 },
      { name: "南亚与巽他陆架沿海", coords: [85.0, 14.0], r: 85, intensity: 0.65 }
    ],
    routes: [
      { from: [44.0, 29.0], to: [85.0, 14.0], label: "西亚 → 南亚沿海扩散", sea: false, count: 150000, track: "out_of_africa" },
      { from: [85.0, 14.0], to: [104.0, 3.0], label: "南亚 → 东南亚/巽他门户", sea: false, count: 140000, track: "out_of_africa" }
    ],
    nodeIds: ["india_paleo_early", "indo_pacific_shelf", "levant_contact", "east_africa", "southern_africa_early", "russia_north_eurasia_paleo"]
  },
  {
    label: "约 4.5万年前 · 跨海抵萨胡尔与澳洲内部沿海扩散",
    histYear: "bc10000",
    tracks: ["out_of_africa", "internal_continents"],
    briefs: [
      "大洋洲/澳洲：由东南亚跨海抵达萨胡尔北端，随后在澳洲内部沿东南与西南海岸线向南延伸。",
      "南亚、东南亚与非洲：南亚与东南亚通道延续，非洲维持早期分布。",
      "欧洲、俄国与中亚：欧亚大陆尚处于旧石器早期至中期过渡阶段。",
      "美洲：白令陆桥尚在冰期演变中，美洲暂无现代智人定居。"
    ],
    popSpots: [
      { name: "萨胡尔与澳洲沿海", coords: [135.0, -22.0], r: 78, intensity: 0.55 }
    ],
    routes: [
      { from: [104.0, 3.0], to: [135.0, -12.0], label: "东南亚 → 萨胡尔北端跨海", sea: true, count: 80000, track: "out_of_africa" },
      { from: [135.0, -12.0], to: [149.0, -34.0], label: "澳洲北端 → 东南部海岸", sea: false, count: 100000, track: "internal_continents" },
      { from: [135.0, -12.0], to: [116.0, -32.0], label: "澳洲北端 → 西南部海岸", sea: false, count: 80000, track: "internal_continents" }
    ],
    nodeIds: ["sahul_crossing", "indo_pacific_shelf", "india_paleo_early", "east_africa", "southern_africa_early", "russia_north_eurasia_paleo"]
  },
  {
    label: "约 4万 - 3.5万年前 · 自西亚分赴欧洲与东亚",
    histYear: "bc10000",
    tracks: ["out_of_africa"],
    briefs: [
      "欧洲：人群自西亚向西进入南欧与多瑙河流域，开启欧洲旧石器晚期扩散。",
      "俄国、中亚与南亚：东欧/北亚早期营地与南亚、东南亚沿海通道并行存在。",
      "非洲与澳洲：非洲与澳洲沿海保持既有早期分布与内陆延伸。",
      "美洲：美洲大陆仍处于末次冰期盛期前的无人阶段。"
    ],
    popSpots: [
      { name: "南欧与多瑙河流域", coords: [16.0, 44.0], r: 70, intensity: 0.58 },
      { name: "东亚中纬度河谷与沿海", coords: [114.0, 32.0], r: 85, intensity: 0.68 }
    ],
    routes: [
      { from: [44.0, 29.0], to: [16.0, 44.0], label: "西亚 → 欧洲", sea: false, count: 300000, track: "out_of_africa" },
      { from: [44.0, 29.0], to: [114.0, 32.0], label: "西亚 → 东亚", sea: false, count: 350000, track: "out_of_africa" }
    ],
    nodeIds: ["europe_paleo", "russia_north_eurasia_paleo", "india_paleo_early", "indo_pacific_shelf", "sahul_crossing", "east_africa"]
  },
  {
    label: "约 2万 - 1.5万年前 · 经白令陆桥进入北美",
    histYear: "bc10000",
    tracks: ["out_of_africa", "internal_continents"],
    briefs: [
      "美洲：人群经白令门户与白令陆桥进入阿拉斯加及北美西部/中部，开启美洲人类定居史。",
      "欧洲、俄国与北亚：冰期气候波动下，东欧、西欧与北亚维持适应性聚落与走廊。",
      "非洲、南亚、东南亚与澳洲：非洲维持早期分布，南亚/东南亚与澳洲沿海扩散延续。",
      "东亚周边：人群自东亚向东北亚与白令门户推进，跨过白令陆桥进入美洲。"
    ],
    popSpots: [
      { name: "白令与阿拉斯加边缘", coords: [-155.0, 62.0], r: 55, intensity: 0.42 },
      { name: "北美西部与中部", coords: [-105.0, 39.0], r: 75, intensity: 0.48 }
    ],
    routes: [
      { from: [114.0, 32.0], to: [165.0, 62.0], label: "东亚 → 白令门户", sea: false, count: 150000, track: "out_of_africa" },
      { from: [165.0, 62.0], to: [-155.0, 62.0], label: "白令陆桥 → 北美", sea: false, count: 120000, track: "out_of_africa" },
      { from: [-155.0, 62.0], to: [-105.0, 39.0], label: "阿拉斯加/西北 → 北美内陆", sea: false, count: 180000, track: "internal_continents" }
    ],
    nodeIds: ["beringia_americas", "europe_paleo", "russia_north_eurasia_paleo", "india_paleo_early", "sahul_crossing", "east_africa"]
  },
  {
    label: "约 1.5万 - 1万年前 · 美洲内部向东岸、中美与南美扩散",
    histYear: "bc10000",
    tracks: ["internal_continents"],
    briefs: [
      "美洲：在美洲内部由北美向大西洋沿岸、中美洲、安第斯山脉及亚马逊流域分支扩散。",
      "欧洲、俄国与中亚：进入全新世过渡期，东欧、西欧与中亚人群分布逐步扩展。",
      "非洲、南亚、东南亚与澳洲：非洲、南亚/东南亚与澳洲维持多区域分布并向全新世过渡。",
      "东亚周边：跨白令扩散主干已进入美洲，各区域迈向全新世新石器早期。"
    ],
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
    nodeIds: ["beringia_americas", "europe_paleo", "russia_north_eurasia_paleo", "india_paleo_early", "sahul_crossing", "east_africa"]
  },
  {
    label: "约前 3500 - 前 500 年 · 古典版图、非洲班图与近东/南亚/伊朗/东南亚/美洲",
    histYear: "bc500",
    tracks: ["internal_continents", "external_east_asia"],
    briefs: [
      "西亚、伊朗与南亚：两河流域、尼罗河、伊朗高原与印度河—恒河定居带形成早期城市与跨区域商贸网络。",
      "非洲与东南亚：非洲内部由西非/中非向东非与南部扩散（班图迁徙）；东南亚海岛与中南半岛早期航贸起步。",
      "欧洲、俄国与美洲：地中海与东欧草原保持区域互动，中美洲与安第斯早期定居中心发展，澳洲维持传统生态。",
      "东亚周边：北方草原、朝鲜半岛与日本列岛同步开展青铜与早期农业/海洋交流。"
    ],
    popSpots: [
      { name: "美索不达米亚两河流域", coords: [44.4, 33.3], r: 75, intensity: 0.9 },
      { name: "尼罗河三角洲与河谷", coords: [31.2, 29.8], r: 70, intensity: 0.9 },
      { name: "印度河与恒河平原", coords: [78.0, 26.5], r: 85, intensity: 0.85 },
      { name: "东亚区域带", coords: [114.5, 33.5], r: 95, intensity: 0.88 }
    ],
    routes: [
      { from: [11.5, 5.0], to: [32.0, 1.0], label: "西非/中非 → 东非大湖区（班图迁徙）", sea: false, count: 1200000, track: "internal_continents" },
      { from: [32.0, 1.0], to: [28.0, -26.0], label: "东非 → 南部非洲扩散", sea: false, count: 1000000, track: "internal_continents" },
      { from: [44.4, 33.3], to: [31.2, 29.8], label: "两河 ↔ 尼罗河交流", sea: false, count: 1200000, track: "out_of_africa" },
      { from: [44.4, 33.3], to: [78.0, 26.5], label: "西亚 → 印度河定居带", sea: false, count: 900000, track: "out_of_africa" },
      { from: [78.0, 20.0], to: [106.0, 10.0], label: "南亚沿岸 → 东南亚早期航贸", sea: true, count: 600000, track: "external_east_asia" }
    ],
    nodeIds: ["mesopotamia_nile", "iran_plateau_early", "india_classical", "bantu_africa_spread", "southeast_asia_early_trade", "americas_formative_classic", "east_europe_steppe_early", "sahul_crossing"]
  },
  {
    label: "公元 1 - 3 世纪 · 北欧南下、东欧草原、伊朗/印度、东南亚与日本",
    histYear: "200",
    tracks: ["internal_continents", "external_east_asia"],
    briefs: [
      "欧洲与俄国：地中海世界定居密集，北欧（挪威/丹麦）向日耳曼与不列颠延伸，东欧大草原与森林草原人群流动活跃。",
      "伊朗、中亚与南亚：伊朗高原、中亚绿洲与恒河/德干定居带维持商贸与文化往来。",
      "非洲、东南亚与美洲：班图扩散向南推进，东南亚海岛与南海航贸连接东西，中美洲与安第斯区域中心兴盛，澳洲保持既有格局。",
      "东亚周边：日本列岛弥生向古坟早期过渡，朝鲜半岛与草原带维持跨区往来。"
    ],
    popSpots: [
      { name: "地中海与意大利/高卢", coords: [12.0, 42.0], r: 85, intensity: 0.85 },
      { name: "伊朗高原与河中绿洲", coords: [56.0, 35.0], r: 75, intensity: 0.8 },
      { name: "恒河与德干定居带", coords: [78.5, 23.0], r: 90, intensity: 0.88 },
      { name: "东亚与日本/半岛带", coords: [118.0, 34.0], r: 95, intensity: 0.9 }
    ],
    routes: [
      { from: [10.0, 60.0], to: [10.5, 55.5], label: "北欧（挪威/丹麦）南下日耳曼走廊", sea: false, count: 400000, track: "internal_continents" },
      { from: [10.5, 55.5], to: [-1.5, 52.5], label: "丹麦/北欧 → 不列颠群岛", sea: true, count: 350000, track: "internal_continents" },
      { from: [108.9, 34.3], to: [66.9, 39.7], label: "东亚绿洲 → 中亚商路", sea: false, count: 2200000, track: "external_east_asia" },
      { from: [126.8, 36.5], to: [135.8, 34.7], label: "朝鲜半岛 → 日本列岛海域往来", sea: true, count: 450000, track: "external_east_asia" }
    ],
    nodeIds: ["norse_germanic_south", "east_europe_steppe_early", "india_classical", "southeast_asia_early_trade", "bantu_africa_spread", "americas_formative_classic", "japan_early_polity", "sahul_crossing"]
  },
  {
    label: "4 - 6 世纪 · 北欧/日耳曼向地中海推进、东欧/中亚与东南亚/日本",
    histYear: "200",
    tracks: ["internal_continents", "external_east_asia"],
    briefs: [
      "欧洲与俄国：北欧与日耳曼人群持续向南深入罗马地中海与高卢、意大利世界，东欧草原与森林草原互动持续。",
      "中亚与伊朗：河中绿洲与伊朗高原成为横跨欧亚商旅与人群流动的重要枢纽。",
      "非洲、东南亚与美洲：南部非洲班图扩散继续，东南亚港湾连接印度洋与南海，美洲区域中心并行演进，澳洲维持原有分布。",
      "东亚周边：日本古坟时代与朝鲜半岛政体之间人员、器物与制度交流活跃。"
    ],
    popSpots: [
      { name: "地中海与意大利/高卢", coords: [12.0, 42.0], r: 88, intensity: 0.86 },
      { name: "伊朗高原与河中绿洲", coords: [56.0, 35.0], r: 76, intensity: 0.82 },
      { name: "东亚与日本/半岛带", coords: [120.0, 35.0], r: 95, intensity: 0.9 }
    ],
    routes: [
      { from: [10.5, 55.5], to: [12.5, 41.9], label: "北欧/日耳曼 → 罗马地中海", sea: false, count: 800000, track: "internal_continents" },
      { from: [104.0, 40.0], to: [66.9, 39.7], label: "草原与河西 → 粟特商贸带", sea: false, count: 2500000, track: "external_east_asia" }
    ],
    nodeIds: ["norse_germanic_south", "east_europe_steppe_early", "central_asia_steppe", "southeast_asia_early_trade", "bantu_africa_spread", "americas_formative_classic", "japan_early_polity", "sahul_crossing"]
  },
  {
    label: "7 - 9 世纪 · 全球各大区联动（欧洲/俄国/中亚/伊朗/印度/东南亚/非洲/美洲/澳洲/日本）",
    histYear: "1300",
    tracks: ["external_east_asia", "internal_continents"],
    briefs: [
      "欧洲、俄国与中亚：西欧/不列颠/地中海变动与伏尔加—第聂伯河路并进，中亚绿洲与草原政体连接欧亚商路。",
      "伊朗、印度与东南亚：伊朗与伊斯兰商贸网、南亚多中心与印度洋贸易及东南亚室利佛逝/爪哇航贸紧密联动。",
      "非洲、美洲与澳洲：东非商港与班图扩散延续，玛雅古典晚期与安第斯中心活跃，澳大利亚社群维持传统生态。",
      "东亚周边：日本奈良—平安时期律令与文化发展，东海航线连接日本列岛、朝鲜半岛与周边海域。"
    ],
    popSpots: [
      { name: "西欧与地中海沿岸", coords: [8.0, 45.0], r: 82, intensity: 0.8 },
      { name: "东欧与伏尔加商路带", coords: [44.0, 51.0], r: 72, intensity: 0.65 },
      { name: "中东、伊朗与中亚绿洲", coords: [56.0, 34.0], r: 82, intensity: 0.85 },
      { name: "南亚与东南亚航贸带", coords: [90.0, 14.0], r: 92, intensity: 0.9 },
      { name: "非洲与东非沿海带", coords: [24.0, -5.0], r: 78, intensity: 0.72 },
      { name: "中美洲与安第斯中心", coords: [-85.0, 12.0], r: 72, intensity: 0.65 },
      { name: "澳大利亚区域分布带", coords: [134.0, -25.0], r: 65, intensity: 0.45 },
      { name: "日本列岛与东海航路带", coords: [132.0, 34.5], r: 88, intensity: 0.9 }
    ],
    routes: [
      { from: [46.0, 51.0], to: [12.0, 45.0], label: "东欧伏尔加/森林草原 → 欧洲与地中海走廊", sea: false, count: 650000, track: "internal_continents" },
      { from: [71.5, 42.5], to: [52.0, 35.0], label: "中亚绿洲 → 伊朗高原与波斯通道", sea: false, count: 1800000, track: "external_east_asia" },
      { from: [78.5, 21.0], to: [104.8, -2.9], label: "南亚港口 → 东南亚室利佛逝/爪哇航线", sea: true, count: 1600000, track: "external_east_asia" },
      { from: [39.6, -4.0], to: [54.0, 24.0], label: "东非沿海港湾 ↔ 印度洋/波斯湾航线", sea: true, count: 900000, track: "internal_continents" },
      { from: [124.0, 32.0], to: [135.8, 35.0], label: "东海航线 → 日本列岛", sea: true, count: 1200000, track: "external_east_asia" }
    ],
    nodeIds: ["europe_7_9c", "russia_7_9c", "central_asia_7_9c", "persia_islamic_network", "india_7_9c", "southeast_asia_7_9c", "africa_7_9c", "americas_7_9c", "australia_7_9c", "japan_nara_heian"]
  },
  {
    label: "12 - 14 世纪 · 中世纪版图、欧亚海陆航路与全球各大区",
    histYear: "1300",
    tracks: ["external_east_asia", "internal_continents"],
    briefs: [
      "欧洲、俄国与伊朗：西欧/地中海城市贸易与罗斯/伏尔加演进并行，伊朗伊利汗国连接欧亚陆路与印度洋航线。",
      "南亚与东南亚：南亚多中心与印度洋季风贸易兴盛，东南亚满者伯夷与海岛香料贸易活跃。",
      "非洲、美洲与澳洲：西非马里帝国、东非沿海与大津巴布韦繁荣，墨西哥谷与印加早期推进，澳洲保持传统与北部海域接触。",
      "东亚周边：日本镰仓—室町与海域贸易活跃，东亚海域与草原互动持续。"
    ],
    popSpots: [
      { name: "西欧与地中海沿岸", coords: [8.0, 45.0], r: 85, intensity: 0.82 },
      { name: "中东与印度洋沿岸", coords: [55.0, 25.0], r: 80, intensity: 0.82 },
      { name: "南亚与东南亚港湾", coords: [80.0, 20.0], r: 90, intensity: 0.88 },
      { name: "东亚与日本/草原带", coords: [122.0, 36.0], r: 98, intensity: 0.94 }
    ],
    routes: [
      { from: [58.0, 36.0], to: [116.4, 39.9], label: "伊朗/伊利汗国 ↔ 欧亚陆路", sea: false, count: 3200000, track: "external_east_asia" },
      { from: [55.0, 24.0], to: [113.2, 23.1], label: "波斯湾/印度洋 → 南海航线", sea: true, count: 2800000, track: "external_east_asia" },
      { from: [37.6, 55.7], to: [48.0, 46.0], label: "罗斯/伏尔加河路 ↔ 草原与里海/黑海商道", sea: false, count: 950000, track: "internal_continents" },
      { from: [-8.0, 12.6], to: [15.0, 28.0], label: "西非马里商道 ↔ 跨撒哈拉与地中海网络", sea: false, count: 1100000, track: "internal_continents" },
      { from: [112.4, -7.5], to: [136.5, 35.2], label: "东南亚海岛香料航线 ↔ 日本沿海港湾", sea: true, count: 1300000, track: "external_east_asia" }
    ],
    nodeIds: ["ilkhanate_indian_ocean", "europe_13_14c", "russia_13_14c", "india_13_14c", "southeast_asia_13_14c", "africa_13_14c", "americas_13_14c", "australia_13_14c", "japan_kamakura_muromachi"]
  },
  {
    label: "16 世纪 · 大西洋跨洋航线、印度洋航贸与全球各大区",
    histYear: "1800",
    tracks: ["external_east_asia", "out_of_africa"],
    briefs: [
      "大西洋与美洲：欧洲航海航线跨越北大西洋连接美洲，开启跨大西洋人员、作物与物资流动。",
      "印度洋、伊朗、南亚与东南亚：印度洋与东南亚贸易带成为海上商贸与航线交汇核心。",
      "欧洲、俄国与非洲：欧洲大西洋沿岸、俄国向东延伸及非洲沿海航站融入更广的跨区网络，澳洲保持既有格局。",
      "东亚周边：日本战国至安土桃山时期与周边海域航贸、朝鲜半岛及草原带保持各自进程。"
    ],
    popSpots: [
      { name: "欧洲与大西洋沿岸", coords: [4.0, 48.0], r: 86, intensity: 0.86 },
      { name: "南亚与东南亚贸易带", coords: [79.0, 21.0], r: 90, intensity: 0.9 }
    ],
    routes: [
      { from: [-9.0, 38.7], to: [113.5, 22.2], label: "伊比利亚/欧洲 → 印度洋与东亚沿海", sea: true, count: 3500000, track: "external_east_asia" },
      { from: [-9.0, 38.7], to: [-70.0, 18.0], label: "欧洲 → 美洲跨大西洋早期航线", sea: true, count: 4800000, track: "out_of_africa" },
      { from: [72.8, 19.0], to: [103.8, 1.3], label: "印度洋西岸 ↔ 马六甲与东南亚香料航路", sea: true, count: 2400000, track: "external_east_asia" },
      { from: [136.5, 35.2], to: [121.0, 14.6], label: "日本沿海与琉球海域 ↔ 东南亚/南海航贸", sea: true, count: 900000, track: "external_east_asia" }
    ],
    nodeIds: ["atlantic_maritime_16c", "europe_13_14c", "russia_13_14c", "india_13_14c", "southeast_asia_13_14c", "africa_13_14c", "americas_13_14c", "australia_13_14c", "japan_kamakura_muromachi"]
  },
  {
    label: "17 世纪 · 沙俄西伯利亚推进、英国商贸、日本江户与全球",
    histYear: "1800",
    tracks: ["external_east_asia", "internal_continents"],
    briefs: [
      "北亚与沙俄：沙俄勘察与拓殖向西伯利亚与北亚远东推进，留下俄国国家档案与界务文书。",
      "欧洲、英国与美洲：不列颠与欧洲商业公司在跨大西洋与印度洋扩大航线，美洲定居区与非洲沿海联系持续。",
      "南亚、东南亚与澳洲：南亚与东南亚贸易网络活跃，澳大利亚与太平洋保持区域分布及早期接触。",
      "东亚周边：日本江户幕府确立体制并在长崎维持对外商贸窗口，朝鲜半岛与草原带维持各自演进。"
    ],
    popSpots: [
      { name: "欧洲与北亚推进带", coords: [35.0, 56.0], r: 82, intensity: 0.82 },
      { name: "东亚与北亚接触带", coords: [120.0, 42.0], r: 100, intensity: 0.95 }
    ],
    routes: [
      { from: [80.0, 56.0], to: [122.0, 53.0], label: "西伯利亚 → 北亚远东推进", sea: false, count: 3000000, track: "external_east_asia" },
      { from: [-1.5, 52.0], to: [-74.0, 40.7], label: "不列颠/欧洲 → 北美与大西洋商贸航线", sea: true, count: 3800000, track: "out_of_africa" },
      { from: [-1.5, 52.0], to: [72.8, 19.0], label: "欧洲 → 印度洋与南亚商站航线", sea: true, count: 2600000, track: "external_east_asia" },
      { from: [129.9, 32.7], to: [103.8, 1.3], label: "长崎与日本海域 ↔ 东南亚/印度洋商贸", sea: true, count: 850000, track: "external_east_asia" }
    ],
    nodeIds: ["russia_siberia_amur_17c", "britain_global_trade_17c", "japan_edo_nagasaki_17c", "atlantic_maritime_16c", "india_13_14c", "southeast_asia_13_14c", "africa_13_14c", "americas_13_14c", "australia_13_14c"]
  },
  {
    label: "18 - 19 世纪 · 近代早期版图、美洲/非洲、印度/伊朗、俄国与澳洲",
    histYear: "1800",
    tracks: ["external_east_asia", "out_of_africa", "internal_continents"],
    briefs: [
      "美洲与大西洋：美洲沿海与定居区人口及跨大西洋移民规模显著扩大，非洲与欧洲也经历深刻变动。",
      "俄国、印度与伊朗：俄罗斯帝国向欧亚腹地与中亚延伸，印度洋港口、伊朗高原与南亚贸易体系重组。",
      "东南亚与澳洲：东南亚群岛航贸与澳大利亚沿海定居拓展推进，太平洋航线与移民增加。",
      "东亚周边：日本江户后期至明治维新开启近代转型，朝鲜半岛与蒙古草原亦经历各自时代变迁。"
    ],
    popSpots: [
      { name: "欧洲与大西洋沿岸", coords: [4.0, 48.0], r: 90, intensity: 0.9 },
      { name: "美洲沿海与殖民定居区", coords: [-75.0, 22.0], r: 85, intensity: 0.72 },
      { name: "南亚与东南亚贸易带", coords: [79.0, 21.0], r: 92, intensity: 0.92 },
      { name: "东亚与周边带", coords: [122.0, 36.0], r: 105, intensity: 0.98 }
    ],
    routes: [
      { from: [-9.0, 38.7], to: [-70.0, 18.0], label: "欧洲 → 美洲跨大西洋航线", sea: true, count: 12000000, track: "out_of_africa" },
      { from: [37.6, 55.7], to: [66.9, 39.7], label: "俄国欧亚腹地 → 中亚与北亚通道", sea: false, count: 4200000, track: "internal_continents" },
      { from: [72.8, 19.0], to: [151.2, -33.9], label: "印度洋/东南亚 ↔ 澳大利亚与太平洋航线", sea: true, count: 3100000, track: "out_of_africa" },
      { from: [52.0, 35.0], to: [72.8, 19.0], label: "伊朗高原 ↔ 南亚与波斯湾商贸走廊", sea: false, count: 2900000, track: "internal_continents" }
    ],
    nodeIds: ["americas_africa_atlantic_18c", "india_iran_maritime_18c", "russia_eurasia_18_19c", "southeast_asia_oceania_18_19c", "britain_global_trade_17c", "japan_edo_nagasaki_17c"]
  },
  {
    label: "20 - 21 世纪 · 现代全球人口与都市网络",
    histYear: "1994",
    tracks: ["out_of_africa", "internal_continents"],
    briefs: [
      "美洲、欧洲与大洋洲：北美、拉美与大洋洲都市带形成密集网络，跨洲移民与区域流动活跃。",
      "俄国、南亚与东南亚：东欧/俄罗斯都市分布与南亚、东南亚庞大人口及都市化并进。",
      "非洲与西亚/伊朗：撒哈拉以南非洲、北非与西亚/伊朗人口规模快速跃升，城市化加快。",
      "东亚周边：日本、韩国、蒙古等东亚区域与环太平洋都市网络深度互联。"
    ],
    popSpots: [
      { name: "东亚与环太平洋都市群", coords: [122.0, 34.0], r: 108, intensity: 1.0 },
      { name: "南亚人口稠密区", coords: [79.0, 22.5], r: 102, intensity: 1.0 },
      { name: "欧洲都市带", coords: [10.0, 48.0], r: 85, intensity: 0.82 },
      { name: "北美都市带", coords: [-92.0, 38.0], r: 88, intensity: 0.78 },
      { name: "拉美与撒哈拉以南非洲增长区", coords: [-52.0, -15.0], r: 85, intensity: 0.75 },
      { name: "西非与东非人口集聚区", coords: [8.0, 10.0], r: 82, intensity: 0.82 }
    ],
    routes: [
      { from: [10.0, 48.0], to: [-92.0, 38.0], label: "欧洲 ↔ 北美现代跨大西洋流动", sea: true, count: 22000000, track: "out_of_africa" },
      { from: [130.0, 35.0], to: [-118.0, 34.0], label: "东亚/环太平洋 ↔ 北美现代跨太平洋流动", sea: true, count: 18000000, track: "out_of_africa" },
      { from: [8.0, 10.0], to: [10.0, 48.0], label: "非洲 → 欧洲跨区域人口流动", sea: true, count: 11000000, track: "internal_continents" },
      { from: [79.0, 22.5], to: [55.0, 25.0], label: "南亚 → 中东/海湾现代劳务与人口流动", sea: true, count: 14000000, track: "internal_continents" }
    ],
    nodeIds: ["modern_global", "modern_east_asia_pacific", "modern_eurasia_russia", "modern_south_se_asia", "modern_africa_mideast", "modern_americas_oceania"]
  }
];
