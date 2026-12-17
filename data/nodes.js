// 关键节点与东亚纯外部视角条目（不依赖本土自称）
const NODES = {
  east_africa: { time: "约 7万年前", title: "东非起点", coords: [37.5, 4.5], source: "古人类学/遗传学", desc: "现代智人主干扩散的起点区域。" },
  levant_contact: { time: "约 6万 - 5万年前", title: "西亚与古人类混合带", coords: [44.0, 29.0], source: "考古与古DNA", desc: "走出非洲后与尼安德特人发生基因混合的走廊。" },
  sahul_crossing: { time: "约 4.5万年前", title: "跨海抵达萨胡尔", coords: [135.0, -22.0], source: "考古遗址", desc: "早期航海与跨海扩散进入澳大利亚/新几内亚陆块。" },
  europe_paleo: { time: "约 4万年前", title: "欧洲早期定居区", coords: [16.0, 44.0], source: "旧石器考古", desc: "早期现代人群进入欧洲大陆。" },
  beringia_americas: { time: "约 2万 - 1万年前", title: "白令与美洲扩散", coords: [-105.0, 39.0], source: "考古与遗传学", desc: "经白令陆桥进入美洲并逐步向南扩散。" },
  mesopotamia_nile: { time: "约前 3500 - 前 1000 年", title: "两河与尼罗河定居核心", coords: [44.4, 33.3], source: "楔形文字与埃及铭文", desc: "早期城市、文字与跨区域外交网络兴起。" },
  ext_cina_seres: { time: "约前 4世纪 - 公元 3世纪", title: "[外部称谓] 印度 Cīna 与希腊罗马 Seres", coords: [108.9, 34.3], source: "印度《政事论》/ 希腊罗马地理志", desc: "南亚与地中海文献以 Cīna / Seres 记录东方丝绸与产区。" },
  ext_sogdian_turkic: { time: "4 - 6 世纪", title: "[外部记录] 粟特信札与突厥 Tabgach 碑铭", coords: [104.0, 40.0], source: "粟特文书 / 鄂尔浑突厥碑铭", desc: "粟特商队文书记录东方商贸与变局；突厥碑铭以 Tabgach 称呼北方定居政体。" },
  ext_talas_persia: { time: "7 - 9 世纪", title: "[外部记录] 波斯/阿拉伯史书中的中亚接触", coords: [71.5, 42.5], source: "泰伯里等波斯-阿拉伯史料", desc: "从中亚与波斯视角记录跨区域军事与工匠技术传播。" },
  ext_enin_japan: { time: "9 世纪中叶", title: "[外部观察] 日本僧侣巡礼日记", coords: [118.8, 32.0], source: "圆仁《入唐求法巡礼行记》", desc: "以域外旅行者第一手记录运河、城市、市集与社会秩序变化。" },
  ext_rashid_ibn: { time: "13 - 14 世纪", title: "[外部记录] 伊利汗国《史集》与伊本·白图泰", coords: [116.4, 39.9], source: "波斯文《史集》/ 阿拉伯游记", desc: "从波斯蒙古帝国与伊斯兰世界视角记录 Khitai / Manzi 与沿海港口。" },
  ext_russia_nerchinsk: { time: "17 世纪", title: "[外部档案] 沙俄西伯利亚档案与《尼布楚条约》", coords: [122.0, 53.0], source: "俄国国家档案与条约文本", desc: "从北亚黑龙江流域向南推进，留下俄文勘察报告与界务文书。" },
  ext_european_maritime: { time: "16 - 18 世纪", title: "[外部档案] 葡西荷东印度公司与使团记录", coords: [113.5, 22.2], source: "欧洲商馆账本与航海档案", desc: "从沿海贸易与白银流动视角记录东南沿海与外部联系。" },
  modern_global: { time: "20 - 21 世纪", title: "全球化人口与城市网络", coords: [0.0, 20.0], source: "现代人口与交通数据", desc: "全球人口规模跃升，跨洲流动与都市圈形成。" }
};
