// 迁徙小人计数（≤ 500万算 1 个）、累积轨迹与观察节点渲染
function getWalkerCount(population) {
  const n = Number(population) || 0;
  if (n <= 5_000_000) return 1;
  return Math.ceil(n / 5_000_000);
}

function formatPop(population) {
  const n = Number(population) || 0;
  if (n >= 10_000) return `${Math.round(n / 10_000)} 万`;
  return `${n.toLocaleString()} 人`;
}

function getCumulativeRoutes(eraIdx, activeStory) {
  const list = [];
  for (let e = 0; e <= eraIdx; e++) {
    const era = ERAS[e];
    const isCurrent = e === eraIdx;
    (era.routes || []).forEach((r, rIdx) => {
      const matchesStory = activeStory === "all" || r.track === activeStory;
      list.push({
        ...r,
        matchesStory,
        eraLabel: era.label.split("·")[0].trim(),
        isCurrent,
        id: `route_e${e}_r${rIdx}`
      });
    });
  }
  return list;
}

function renderRoutesAndNodes(era, eraIdx, activeStory, activeNodeId, layers) {
  gRoutes.style("display", layers.routes ? null : "none");
  gWalkers.style("display", layers.routes ? null : "none");

  const allRoutes = getCumulativeRoutes(eraIdx, activeStory);
  const routePaths = allRoutes.map(r => {
    const p1 = projection(r.from);
    const p2 = projection(r.to);
    if (!p1 || !p2) return null;
    const mx = (p1[0] + p2[0]) / 2;
    const my = (p1[1] + p2[1]) / 2 - Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) * 0.16;
    const walkers = getWalkerCount(r.count);
    return {
      ...r,
      walkers,
      d: `M${p1[0]},${p1[1]} Q${mx},${my} ${p2[0]},${p2[1]}`
    };
  }).filter(Boolean);

  gRoutes.selectAll("path.route")
    .data(routePaths, d => d.id)
    .join("path")
    .attr("class", "route")
    .attr("id", d => d.id)
    .attr("d", d => d.d)
    .attr("fill", "none")
    .attr("stroke", d => d.sea ? "#38bdf8" : "#a78bfa")
    .attr("stroke-width", d => d.isCurrent ? (d.matchesStory ? 2.3 : 1.4) : 1.2)
    .attr("stroke-dasharray", d => d.sea ? "5,4" : (d.isCurrent ? null : "2,3"))
    .attr("opacity", d => !d.matchesStory ? 0.12 : (d.isCurrent ? 0.92 : 0.38))
    .on("mousemove", (evt, d) => {
      showTip(
        evt,
        `<strong>${d.label}</strong><br/>阶段：${d.eraLabel}（${d.isCurrent ? "当前活跃" : "前期累积"}）<br/>类型：${d.sea ? "跨海/沿海航线" : "陆路/绿洲/草原通道"}<br/>估算规模：约 ${formatPop(d.count)}（${d.walkers} 个小人）`
      );
    })
    .on("mouseleave", hideTip);

  gWalkers.selectAll("*").remove();
  routePaths.forEach(r => {
    if (!r.matchesStory) return;
    const dur = r.sea ? 7.5 : 6.5;
    const walkerOpacity = r.isCurrent ? 1 : 0.42;
    for (let k = 0; k < r.walkers; k++) {
      const beginOffset = -(k * (dur / r.walkers)).toFixed(2);
      const g = gWalkers.append("g")
        .attr("opacity", walkerOpacity)
        .style("cursor", "pointer")
        .on("mousemove", evt => {
          showTip(
            evt,
            `<strong>${r.label}</strong><br/>阶段：${r.eraLabel}（${r.isCurrent ? "当前活跃" : "前期累积"}）<br/>估算规模：约 ${formatPop(r.count)}<br/>图示：${r.walkers} 个小人（≤ 500万算 1 个）`
          );
        })
        .on("mouseleave", hideTip);

      g.append("circle")
        .attr("cx", 0)
        .attr("cy", -5)
        .attr("r", r.isCurrent ? 2.6 : 2.1)
        .attr("fill", "#fef08a");

      g.append("path")
        .attr("d", "M-3.4,0.5 C-3.4,-1.5 3.4,-1.5 3.4,0.5 L2.6,4.8 L-2.6,4.8 Z")
        .attr("fill", r.sea ? "#38bdf8" : "#facc15")
        .attr("stroke", "#0f172a")
        .attr("stroke-width", 0.6);

      const anim = document.createElementNS("http://www.w3.org/2000/svg", "animateMotion");
      anim.setAttribute("dur", `${dur}s`);
      anim.setAttribute("repeatCount", "indefinite");
      anim.setAttribute("begin", `${beginOffset}s`);
      const mpath = document.createElementNS("http://www.w3.org/2000/svg", "mpath");
      mpath.setAttribute("href", `#${r.id}`);
      anim.appendChild(mpath);
      g.node().appendChild(anim);
    }
  });

  gNodes.style("display", layers.nodes ? null : "none");
  const activeNodes = era.nodeIds.map(id => {
    const n = NODES[id];
    if (!n) return null;
    const p = projection(n.coords);
    return p ? { id, ...n, px: p[0], py: p[1] } : null;
  }).filter(Boolean);

  const nodeGroups = gNodes.selectAll("g.node-g")
    .data(activeNodes, d => d.id)
    .join("g")
    .attr("class", "node-g")
    .attr("transform", d => `translate(${d.px},${d.py})`)
    .style("cursor", "pointer")
    .on("mousemove", (evt, d) => {
      showTip(evt, `<strong>${d.title}</strong><br/><span style="color:#94a3b8">${d.time} · ${d.source}</span><br/>${d.desc}`);
    })
    .on("mouseleave", hideTip);

  nodeGroups.selectAll("circle.pulse-ring")
    .data(d => [d])
    .join("circle")
    .attr("class", "pulse-ring")
    .attr("r", d => d.id === activeNodeId ? 12 : 8)
    .attr("fill", d => d.id === activeNodeId ? "rgba(245, 158, 11, 0.25)" : "rgba(56, 189, 248, 0.22)")
    .attr("stroke", d => d.id === activeNodeId ? "#f59e0b" : "#38bdf8")
    .attr("stroke-width", 1.3);

  nodeGroups.selectAll("circle.dot")
    .data(d => [d])
    .join("circle")
    .attr("class", "dot")
    .attr("r", 4)
    .attr("fill", "#f8fafc");
}
