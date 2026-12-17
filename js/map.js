// 地图底图、历史版图切片、上期残影、点击档案与缩放平移
const PALETTE = [
  "#2563eb", "#0d9488", "#d97706", "#7c3aed",
  "#db2777", "#4f46e5", "#059669", "#ca8a04",
  "#0284c7", "#9333ea", "#e11d48", "#16a34a"
];

function getEntityColor(props, idx) {
  const key = String((props && (props.NAME || props.name || props.PART_OF || props.part_of)) || idx);
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return PALETTE[hash % PALETTE.length];
}

const histGeoCache = new Map();
let worldLand = null;
let currentTransform = d3.zoomIdentity;

const svg = d3.select("#map");
const width = () => svg.node().clientWidth || 900;
const height = () => svg.node().clientHeight || 560;
const projection = d3.geoNaturalEarth1();
const pathGen = d3.geoPath().projection(projection);

const defs = svg.append("defs");
const gZoom = svg.append("g");
const gLand = gZoom.append("g");
const gGhostHist = gZoom.append("g");
const gHist = gZoom.append("g");
const gPop = gZoom.append("g");
const gRoutes = gZoom.append("g");
const gWalkers = gZoom.append("g");
const gNodes = gZoom.append("g");

const tooltip = d3.select("#tooltip");
const statusEl = document.getElementById("mapStatus");

function showTip(evt, html) {
  tooltip.html(html)
    .style("left", (evt.clientX + 14) + "px")
    .style("top", (evt.clientY + 14) + "px")
    .style("opacity", 1);
}
function hideTip() {
  tooltip.style("opacity", 0);
}

async function loadHistGeo(yearKey) {
  if (histGeoCache.has(yearKey)) {
    return histGeoCache.get(yearKey);
  }
  const urls = [
    `https://raw.githubusercontent.com/aourednik/historical-basemaps/master/geojson/world_${yearKey}.geojson`,
    `https://cdn.jsdelivr.net/gh/aourednik/historical-basemaps@master/geojson/world_${yearKey}.geojson`
  ];
  for (const url of urls) {
    try {
      const data = await d3.json(url);
      if (data && Array.isArray(data.features)) {
        histGeoCache.set(yearKey, data);
        return data;
      }
    } catch (_) {}
  }
  histGeoCache.set(yearKey, null);
  return null;
}

const zoomBehavior = d3.zoom()
  .scaleExtent([1, 8])
  .on("zoom", event => {
    currentTransform = event.transform;
    gZoom.attr("transform", currentTransform);
  });

svg.call(zoomBehavior);

function focusCoords(coords, scale = 2.4) {
  const w = width();
  const h = height();
  projection.fitSize([w - 24, h - 24], worldLand || { type: "Sphere" });
  projection.translate([w / 2, h / 2]);
  const pt = projection(coords);
  if (!pt) return;
  const tx = w / 2 - pt[0] * scale;
  const ty = h / 2 - pt[1] * scale;
  const t = d3.zoomIdentity.translate(tx, ty).scale(scale);
  svg.transition().duration(550).call(zoomBehavior.transform, t);
}

function resetZoom() {
  svg.transition().duration(450).call(zoomBehavior.transform, d3.zoomIdentity);
}

function showRegionDetail(props, era) {
  const card = document.getElementById("regionDetailCard");
  const body = document.getElementById("regionDetailBody");
  if (!card || !body) return;
  const p = props || {};
  const title = p.NAME || p.name || "未命名历史区域";
  const partOf = p.PART_OF || p.part_of || p.SUBJECTO || "无";
  const startYr = p.BEGIN || p.begin || "—";
  const endYr = p.END || p.end || "—";
  body.innerHTML = `
    <div style="font-size:13px;font-weight:600;color:#f8fafc;margin-bottom:4px;">${title}</div>
    <div><strong>时序切片：</strong>${era.histYear}（${era.label}）</div>
    <div><strong>归属/关联：</strong>${partOf}</div>
    <div><strong>记录区间：</strong>${startYr} ~ ${endYr}</div>
    <div style="margin-top:6px;color:#94a3b8;">注：底图不含现代国界线；东亚相关条目仅参考外部视角文献与档案。</div>
  `;
  card.style.display = "block";
}

