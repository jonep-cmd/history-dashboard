// 细化后的 16 个全球连续时序阶段
// 原则：全球视角；每期多条全球简报与多条全球里程碑；只不用中国内部资料
const ERAS = [
  {
    label: "约 7万年前 · 东非高地集聚与出发",
    histYear: "bc10000",
    tracks: ["out_of_africa"],
    briefs: [
      "非洲：早期智人主干在东非高地与裂谷带集聚，南部非洲沿海亦保留早期人群分布，并向红海方向推进。",
      "欧洲与西亚：此时欧亚西部与西亚处于旧石器早期自然环境，现代智人主干尚未抵达。",
      "美洲与大洋洲：白令陆桥、美洲与萨胡尔尚无现代智人定居记录。",
      "东亚与周边：尚处远古自然地理阶段，现代智人主干尚未到达。"
    ],
    popSpots: [
      { name: "东非高地与裂谷带", coords: [37.5, 4.5], r: 75, intensity: 0.85 },
      { name: "南部非洲沿海", coords: [24.0, -31.0], r: 55, intensity: 0.45 }
    ],
    routes: [
      { from: [37.5, 4.5], to: [43.5, 13.0], label: "东非 → 红海门户", sea: false, count: 100000, track: "out_of_africa" }
    ],
    nodeIds: ["east_africa", "southern_africa_early", "global_prehistory_frame"]
  },
  {
    label: "约 6万年前 · 跨红海进入西亚混合带",
    histYear: "bc10000",
    tracks: ["out_of_africa"],
    briefs: [
      "非洲：东非与红海沿岸持续作为向外扩散的门户与人群源地。",
      "西亚与近东：人群跨越红海进入黎凡特与波斯湾边缘，与当地古人类发生接触与混合。",
      "欧洲、美洲与澳洲：欧洲尚处旧石器早期，美洲与萨胡尔尚未有人类抵达。",
      "东亚与周边：扩散主干尚在西亚推进，尚未到达东亚。"
    ],
    popSpots: [
      { name: "东非与红海沿岸", coords: [39.5, 9.0], r: 70, intensity: 0.65 },
      { name: "黎凡特与波斯湾边缘", coords: [44.0, 29.0], r: 65, intensity: 0.58 }
    ],
    routes: [
      { from: [43.5, 13.0], to: [44.0, 29.0], label: "红海门户 → 西亚接触带", sea: false, count: 200000, track: "out_of_africa" }
    ],
    nodeIds: ["levant_contact", "east_africa", "southern_africa_early"]
  },
  {
    label: "约 5万年前 · 沿南亚与东南亚陆架推进",
    histYear: "bc10000",
    tracks: ["out_of_africa"],
    briefs: [
      "南亚与东南亚：自西亚出发沿南亚沿海向东南亚与巽他陆架门户推进。",
      "非洲与西亚：东非与西亚走廊保持早期人群分布与扩散接续。",
      "欧洲与美洲：欧洲处于旧石器早期过渡阶段，美洲尚未有人群进入。",
      "东亚与周边：南亚与巽他陆架沿海扩散向东延伸，为后续向北与跨海提供基础。"
    ],
    popSpots: [
      { name: "黎凡特与波斯湾边缘", coords: [44.0, 29.0], r: 65, intensity: 0.55 },
      { name: "南亚与巽他陆架沿海", coords: [85.0, 14.0], r: 85, intensity: 0.65 }
    ],
    routes: [
      { from: [44.0, 29.0], to: [85.0, 14.0], label: "西亚 → 南亚沿海扩散", sea: false, count: 150000, track: "out_of_africa" },
      { from: [85.0, 14.0], to: [104.0, 3.0], label: "南亚 → 东南亚/巽他门户", sea: false, count: 140000, track: "out_of_africa" }
    ],
    nodeIds: ["indo_pacific_shelf", "levant_contact", "east_africa"]
  },
  {
    label: "约 4.5万年前 · 跨海抵萨胡尔与澳洲内部沿海扩散",
    histYear: "bc10000",
    tracks: ["out_of_africa", "internal_continents"],
    briefs: [
      "大洋洲/澳洲：由东南亚跨海抵达萨胡尔北端，随后在澳洲内部沿东南与西南海岸线向南延伸。",
      "非洲与西亚：非洲与西亚继续维持早期定居与向外辐射基础。",
      "美洲：白令陆桥尚在冰期演变中，美洲暂无现代智人定居。",
      "东亚与周边：东南亚跨海分支南下进入萨胡尔，各区域维持旧石器阶段分布。"
    ],
    popSpots: [
      { name: "萨胡尔与澳洲沿海", coords: [135.0, -22.0], r: 78, intensity: 0.55 }
    ],
    routes: [
      { from: [104.0, 3.0], to: [135.0, -12.0], label: "东南亚 → 萨胡尔北端跨海", sea: true, count: 80000, track: "out_of_africa" },
      { from: [135.0, -12.0], to: [149.0, -34.0], label: "澳洲北端 → 东南部海岸", sea: false, count: 100000, track: "internal_continents" },
      { from: [135.0, -12.0], to: [116.0, -32.0], label: "澳洲北端 → 西南部海岸", sea: false, count: 80000, track: "internal_continents" }
    ],
    nodeIds: ["sahul_crossing", "indo_pacific_shelf", "southern_africa_early"]
  },
  {
    label: "约 4万 - 3.5万年前 · 自西亚分赴欧洲与东亚",
    histYear: "bc10000",
    tracks: ["out_of_africa"],
    briefs: [
      "欧洲：人群自西亚向西进入南欧与多瑙河流域，开启欧洲旧石器晚期扩散。",
      "非洲与澳洲：非洲与澳洲沿海保持既有早期分布。",
      "美洲：美洲大陆仍处于末次冰期盛期前的无人阶段。",
      "东亚与周边：西亚向东扩散的一支进入东亚中纬度河谷与沿海地带。"
    ],
    popSpots: [
      { name: "南欧与多瑙河流域", coords: [16.0, 44.0], r: 70, intensity: 0.58 },
      { name: "东亚中纬度河谷与沿海", coords: [114.0, 32.0], r: 85, intensity: 0.68 }
    ],
    routes: [
      { from: [44.0, 29.0], to: [16.0, 44.0], label: "西亚 → 欧洲", sea: false, count: 300000, track: "out_of_africa" },
      { from: [44.0, 29.0], to: [114.0, 32.0], label: "西亚 → 东亚", sea: false, count: 350000, track: "out_of_africa" }
    ],
    nodeIds: ["europe_paleo", "levant_contact", "sahul_crossing"]
  },
  {
    label: "约 2万 - 1.5万年前 · 经白令陆桥进入北美",
    histYear: "bc10000",
    tracks: ["out_of_africa", "internal_continents"],
    briefs: [
      "美洲：人群经白令门户与白令陆桥进入阿拉斯加及北美西部/中部，开启美洲人类定居史。",
      "欧洲与非洲：欧洲与非洲在冰期气候波动下维持区域性聚落与走廊。",
      "澳洲：澳洲内部沿海扩散延续。",
      "东亚与周边：人群自东亚向东北亚与白令门户推进，跨过白令陆桥进入美洲。"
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
    nodeIds: ["beringia_americas", "europe_paleo", "sahul_crossing"]
  },
  {
    label: "约 1.5万 - 1万年前 · 美洲内部向东岸、中美与南美扩散",
    histYear: "bc10000",
    tracks: ["internal_continents"],
    briefs: [
      "美洲：在美洲内部由北美向大西洋沿岸、中美洲、安第斯山脉及亚马逊流域分支扩散。",
      "欧亚与非洲：进入全新世过渡期，西亚、南亚与地中海周边人群分布逐步扩展。",
      "澳洲：澳洲内部扩散已覆盖主要海岸与适宜地带。",
      "东亚与周边：跨白令扩散主干已进入美洲，各区域迈向全新世新石器早期。"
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
    nodeIds: ["beringia_americas", "sahul_crossing", "east_africa"]
  },
  {
    label: "约前 3500 - 前 500 年 · 古典版图、非洲班图与近东/南亚/伊朗",
    histYear: "bc500",
    tracks: ["internal_continents", "external_east_asia"],
    briefs: [
      "西亚与尼罗河：美索不达米亚两河流域与尼罗河河谷形成早期城市与跨区域交流网络。",
      "伊朗与南亚：伊朗高原连接西亚、中亚与印度河—恒河定居带，区域贸易与文化往来活跃。",
      "非洲与美洲：非洲内部由西非/中非向东非与南部扩散（班图迁徙）；中美洲与安第斯定居农业发展。",
      "东亚与周边：北方草原、朝鲜半岛与日本列岛同步开展青铜与早期农业/海洋交流。"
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
      { from: [44.4, 33.3], to: [78.0, 26.5], label: "西亚 → 印度河定居带", sea: false, count: 900000, track: "out_of_africa" }
    ],
    nodeIds: ["mesopotamia_nile", "iran_plateau_early", "india_classical", "bantu_africa_spread"]
  },
  {
    label: "公元 1 - 3 世纪 · 北欧南下、伊朗/印度商路与日本早期聚落",
    histYear: "200",
    tracks: ["internal_continents", "external_east_asia"],
    briefs: [
      "欧洲与地中海：地中海世界与高卢、意大利定居密集；欧洲内部北欧（挪威/丹麦）向日耳曼与不列颠延伸。",
      "伊朗、中亚与南亚：伊朗高原、河中绿洲与恒河/德干定居带维持商贸与文化往来。",
      "非洲与美洲：班图迁徙持续向南推进；中美洲与安第斯区域文明兴盛。",
      "东亚与周边：日本列岛弥生向古坟早期过渡，朝鲜半岛与草原带维持跨区往来，欧亚商路连接东西。"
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
      { from: [108.9, 34.3], to: [66.9, 39.7], label: "东亚绿洲 → 中亚商路", sea: false, count: 2200000, track: "external_east_asia" }
    ],
    nodeIds: ["norse_germanic_south", "india_classical", "japan_early_polity", "bantu_africa_spread"]
  },
  {
    label: "4 - 6 世纪 · 北欧/日耳曼向罗马地中海推进与中亚/东亚互动",
    histYear: "200",
    tracks: ["internal_continents", "external_east_asia"],
    briefs: [
      "欧洲与地中海：北欧与日耳曼人群持续向南深入罗马地中海与意大利/高卢世界，重塑欧洲人口与政局。",
      "中亚与伊朗：河中绿洲与伊朗高原成为横跨欧亚商旅与人群流动的重要枢纽。",
      "非洲与美洲：南部非洲班图扩散继续；美洲各区域保持独立演进。",
      "东亚与周边：中亚商路与草原政体互动频繁，日本古坟时代与朝鲜半岛政体之间人员、器物与制度交流活跃。"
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
    nodeIds: ["norse_germanic_south", "central_asia_steppe", "japan_early_polity", "bantu_africa_spread"]
  },
  {
    label: "7 - 9 世纪 · 伊朗/伊斯兰商贸网、日本奈良—平安与东海航路",
    histYear: "1300",
    tracks: ["external_east_asia"],
    briefs: [
      "中东、伊朗与印度洋：伊朗高原与伊斯兰商贸网络连接中亚、波斯湾与印度洋沿岸贸易。",
      "欧洲与非洲：欧洲与地中海沿岸、非洲东岸及印度洋航线互动增加，班图扩散持续推进。",
      "美洲与澳洲：美洲区域中心持续演进，澳洲维持原有生态与定居格局。",
      "东亚与周边：日本奈良—平安时期律令与文化发展，东海航线连接日本列岛、朝鲜半岛与周边海域。"
    ],
    popSpots: [
      { name: "中东与伊朗高原", coords: [53.0, 33.0], r: 80, intensity: 0.84 },
      { name: "东亚与日本列岛航路带", coords: [124.0, 34.0], r: 96, intensity: 0.92 }
    ],
    routes: [
      { from: [71.5, 42.5], to: [52.0, 35.0], label: "中亚 → 伊朗高原与波斯通道", sea: false, count: 1800000, track: "external_east_asia" },
      { from: [118.8, 32.0], to: [135.8, 35.0], label: "东海 → 日本列岛航线", sea: true, count: 1200000, track: "external_east_asia" }
    ],
    nodeIds: ["persia_islamic_network", "central_asia_steppe", "japan_nara_heian", "bantu_africa_spread"]
  },
  {
    label: "12 - 14 世纪 · 中世纪版图、伊朗伊利汗国、印度洋与日本",
    histYear: "1300",
    tracks: ["external_east_asia"],
    briefs: [
      "伊朗、中亚与印度洋：伊朗伊利汗国与欧亚陆路同印度洋—南海海上航线相连，波斯与游记文献留下详实记录。",
      "欧洲与非洲：西欧与地中海沿岸城市与贸易活跃，非洲东岸与撒哈拉商路参与跨区域交换。",
      "美洲与澳洲：美洲各文明区独立发展，澳洲保持区域分布。",
      "东亚与周边：蒙古草原势力扩展，日本镰仓—室町过渡期与高丽、东南亚及印度洋海域往来持续。"
    ],
    popSpots: [
      { name: "西欧与地中海沿岸", coords: [8.0, 45.0], r: 85, intensity: 0.82 },
      { name: "中东与印度洋沿岸", coords: [55.0, 25.0], r: 80, intensity: 0.82 },
      { name: "南亚与东南亚港湾", coords: [80.0, 20.0], r: 90, intensity: 0.88 },
      { name: "东亚与日本/草原带", coords: [122.0, 36.0], r: 98, intensity: 0.94 }
    ],
    routes: [
      { from: [58.0, 36.0], to: [116.4, 39.9], label: "伊朗/伊利汗国 ↔ 欧亚陆路", sea: false, count: 3200000, track: "external_east_asia" },
      { from: [55.0, 24.0], to: [113.2, 23.1], label: "波斯湾/印度洋 → 南海航线", sea: true, count: 2800000, track: "external_east_asia" }
    ],
    nodeIds: ["ilkhanate_indian_ocean", "japan_kamakura_muromachi", "persia_islamic_network", "bantu_africa_spread"]
  },
  {
    label: "16 世纪 · 大西洋跨洋航线、印度洋航贸与东亚海域",
    histYear: "1800",
    tracks: ["external_east_asia", "out_of_africa"],
    briefs: [
      "大西洋与美洲：欧洲航海航线跨越北大西洋连接美洲，开启跨大西洋人员、作物与物资流动。",
      "印度洋、伊朗与南亚：印度洋与东南亚贸易带成为海上商贸与航线交汇核心。",
      "欧洲与非洲：欧洲大西洋沿岸与非洲沿海航站融入远洋航路网络。",
      "东亚与周边：日本战国至安土桃山时期与周边海域航贸、朝鲜半岛及草原带保持各自进程。"
    ],
    popSpots: [
      { name: "欧洲与大西洋沿岸", coords: [4.0, 48.0], r: 86, intensity: 0.86 },
      { name: "南亚与东南亚贸易带", coords: [79.0, 21.0], r: 90, intensity: 0.9 }
    ],
    routes: [
      { from: [-9.0, 38.7], to: [113.5, 22.2], label: "伊比利亚/欧洲 → 印度洋与东亚沿海", sea: true, count: 3500000, track: "external_east_asia" },
      { from: [-9.0, 38.7], to: [-70.0, 18.0], label: "欧洲 → 美洲跨大西洋早期航线", sea: true, count: 4800000, track: "out_of_africa" }
    ],
    nodeIds: ["atlantic_maritime_16c", "japan_kamakura_muromachi", "ilkhanate_indian_ocean"]
  },
  {
    label: "17 世纪 · 沙俄西伯利亚推进、英国商贸与日本江户",
    histYear: "1800",
    tracks: ["external_east_asia"],
    briefs: [
      "北亚与沙俄：沙俄勘察与拓殖向西伯利亚与黑龙江流域推进，留下俄国国家档案与界务文书。",
      "欧洲与英国：不列颠与欧洲商业公司在跨大西洋与印度洋扩大航线与商贸联系。",
      "非洲与美洲：非洲沿海贸易、跨大西洋航线与美洲定居区持续发展。",
      "东亚与周边：日本江户幕府确立体制并在长崎维持对外商贸窗口，朝鲜半岛与草原带维持各自演进。"
    ],
    popSpots: [
      { name: "欧洲与北亚推进带", coords: [35.0, 56.0], r: 82, intensity: 0.82 },
      { name: "东亚与北亚接触带", coords: [120.0, 42.0], r: 100, intensity: 0.95 }
    ],
    routes: [
      { from: [80.0, 56.0], to: [122.0, 53.0], label: "西伯利亚 → 黑龙江北疆推进", sea: false, count: 3000000, track: "external_east_asia" }
    ],
    nodeIds: ["russia_siberia_amur_17c", "britain_global_trade_17c", "japan_edo_nagasaki_17c", "atlantic_maritime_16c"]
  },
  {
    label: "18 - 19 世纪 · 近代早期版图、美洲/非洲与印度洋/伊朗",
    histYear: "1800",
    tracks: ["external_east_asia", "out_of_africa"],
    briefs: [
      "美洲与大西洋：美洲沿海与定居区人口及跨大西洋移民规模显著扩大，非洲与欧洲也经历深刻变动。",
      "印度洋、伊朗与南亚：印度洋港口、伊朗高原与南亚贸易体系在近代全球航运中保持重要地位。",
      "沙俄与北亚：西伯利亚与北亚交通、勘察与边疆往来持续延伸。",
      "东亚与周边：日本江户后期至明治维新开启近代转型，朝鲜半岛与蒙古草原亦经历各自时代变迁。"
    ],
    popSpots: [
      { name: "欧洲与大西洋沿岸", coords: [4.0, 48.0], r: 90, intensity: 0.9 },
      { name: "美洲沿海与殖民定居区", coords: [-75.0, 22.0], r: 85, intensity: 0.72 },
      { name: "南亚与东南亚贸易带", coords: [79.0, 21.0], r: 92, intensity: 0.92 },
      { name: "东亚与周边带", coords: [122.0, 36.0], r: 105, intensity: 0.98 }
    ],
    routes: [
      { from: [-9.0, 38.7], to: [-70.0, 18.0], label: "欧洲 → 美洲跨大西洋航线", sea: true, count: 12000000, track: "out_of_africa" }
    ],
    nodeIds: ["americas_africa_atlantic_18c", "india_iran_maritime_18c", "russia_siberia_amur_17c", "japan_edo_nagasaki_17c"]
  },
  {
    label: "20 - 21 世纪 · 现代全球人口与都市网络",
    histYear: "1994",
    tracks: ["out_of_africa", "internal_continents"],
    briefs: [
      "北美、欧洲与拉美：北美与欧洲都市带形成密集网络，拉美人口持续增长并参与跨洲流动。",
      "非洲与南亚：撒哈拉以南非洲、西非/东非与南亚人口规模快速跃升，成为全球人口重心之一。",
      "澳洲与太平洋：大洋洲与环太平洋航线融入全球交通与移民网络。",
      "东亚与周边：日本、韩国、蒙古等东亚区域与环太平洋都市网络深度互联。"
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
      { from: [114.0, 31.0], to: [-118.0, 34.0], label: "东亚 ↔ 北美现代跨太平洋流动", sea: true, count: 18000000, track: "out_of_africa" }
    ],
    nodeIds: ["modern_global", "modern_east_asia_pacific", "americas_africa_atlantic_18c", "india_iran_maritime_18c"]
  }
];
