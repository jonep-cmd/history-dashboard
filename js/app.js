// 主控制器：时间阶段切换、逐站故事线步进、图层控制与面板联动
const layers = { histMap: true, pop: true, routes: true, nodes: true };
let currentEraIdx = 0;
let activeStory = "all";
let currentStopIdx = 0;
let activeNodeId = null;
let timer = null;

function render() {
  const era = ERAS[currentEraIdx];
  const prevEra = currentEraIdx > 0 ? ERAS[currentEraIdx - 1] : null;
  renderBaseAndPop(era, prevEra, layers);
  renderRoutesAndNodes(era, currentEraIdx, activeStory, activeNodeId, layers);
}

function getCurrentStoryObj() {
  return STORYLINES.find(s => s.id === activeStory) || STORYLINES[0];
}

function renderStopBar() {
  const stopBar = document.getElementById("stopBar");
  const story = getCurrentStoryObj();
  if (!story.stops || story.stops.length === 0) {
    stopBar.style.display = "none";
    return;
  }
  const stop = story.stops[currentStopIdx] || story.stops[0];
  stopBar.style.display = "flex";
  stopBar.innerHTML = `
    <button id="prevStopBtn">上一站</button>
    <span><strong>${currentStopIdx + 1}/${story.stops.length}</strong> · ${stop.title}</span>
    <button id="nextStopBtn">下一站</button>
    <button id="resetViewBtn" title="还原视角">还原</button>
  `;
  document.getElementById("prevStopBtn").onclick = () => goToStop((currentStopIdx - 1 + story.stops.length) % story.stops.length);
  document.getElementById("nextStopBtn").onclick = () => goToStop((currentStopIdx + 1) % story.stops.length);
  document.getElementById("resetViewBtn").onclick = resetZoom;
}

async function goToStop(stopIdx) {
  const story = getCurrentStoryObj();
  if (!story.stops || story.stops.length === 0) return;
  currentStopIdx = stopIdx;
  const stop = story.stops[currentStopIdx];
  if (typeof stop.eraIdx === "number") {
    await setEra(stop.eraIdx, false);
  }
  renderStopBar();
  if (Array.isArray(stop.coords)) {
    focusCoords(stop.coords, stop.scale || 2.3);
  }
}

// 初始化故事线按钮
const storyBar = document.getElementById("storyBar");
STORYLINES.forEach(st => {
  const btn = document.createElement("button");
  btn.className = "story-pill" + (st.id === activeStory ? " active" : "");
  btn.textContent = st.name;
  btn.onclick = async () => {
    activeStory = st.id;
    currentStopIdx = 0;
    document.querySelectorAll(".story-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("storyTag").textContent = st.id === "all" ? "" : st.name;
    if (st.stops && st.stops.length > 0) {
      await goToStop(0);
    } else {
      renderStopBar();
      resetZoom();
      render();
    }
  };
  storyBar.appendChild(btn);
});

// 初始化时间轴刻度
const ticksEl = document.getElementById("ticks");
ERAS.forEach((era, idx) => {
  const span = document.createElement("span");
  span.textContent = era.label.split("·")[0].trim();
  span.style.cursor = "pointer";
  span.onclick = () => setEra(idx);
  ticksEl.appendChild(span);
});

// 图层按钮
document.querySelectorAll(".layer-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.layer;
    layers[key] = !layers[key];
    btn.classList.toggle("active", layers[key]);
    render();
  });
});

document.getElementById("closeRegionBtn").addEventListener("click", () => {
  document.getElementById("regionDetailCard").style.display = "none";
});

const slider = document.getElementById("timeSlider");
slider.max = String(ERAS.length - 1);
slider.addEventListener("input", e => setEra(+e.target.value));

document.getElementById("prevStepBtn").addEventListener("click", () => {
  setEra((currentEraIdx - 1 + ERAS.length) % ERAS.length);
});
document.getElementById("nextStepBtn").addEventListener("click", () => {
  setEra((currentEraIdx + 1) % ERAS.length);
});
window.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") setEra((currentEraIdx - 1 + ERAS.length) % ERAS.length);
  if (e.key === "ArrowRight") setEra((currentEraIdx + 1) % ERAS.length);
});

const playBtn = document.getElementById("playBtn");
playBtn.addEventListener("click", () => {
  if (timer) {
    clearInterval(timer);
    timer = null;
    playBtn.textContent = "播放";
  } else {
    playBtn.textContent = "暂停";
    timer = setInterval(() => {
      const next = (currentEraIdx + 1) % ERAS.length;
      setEra(next);
    }, 2400);
  }
});

async function setEra(idx, updateStopIndex = true) {
  currentEraIdx = idx;
  slider.value = idx;
  const era = ERAS[idx];
  const prevEra = idx > 0 ? ERAS[idx - 1] : null;
  activeNodeId = era.nodeIds[0] || null;

  const story = getCurrentStoryObj();
  if (updateStopIndex && story.stops && story.stops.length > 0) {
    const matchedIdx = story.stops.findIndex(s => s.eraIdx === idx);
    if (matchedIdx >= 0) {
      currentStopIdx = matchedIdx;
      renderStopBar();
    }
  }

  document.getElementById("eraBadge").textContent = era.label;
  const summaryEl = document.getElementById("eraSummary");
if (Array.isArray(era.briefs) && era.briefs.length > 0) {
  summaryEl.innerHTML = `<ul class="brief-list">${era.briefs.map(b => `<li>${b}</li>`).join("")}</ul>`;
} else {
  summaryEl.textContent = era.summary || "";
}


  const listEl = document.getElementById("eventList");
  listEl.innerHTML = "";
  era.nodeIds.forEach(id => {
    const n = NODES[id];
    if (!n) return;
    const div = document.createElement("div");
    div.className = "milestone-item" + (id === activeNodeId ? " active" : "");
    div.innerHTML = `
      <div class="milestone-meta">${n.time} · ${n.source}</div>
      <div class="milestone-title">${n.title}</div>
      <div class="milestone-desc">${n.desc}</div>
    `;
    div.onclick = () => {
      activeNodeId = id;
      document.querySelectorAll(".milestone-item").forEach(el => el.classList.remove("active"));
      div.classList.add("active");
      if (Array.isArray(n.coords)) {
        focusCoords(n.coords, 2.3);
      }
      render();
    };
    listEl.appendChild(div);
  });

  statusEl.textContent = `正在加载历史底图 (${era.histYear})...`;
  await loadHistGeo(era.histYear);
  if (prevEra && prevEra.histYear !== era.histYear) {
    await loadHistGeo(prevEra.histYear);
  }
  const cached = histGeoCache.get(era.histYear);
  statusEl.textContent = cached
    ? `历史版图: ${era.histYear} (${cached.features.length} 区)${prevEra && prevEra.histYear !== era.histYear ? ` · 上期残影: ${prevEra.histYear}` : ""}`
    : `历史底图 (${era.histYear}) 暂不可达，显示自然地理底图`;
  render();
}

d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json")
  .then(topo => {
    worldLand = topojson.feature(topo, topo.objects.land);
    setEra(0);
  })
  .catch(() => {
    setEra(0);
  });

window.addEventListener("resize", render);