function renderBaseAndPop(era, prevEra, layers) {
  const w = width();
  const h = height();
  svg.attr("viewBox", `0 0 ${w} ${h}`);
  projection.fitSize([w - 24, h - 24], worldLand || { type: "Sphere" });
  projection.translate([w / 2, h / 2]);

  if (worldLand) {
    gLand.selectAll("path.land")
      .data([worldLand])
      .join("path")
      .attr("class", "land")
      .attr("d", pathGen)
      .attr("fill", "#151f30")
      .attr("stroke", "#283852")
      .attr("stroke-width", 0.85);
  }

  const histData = histGeoCache.get(era.histYear);
  const ghostData = (prevEra && prevEra.histYear !== era.histYear) ? histGeoCache.get(prevEra.histYear) : null;

  gGhostHist.style("display", layers.histMap ? null : "none");
  const ghostFeatures = (ghostData && Array.isArray(ghostData.features)) ? ghostData.features : [];
  gGhostHist.selectAll("path.ghost-entity")
    .data(ghostFeatures, (d, i) => `ghost_${prevEra.histYear}_${i}`)
    .join("path")
    .attr("class", "ghost-entity")
    .attr("d", pathGen)
    .attr("fill", "none")
    .attr("stroke", "rgba(251, 191, 36, 0.35)")
    .attr("stroke-width", 0.8)
    .attr("stroke-dasharray", "3,3");

  gHist.style("display", layers.histMap ? null : "none");
  const histFeatures = (histData && Array.isArray(histData.features)) ? histData.features : [];
  gHist.selectAll("path.hist-entity")
    .data(histFeatures, (d, i) => `${era.histYear}_${i}`)
    .join("path")
    .attr("class", "hist-entity")
    .attr("d", pathGen)
    .attr("fill", (d, i) => getEntityColor(d.properties, i))
    .attr("fill-opacity", 0.34)
    .attr("stroke", (d, i) => getEntityColor(d.properties, i))
    .attr("stroke-opacity", 0.9)
    .attr("stroke-width", 0.9)
    .style("cursor", "pointer")
    .on("mousemove", (evt, d) => {
      const p = d.properties || {};
      const title = p.NAME || p.name || "未命名历史区域";
      const partOf = p.PART_OF || p.part_of || p.SUBJECTO || "";
      showTip(
        evt,
        `<strong>${title}</strong><br/><span style="color:#94a3b8">时期切片：${era.histYear}</span>${partOf ? `<br/>归属/关联：${partOf}` : ""}<br/><span style="color:#38bdf8;font-size:11px;">点击查看区域档案</span>`
      );
    })
    .on("click", (evt, d) => {
      evt.stopPropagation();
      showRegionDetail(d.properties, era);
    })
    .on("mouseleave", hideTip);

  gPop.style("display", layers.pop ? null : "none");
  defs.selectAll("radialGradient.pop-grad").remove();

  const spotsWithPos = era.popSpots.map((s, i) => {
    const p = projection(s.coords);
    return { ...s, id: `pop_${era.histYear}_${i}`, px: p ? p[0] : -999, py: p ? p[1] : -999 };
  }).filter(s => s.px > -200);

  spotsWithPos.forEach(s => {
    const grad = defs.append("radialGradient")
      .attr("class", "pop-grad")
      .attr("id", s.id);
    const alphaCore = Math.min(0.78, 0.2 + s.intensity * 0.58);
    const alphaMid = Math.min(0.42, s.intensity * 0.28);
    grad.append("stop").attr("offset", "0%").attr("stop-color", "#fbbf24").attr("stop-opacity", alphaCore);
    grad.append("stop").attr("offset", "55%").attr("stop-color", "#f97316").attr("stop-opacity", alphaMid);
    grad.append("stop").attr("offset", "100%").attr("stop-color", "#f97316").attr("stop-opacity", 0);
  });

  gPop.selectAll("circle.pop-spot")
    .data(spotsWithPos, d => d.id)
    .join("circle")
    .attr("class", "pop-spot")
    .attr("cx", d => d.px)
    .attr("cy", d => d.py)
    .attr("r", d => d.r * (w / 1000))
    .attr("fill", d => `url(#${d.id})`)
    .style("cursor", "pointer")
    .on("mousemove", (evt, d) => {
      showTip(evt, `<strong>${d.name}</strong><br/>相对人口密度指数：${Math.round(d.intensity * 100)}%`);
    })
    .on("mouseleave", hideTip);
}
