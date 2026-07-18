(function () {
  const data = window.CMB_DASHBOARD_DATA;
  const chengduMap = window.CMB_CHENGDU_MAP;
  const state = {
    view: "home",
    district: "all",
    industryTab: "chain",
    industryCustomer: "zhihang",
    policyTab: "industry",
    policyChain: "ai",
    policyCustomer: "xiangxiang",
    customerLayer: "upper",
    customer: "xiangxiang",
    mapZoom: 1,
    selectedMapPoint: null,
    filters: { industry: "all", scale: "all", qualityOnly: false },
    followPlans: new Set(),
    scriptCustomer: "xiangxiang",
    toastTimer: null
  };

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  const markerOffsets = {
    gaoxin: [[0, -22], [24, 3], [-21, 13], [31, -12]],
    wuhou: [[-11, -10], [15, 8], [2, 23]],
    shuangliu: [[-16, -5], [17, 13]],
    jinjiang: [[-8, -13], [17, 5], [27, -17]]
  };

  function mapAnchor(districtId) {
    if (districtId === "gaoxin") return chengduMap.businessZones[0].label;
    return chengduMap.districts.find((district) => district.businessId === districtId)?.center || [500, 350];
  }

  function markerPosition(point) {
    const districtPoints = data.mapPoints.filter((item) => item.district === point.district);
    const index = districtPoints.findIndex((item) => item.id === point.id);
    const anchor = mapAnchor(point.district);
    const offsets = markerOffsets[point.district] || [[0, 0]];
    const offset = offsets[Math.max(0, index) % offsets.length];
    return [anchor[0] + offset[0], anchor[1] + offset[1]];
  }

  function districtPathMarkup(interactive = true) {
    return chengduMap.districts.map((district) => {
      const canSelect = interactive && district.businessId;
      const selected = district.businessId && district.businessId === state.district;
      return `
        <path
          class="chengdu-district ${canSelect ? "is-interactive" : ""} ${selected ? "active" : ""}"
          d="${district.path}"
          ${canSelect ? `data-district="${district.businessId}"` : ""}
        ><title>${district.name}</title></path>
      `;
    }).join("");
  }

  function companyMarkerMarkup(points, interactive = true, mini = false) {
    return points.map((point) => {
      const [x, y] = markerPosition(point);
      const selected = point.id === state.selectedMapPoint;
      const radius = mini
        ? ({ small: 11, medium: 15, large: 19 }[point.scale] || 15)
        : ({ small: 5, medium: 7, large: 10 }[point.scale] || 7);
      return `
        <g
          class="company-marker ${point.color} ${point.scale} ${selected ? "selected" : ""}"
          transform="translate(${x} ${y})"
          ${interactive ? `data-map-point="${point.id}" role="button" tabindex="0" aria-label="${point.name}，${point.industry}，${point.scaleLabel}企业"` : ""}
        >
          <circle class="marker-hit" r="20"></circle>
          <circle class="marker-halo" r="${radius + 4}"></circle>
          <circle class="marker-core" r="${radius}"></circle>
          <title>${point.name}</title>
        </g>
      `;
    }).join("");
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  function switchView(view) {
    const previousView = state.view;
    state.view = view;
    $$('[data-view-panel]').forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.viewPanel === view);
    });
    if (previousView === "map" && view !== "map") {
      $("#regionMap").innerHTML = "";
    }
    if (view === "map") {
      renderRegion();
    }
    if (view === "industry" && state.industryTab === "chain") {
      requestAnimationFrame(drawTrendChart);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function switchIndustryTab(tab) {
    state.industryTab = tab;
    $$('[data-industry-tab]').forEach((button) => {
      button.classList.toggle("active", button.dataset.industryTab === tab);
    });
    $$('[data-industry-panel]').forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.industryPanel === tab);
    });
    if (tab === "chain") requestAnimationFrame(drawTrendChart);
  }

  function customerById(id) {
    return data.customers.find((customer) => customer.id === id) || data.customers[0];
  }

  function districtById(id) {
    return data.districts.find((district) => district.id === id) || data.districts[0];
  }

  function customerLayerById(id) {
    return data.customerLayers.find((layer) => layer.id === id) || data.customerLayers[0];
  }

  function currentPolicyChain() {
    return data.policyChains.find((chain) => chain.id === state.policyChain) || data.policyChains[0];
  }

  function renderCustomerLayers() {
    $("#customerLayerGrid").innerHTML = data.customerLayers.map((layer) => `
      <button class="customer-layer-card ${layer.tone}" type="button" data-customer-layer="${layer.id}">
        <span class="layer-code">${layer.code}</span>
        <div class="layer-copy"><h3>${layer.name}</h3><p>${layer.description}</p></div>
        <div class="layer-value"><strong>${layer.count.toLocaleString("zh-CN")}<em>户</em></strong><span>${layer.ratio}</span></div>
        <span class="layer-trend">近6月 ${layer.trend}</span>
        <i aria-hidden="true">›</i>
      </button>
    `).join("");
  }

  function renderHomeMiniMap() {
    $("#homeMiniMap").innerHTML = `
      <svg class="chengdu-map-svg mini" viewBox="${chengduMap.viewBox}" aria-hidden="true">
        <g class="district-layer" fill-rule="evenodd">${districtPathMarkup(false)}</g>
        <g class="company-layer">${companyMarkerMarkup(data.mapPoints.slice(0, 10), false, true)}</g>
      </svg>
    `;
  }

  function renderHomeIndustryRanks() {
    $("#homeIndustryRanks").innerHTML = data.homeIndustryRanks.map((item, index) => `
      <div class="rank-row">
        <b>${index + 1}</b>
        <span>${item.name}</span>
        <strong>${item.score}</strong>
        <div class="spark ${item.color}">
          ${item.trend.map((value) => `<i style="height:${Math.max(8, value / 3)}px"></i>`).join("")}
        </div>
      </div>
    `).join("");
  }

  function renderHomePolicy() {
    $("#homePolicyMatches").innerHTML = `
      <p>高契合客户（${data.policyMatches.length}）</p>
      ${data.policyMatches.map((item) => `
        <div><span>${item.name}</span><strong>${item.fit}%</strong></div>
      `).join("")}
    `;
  }

  function renderHomeCustomer() {
    const customer = customerById("xiangxiang");
    $("#homeCustomerPreview").innerHTML = `
      <h3>${customer.name}</h3>
      <p>${customer.industry} · ${customer.attributes.slice(0, 2).join(" · ")}</p>
      <dl>
        <div><dt>授信区间</dt><dd>${customer.creditRange}</dd></div>
        <div><dt>结算活跃度</dt><dd class="red-text">${customer.settlement}</dd></div>
        <div><dt>链上地位评分</dt><dd><span class="bar"><i style="width:${customer.chainScore}%"></i></span>${customer.chainScore}分</dd></div>
      </dl>
    `;
  }

  function renderActions() {
    $("#actionList").innerHTML = data.workbenchActions.map((item) => {
      const planned = item.id === "follow" ? state.followPlans.size > 0 : item.customerId && state.followPlans.has(item.customerId);
      const actionAttribute = item.view
        ? `data-open-view="${item.view}"`
        : `data-add-plan-customer="${item.customerId}"`;
      return `
      <div class="action-row workbench-action action-${item.tone}">
        <span class="action-level ${item.tone}">${item.mode}</span>
        <span class="action-main"><strong>${item.title}</strong><small>${item.summary}</small></span>
        <em>${planned ? `${state.followPlans.size} 户已安排` : item.meta}</em>
        <button type="button" ${actionAttribute} class="${planned ? "is-complete" : ""}">${planned ? "继续添加" : item.action}</button>
      </div>
    `;
    }).join("");
    $("#actionCount").textContent = `${data.workbenchActions.length} 项行动 · ${state.followPlans.size} 项已安排`;
  }

  function renderCustomerLayerDetail() {
    const layer = customerLayerById(state.customerLayer);
    const customers = layer.customerIds.map(customerById);
    $("#customerLayerDetail").innerHTML = `
      <header class="layer-detail-head ${layer.tone}">
        <div><span>${layer.code}</span><h1>${layer.name}</h1><p>${layer.description}</p></div>
        <dl><div><dt>客户数</dt><dd>${layer.count.toLocaleString("zh-CN")}户</dd></div><div><dt>占属地客户</dt><dd>${layer.ratio}</dd></div><div><dt>近6月变化</dt><dd>${layer.trend}</dd></div></dl>
      </header>
      <section class="layer-strategy-band">
        <div><span>经营重点</span><strong>${layer.id === "upper" ? "抓成长、抓研发、抓生态" : layer.id === "lower" ? "稳结算、稳授信、稳供应链" : "做识别、做培育、做转化"}</strong></div>
        <p>${layer.id === "upper" ? "优先关注研发投入、政策资质和产业链关键节点。" : layer.id === "lower" ? "重点维护现金流、结算留存和设备更新需求。" : "结合经营变化与政策命中情况识别可转化客户。"}</p>
      </section>
      <section class="layer-customer-section">
        <div class="section-heading"><div><span class="section-index">01</span><h2>代表客户</h2></div><p>按综合价值排序</p></div>
        <div class="layer-customer-list">
          ${customers.map((customer) => `
            <button type="button" data-customer-id="${customer.id}">
              <span class="layer-customer-mark">${customer.shortMark || customer.name.slice(2, 3)}</span>
              <span><strong>${customer.name}</strong><small>${customer.district} · ${customer.industry} · ${customer.tag}</small></span>
              <em>${customer.chainScore}分</em><i>›</i>
            </button>
          `).join("")}
        </div>
      </section>
    `;
  }

  function currentRegionStats() {
    if (state.district !== "all") return districtById(state.district);
    return {
      name: "成都区域",
      customers: 8642,
      policyCustomers: 327,
      todayFollow: 18,
      increase: "8.3%",
      policyIncrease: "15.6%"
    };
  }

  function filteredMapPoints() {
    return data.mapPoints.filter((point) => {
      const districtMatch = state.district === "all" || point.district === state.district;
      const industryMatch = state.filters.industry === "all" || point.industryKey === state.filters.industry;
      const scaleMatch = state.filters.scale === "all" || point.scale === state.filters.scale;
      const qualityMatch = !state.filters.qualityOnly || point.quality;
      return districtMatch && industryMatch && scaleMatch && qualityMatch;
    });
  }

  function renderRegionKpis() {
    const region = currentRegionStats();
    const labels = [
      ["区域客户数", region.customers, "户", `较上月 ↑ ${region.increase}`],
      ["政策高契合客户", region.policyCustomers, "户", `较上月 ↑ ${region.policyIncrease}`],
      ["今日待跟进", region.todayFollow, "户", "较昨日 +3"]
    ];
    $("#regionKpis").innerHTML = labels.map((item) => `
      <article class="region-kpi-card region-kpi-${item[0] === "区域客户数" ? "customer" : item[0] === "政策高契合客户" ? "policy" : "follow"}">
        <span>${item[0]}</span>
        <strong>${Number(item[1]).toLocaleString("zh-CN")}<em>${item[2]}</em></strong>
        <small>${item[3]}</small>
      </article>
    `).join("");
  }

  function renderMapSummary() {
    const points = filteredMapPoints();
    const qualityCount = points.filter((point) => point.quality).length;
    $("#mapSummary").innerHTML = `
      <span>当前显示 <strong>${points.length}</strong> 户</span>
      <span>优质客户 <strong>${qualityCount}</strong> 户</span>
    `;
  }

  function renderRegionMap() {
    const points = filteredMapPoints();
    const zone = chengduMap.businessZones[0];
    const zoomTransform = `translate(500 350) scale(${state.mapZoom}) translate(-500 -350)`;
    $("#regionMap").innerHTML = `
      <svg class="chengdu-map-svg ${state.district !== "all" ? "has-selection" : ""}" viewBox="${chengduMap.viewBox}" role="img" aria-label="成都区域客户分布地图">
        <g class="map-zoom-layer" transform="${zoomTransform}">
          <g class="district-layer" fill-rule="evenodd">${districtPathMarkup(true)}</g>
          <g class="district-label-layer">
            ${chengduMap.districts.map((district) => {
              const active = district.businessId === state.district;
              if (!district.businessId) return `<text x="${district.label[0]}" y="${district.label[1]}" class="district-label">${district.name}</text>`;
              return `
                <g class="district-label-control ${active ? "active" : ""}" data-district="${district.businessId}" role="button" tabindex="0" aria-label="查看${district.name}">
                  <rect x="${district.label[0] - 27}" y="${district.label[1] - 12}" width="54" height="24" rx="5"></rect>
                  <text x="${district.label[0]}" y="${district.label[1]}" class="district-label ${active ? "active" : ""}">${district.name}</text>
                </g>
              `;
            }).join("")}
          </g>
          <g class="business-zone ${state.district === "gaoxin" ? "active" : ""}" data-district="gaoxin" role="button" tabindex="0" aria-label="查看高新区">
            <ellipse cx="${zone.label[0]}" cy="${zone.label[1]}" rx="46" ry="30"></ellipse>
            <rect x="${zone.label[0] - 31}" y="${zone.label[1] - 12}" width="62" height="24" rx="5"></rect>
            <text x="${zone.label[0]}" y="${zone.label[1] + 1}">高新区</text>
            <title>高新区（业务区域）</title>
          </g>
          <g class="company-layer">${companyMarkerMarkup(points, true)}</g>
          ${points.length ? "" : '<text x="500" y="350" class="map-empty-svg">当前筛选条件下暂无客户</text>'}
        </g>
      </svg>
    `;

    $("#mapZoomValue").textContent = `${Math.round(state.mapZoom * 100)}%`;
    $("#zoomOut").disabled = state.mapZoom <= 1;
    $("#zoomIn").disabled = state.mapZoom >= 1.8;

    $$("#regionMap [data-district]").forEach((control) => {
      control.addEventListener("click", (event) => {
        event.stopPropagation();
        state.district = control.dataset.district;
        state.selectedMapPoint = null;
        renderRegion();
      });
    });

    $$("#regionMap [data-map-point]").forEach((control) => {
      control.addEventListener("click", (event) => {
        event.stopPropagation();
        state.selectedMapPoint = control.dataset.mapPoint;
        renderRegionMap();
        renderMapSelection();
      });
    });
  }

  function renderMapSelection() {
    const point = data.mapPoints.find((item) => item.id === state.selectedMapPoint);
    if (!point || !filteredMapPoints().some((item) => item.id === point.id)) {
      $("#mapSelection").innerHTML = `
        <div class="selection-empty">
          <span class="selection-symbol">◎</span>
          <h2>点击企业气泡查看详情</h2>
          <p>地图颜色区分行业，气泡大小体现企业规模。</p>
        </div>
      `;
      return;
    }

    $("#mapSelection").innerHTML = `
      <div class="selection-topline">
        <span class="industry-pill ${point.color}">${point.industry}</span>
        ${point.quality ? '<span class="quality-mark">优质客户</span>' : ""}
      </div>
      <h2>${point.name}</h2>
      <p>${point.districtName} · ${point.scaleLabel}企业</p>
      <dl class="selection-metrics">
        <div><dt>政策契合度</dt><dd>${point.policyScore}%</dd></div>
        <div><dt>预测商机</dt><dd>${point.opportunity}</dd></div>
      </dl>
      ${point.customerId ? `<button class="primary-action" type="button" data-customer-id="${point.customerId}">查看企业画像</button>` : ""}
    `;
  }

  function renderRegionProfile() {
    if (state.district === "all") {
      $("#regionProfile").innerHTML = [
        ["产", "主导产业", "电子信息 / 生物医药 / 先进制造"],
        ["园", "重点园区", "天府软件园 / 航空经济区 / 高新园区"],
        ["客", "客户结构", "政策高契合客户 327 户，高潜客户 186 户"]
      ].map((item) => `
        <div class="portrait-row"><span>${item[0]}</span><div><strong>${item[1]}</strong><p>${item[2]}</p></div></div>
      `).join("");
      return;
    }

    const district = districtById(state.district);
    $("#regionProfile").innerHTML = district.portraitItems.map((item) => `
      <div class="portrait-row"><span>${item.icon}</span><div><strong>${item.title}</strong><p>${item.text}</p></div></div>
    `).join("");
  }

  function renderRegion() {
    const region = currentRegionStats();
    $("#regionTitle").textContent = state.district === "all" ? "成都区域客户地图" : `${region.name}客户地图`;
    $("#regionSubtitle").textContent = state.district === "all" ? "以地图发现辖区企业与高价值商机" : districtById(state.district).subtitle;
    renderRegionKpis();
    renderMapSummary();
    renderRegionMap();
    renderMapSelection();
    renderRegionProfile();
  }

  function renderIndustryTrend() {
    $("#industryTrend").innerHTML = `
      <div class="chart-legend"><span><i class="red"></i>产业链</span><span><i class="blue"></i>成都区域</span></div>
      <canvas id="trendCanvas" aria-label="近六个月产业链与成都区域景气度趋势"></canvas>
      <div class="chart-months">${data.industry.trend.months.map((month) => `<span>${month}</span>`).join("")}</div>
    `;
    requestAnimationFrame(drawTrendChart);
  }

  function drawTrendChart() {
    const canvas = $("#trendCanvas");
    if (!canvas || !canvas.offsetWidth) return;
    const ratio = window.devicePixelRatio || 1;
    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    const ctx = canvas.getContext("2d");
    ctx.scale(ratio, ratio);
    ctx.clearRect(0, 0, width, height);
    const all = [...data.industry.trend.industry, ...data.industry.trend.region];
    const min = Math.floor(Math.min(...all) - 3);
    const max = Math.ceil(Math.max(...all) + 2);
    const padX = 24;
    const padY = 18;

    ctx.strokeStyle = "#e9ebf0";
    ctx.lineWidth = 1;
    for (let row = 0; row < 4; row += 1) {
      const y = padY + ((height - padY * 2) / 3) * row;
      ctx.beginPath();
      ctx.moveTo(padX, y);
      ctx.lineTo(width - padX, y);
      ctx.stroke();
    }

    const drawSeries = (values, color) => {
      const points = values.map((value, index) => ({
        x: padX + ((width - padX * 2) / (values.length - 1)) * index,
        y: height - padY - ((value - min) / (max - min)) * (height - padY * 2)
      }));
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      points.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
      ctx.stroke();
      points.forEach((point, index) => {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#565e6a";
        ctx.font = "11px Microsoft YaHei";
        ctx.textAlign = "center";
        ctx.fillText(values[index], point.x, point.y - 10);
        ctx.fillStyle = color;
      });
    };

    drawSeries(data.industry.trend.region, "#3677de");
    drawSeries(data.industry.trend.industry, "#d91632");
  }

  function renderIndustry() {
    $("#industryKpis").innerHTML = data.industry.kpis.map((item, index) => `
      <article class="industry-kpi-${index + 1}"><span>${item.title}</span><strong>${item.value}<em>${item.suffix}</em></strong></article>
    `).join("");

    renderIndustryTrend();

    $("#districtRanking").innerHTML = data.industry.distribution.map((item, index) => `
      <div class="district-rank">
        <b>${index + 1}</b><span>${item.area}</span><strong>${item.count}户</strong>
        <i style="--w:${Math.round((item.count / 3) * 100)}%"></i>
      </div>
    `).join("");

    $("#chainSteps").innerHTML = data.industry.chain.map((item, index) => `
      <div class="chain-step">
        <div class="chain-icon tone-${index + 1}">${index === 0 ? "材" : index === 1 ? "造" : "用"}</div>
        <span>${item.stage}</span>
        <strong>${item.count}<em>户</em></strong>
        <small>占 ${item.coverage}</small>
        <p>${item.text}</p>
      </div>
    `).join("");

    $("#aiIndustrySummary").textContent = data.industry.summary;
    renderIndustryEnterprise();
  }

  function renderIndustryEnterprise() {
    const customer = customerById(state.industryCustomer);
    const planned = state.followPlans.has(customer.id);
    $("#industryEnterprise").innerHTML = `
      <div class="enterprise-query-bar">
        <label><span>查询链上企业</span><select id="industryCustomerSelect">${data.customers.map((item) => `<option value="${item.id}" ${item.id === customer.id ? "selected" : ""}>${item.name}</option>`).join("")}</select></label>
        <span>当前产业链：${data.industry.name}</span>
      </div>
      <div class="customer-app-head">
        <div><h1>${customer.name}</h1><p>${customer.district}客户 · ${data.industry.name} · 张经理</p></div>
        <button class="star-button" type="button" aria-label="关注企业" data-show-toast="已关注该企业">☆</button>
      </div>
      <div class="enterprise-metrics">
        <div><span>年营收区间</span><strong>${customer.revenue}</strong></div>
        <div><span>授信区间</span><strong>${customer.creditRange}</strong></div>
        <div><span>月均结算额</span><strong>${customer.monthlySettlement}</strong></div>
        <div><span>结算活跃度</span><strong>${customer.settlement}</strong></div>
      </div>
      <div class="tag-list">${[customer.founded, ...customer.attributes].map((tag) => `<span>${tag}</span>`).join("")}</div>
      <section class="industry-company-card">
        <h2>所属行业分析 <span>｜${data.industry.name}</span></h2>
        <div class="enterprise-analysis">
          <div><span>行业景气度</span><strong>87.9 ↑</strong></div>
          <div><span>公司所处节点</span><strong>中游 · 整机制造</strong></div>
          <div><span>节点得分</span><strong>${customer.chainScore} ↑</strong></div>
          <div><span>同区域同链企业</span><strong>4 户</strong><small>高契合政策 6 项</small></div>
        </div>
        <div class="enterprise-trend" aria-label="行业景气度走势">
          ${data.industry.trend.industry.map((value, index) => `<i style="--h:${value - 65}px"><span>${index + 1}月</span></i>`).join("")}
        </div>
        <h3>产业链位置</h3>
        <div class="chain-position"><span>上游<small>原材料 / 零部件</small></span><b class="active">中游<small>整机制造 / 集成</small></b><span>下游<small>运营服务 / 应用</small></span></div>
      </section>
      <button class="full-industry-button" type="button" data-switch-industry="chain">查看所属行业全景 <span>›</span></button>
      <div class="bottom-actions">
        <button class="outline-action" type="button" data-ai-script-customer="${customer.id}">生成拜访话术<span>AI生成沟通建议</span></button>
        <button class="primary-action ${planned ? "is-complete" : ""}" type="button" data-add-plan-customer="${customer.id}">${planned ? "已加入计划" : "建议跟进"}<span>${planned ? "可在首页四看一做中查看" : "加入跟进计划清单"}</span></button>
      </div>
    `;
  }

  function renderPolicyAnalysis() {
    const policy = currentPolicyChain();
    const supportRatio = Number.parseFloat(policy.sentiments[0].ratio);
    const neutralRatio = Number.parseFloat(policy.sentiments[1].ratio);
    const restrictRatio = Number.parseFloat(policy.sentiments[2].ratio);
    const neutralOffset = -supportRatio;
    const restrictOffset = -(supportRatio + neutralRatio);
    $("#policyAnalysis").innerHTML = `
      <header class="analysis-title-row">
        <div><h1>${policy.name}</h1><p>${policy.scope}</p></div>
        <div class="analysis-controls">
          <label><span>产业链分类</span><select id="policyChainSelect">${data.policyChains.map((chain) => `<option value="${chain.id}" ${chain.id === policy.id ? "selected" : ""}>${chain.name}</option>`).join("")}</select></label>
          <span class="analysis-date">数据更新至 2026-07-18</span>
        </div>
      </header>

      <section class="policy-kpi-band" aria-label="政策核心指标">
        ${policy.kpis.map((item) => `
          <article class="policy-kpi ${item.tone}">
            <span>${item.label}</span>
            <strong>${item.value}<em>${item.unit}</em></strong>
          </article>
        `).join("")}
      </section>

      <div class="policy-content-grid">
        <section class="app-card sentiment-panel">
          <div class="section-heading"><div><span class="section-index">01</span><h2>政策情绪分布</h2></div><p>政策导向结构</p></div>
          <div class="sentiment-content">
            <div class="policy-donut" aria-label="鼓励${policy.sentiments[0].ratio}，中性${policy.sentiments[1].ratio}，抑制${policy.sentiments[2].ratio}">
              <svg viewBox="0 0 160 160" aria-hidden="true">
                <circle class="donut-track" cx="80" cy="80" r="58" pathLength="100"></circle>
                <circle class="donut-segment support" cx="80" cy="80" r="58" pathLength="100" stroke-dasharray="${supportRatio} ${100 - supportRatio}"></circle>
                <circle class="donut-segment neutral" cx="80" cy="80" r="58" pathLength="100" stroke-dasharray="${neutralRatio} ${100 - neutralRatio}" stroke-dashoffset="${neutralOffset}"></circle>
                <circle class="donut-segment restrict" cx="80" cy="80" r="58" pathLength="100" stroke-dasharray="${restrictRatio} ${100 - restrictRatio}" stroke-dashoffset="${restrictOffset}"></circle>
              </svg>
              <div><strong>${policy.kpis[0].value}</strong><span>政策总量</span></div>
            </div>
            <div class="sentiment-breakdown">
              ${policy.sentiments.map((item) => `
                <div class="sentiment-row ${item.tone}">
                  <i></i><span>${item.label}</span><strong>${item.count}条</strong><em>${item.ratio}</em>
                </div>
              `).join("")}
            </div>
          </div>
        </section>

        <section class="app-card policy-summary-panel">
          <div class="section-heading"><div><span class="section-index">02</span><h2>重点政策摘要</h2></div><p>政策口径说明</p></div>
          <div class="policy-tone-list">
            ${policy.sentiments.map((item) => `
              <article class="policy-tone ${item.tone}">
                <span>${item.label}</span><p>${item.description}</p>
              </article>
            `).join("")}
          </div>
        </section>
      </div>

      <section class="app-card policy-external-panel">
        <div class="section-heading"><div><span class="section-index">03</span><h2>产业链外部政策态势</h2></div><p>国家、省、市三级观察</p></div>
        <div class="policy-external-grid">
          ${policy.external.map((item) => `
            <article><span>${item.level}</span><strong>${item.count}<em>条</em></strong><b>${item.signal}</b><p>${item.detail}</p></article>
          `).join("")}
        </div>
      </section>

      <section class="app-card policy-table-panel">
        <div class="section-heading"><div><span class="section-index">04</span><h2>政策列表</h2></div><p>按相关度排序</p></div>
        <div class="policy-analysis-list">
          ${policy.policies.map((item) => `
            <button type="button" class="policy-analysis-row" data-show-toast="已打开《${item.title}》政策详情">
              <span class="tone-tag ${item.tone}">${item.tag}</span>
              <span class="policy-row-copy"><strong>${item.title}</strong><small>${item.summary}</small></span>
              <span class="row-arrow" aria-hidden="true">›</span>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="ai-policy-conclusion policy-brief-panel">
        <div class="ai-badge" aria-hidden="true">AI</div>
        <div class="policy-brief-content">
          <h2>AI 政策简报</h2><p>${policy.conclusion}</p>
          <div class="policy-brief-columns">
            <div><strong>机会</strong>${policy.opportunities.map((item) => `<span>${item}</span>`).join("")}</div>
            <div class="alert"><strong>风险与告警</strong>${policy.alerts.map((item) => `<span>${item}</span>`).join("")}</div>
          </div>
        </div>
      </section>

      <div class="policy-page-actions">
        <button class="outline-action" type="button" data-show-toast="已筛选 31 条鼓励政策"><b>查看鼓励政策</b><span>31条有利于企业发展的政策</span></button>
        <button class="primary-action" type="button" data-show-toast="行业策略已生成"><b>生成行业策略</b><span>AI生成行业发展建议</span></button>
      </div>
    `;
  }

  function switchPolicyTab(tab) {
    state.policyTab = tab;
    $$('[data-policy-tab]').forEach((button) => {
      button.classList.toggle("active", button.dataset.policyTab === tab);
      if (button.dataset.policyTab === tab) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    $$('[data-policy-panel]').forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.policyPanel === tab);
    });
    if (tab === "enterprise") renderPolicyEnterprise();
  }

  function renderPolicyEnterprise() {
    const customer = customerById(state.policyCustomer);
    const policy = currentPolicyChain();
    const planned = state.followPlans.has(customer.id);
    const tones = customer.policyTones || [
      { tone: "support", label: "鼓励", lines: ["产业创新", "项目申报"] },
      { tone: "neutral", label: "中性", lines: ["项目规范", "资金管理"] },
      { tone: "restrict", label: "抑制", lines: ["数据合规", "能耗约束"] }
    ];
    $("#policyEnterprise").innerHTML = `
      <div class="enterprise-query-bar policy-enterprise-query">
        <label><span>查询企业</span><select id="policyCustomerSelect">${data.customers.map((item) => `<option value="${item.id}" ${item.id === customer.id ? "selected" : ""}>${item.name}</option>`).join("")}</select></label>
        <span>分析范围：${policy.name}</span>
      </div>
      <section class="app-card policy-customer-head">
        <div><span class="policy-customer-mark">${customer.shortMark || customer.name.slice(2, 3)}</span><div><h1>${customer.name}</h1><p>${customer.district} · ${customer.industry} · ${customer.manager || "张经理"}</p></div></div>
        <dl><div><dt>政策契合度</dt><dd>${customer.policyScore}%</dd></div><div><dt>可申报机会</dt><dd>${Math.max(3, Math.round(customer.policyScore / 15))}项</dd></div><div><dt>风险告警</dt><dd>${customer.policyScore >= 85 ? 1 : 2}项</dd></div></dl>
      </section>
      <section class="app-card policy-customer-status">
        <div class="section-heading"><div><span class="section-index">01</span><h2>企业政策状况</h2></div><p>机会与约束并行</p></div>
        <div class="customer-policy-tones">
          ${tones.map((item) => `<article class="customer-policy-tone ${item.tone}"><strong>${item.label}</strong><p>${item.lines.join("<br>")}</p></article>`).join("")}
        </div>
      </section>
      <section class="app-card policy-table-panel policy-match-panel">
        <div class="section-heading"><div><span class="section-index">02</span><h2>高相关政策</h2></div><p>${policy.name}</p></div>
        <div class="policy-analysis-list">${policy.policies.slice(0, 3).map((item) => `
          <button type="button" class="policy-analysis-row" data-show-toast="已打开《${item.title}》政策详情"><span class="tone-tag ${item.tone}">${item.tag}</span><span class="policy-row-copy"><strong>${item.title}</strong><small>${item.summary}</small></span><span class="row-arrow">›</span></button>
        `).join("")}</div>
      </section>
      <div class="policy-page-actions">
        <button class="outline-action" type="button" data-ai-script-customer="${customer.id}"><b>生成拜访话术</b><span>结合企业政策状况生成</span></button>
        <button class="primary-action ${planned ? "is-complete" : ""}" type="button" data-add-plan-customer="${customer.id}"><b>${planned ? "已加入跟进计划" : "加入跟进计划"}</b><span>${planned ? "首页行动清单已同步" : "沉淀到客户经理行动清单"}</span></button>
      </div>
    `;
  }

  function customerTrendMarkup(trend) {
    const values = trend.values;
    const points = values.map((value, index) => {
      const x = 48 + index * 108;
      const y = 126 - ((value - 74) / 15) * 82;
      return { x, y, value, month: trend.months[index] };
    });
    return `
      <svg class="customer-trend-svg" viewBox="0 0 640 170" role="img" aria-label="近6个月行业景气度持续上升">
        <line x1="48" y1="128" x2="588" y2="128" class="trend-baseline"></line>
        <polyline points="${points.map((point) => `${point.x},${point.y}`).join(" ")}" class="trend-polyline"></polyline>
        ${points.map((point) => `
          <g class="trend-point">
            <circle cx="${point.x}" cy="${point.y}" r="5"></circle>
            <text x="${point.x}" y="${point.y - 13}" text-anchor="middle">${point.value}</text>
            <text x="${point.x}" y="151" text-anchor="middle" class="trend-month">${point.month}</text>
          </g>
        `).join("")}
      </svg>
    `;
  }

  function customerProfileMarkup(customer) {
    const region = data.districts.find((item) => item.name === customer.district) || data.districts[0];
    const metrics = customer.keyMetrics || [
      { label: "年营收", value: customer.revenue, unit: "", delta: "经营保持稳定", tone: "red" },
      { label: "月均结算额", value: customer.monthlySettlement, unit: "", delta: "结算持续活跃", tone: "blue" },
      { label: "政策契合度", value: customer.policyScore, unit: "%", delta: "政策机会明确", tone: "gold" },
      { label: "链上地位", value: customer.chainScore, unit: "分", delta: "具备跟进价值", tone: "green" }
    ];
    const trend = customer.industryTrend || {
      months: data.industry.trend.months,
      values: data.industry.trend.industry
    };
    const policyTones = customer.policyTones || [
      { tone: "support", label: "鼓励", lines: ["产业创新", "项目申报"] },
      { tone: "neutral", label: "中性", lines: ["行业规范", "项目管理"] },
      { tone: "restrict", label: "抑制", lines: ["合规要求", "风险限制"] }
    ];
    return `
      <section class="app-card customer-identity-card">
        <div class="company-logo-mark" aria-hidden="true">${customer.shortMark || customer.name.slice(2, 3)}</div>
        <div class="customer-identity-main">
          <div class="customer-name-row"><div><h1>${customer.name}</h1><p>${customer.district}客户 · ${customer.industry}</p></div><span class="customer-rating">客户评级 ${customer.rating || "A"}</span></div>
          <dl class="customer-facts">
            <div><dt>所属行业</dt><dd>${customer.industry}</dd></div>
            <div><dt>客户经理</dt><dd>${customer.manager || "张经理"}</dd></div>
            <div><dt>授信区间</dt><dd>${customer.creditRange}</dd></div>
            <div><dt>结算活跃度</dt><dd>${customer.settlement}</dd></div>
          </dl>
        </div>
        <span class="identity-arrow" aria-hidden="true">›</span>
      </section>

      <section class="customer-summary-section">
        <div class="section-heading"><div><span class="section-index">01</span><h2>经营全景汇总</h2></div><p>区域、行业、政策由分到总</p></div>
        <div class="customer-summary-grid">
          <button type="button" data-open-view="map"><span class="summary-source region">区域</span><strong>${customer.district}重点客户</strong><p>区域客户 ${region.customers.toLocaleString("zh-CN")} 户，主导产业 ${region.industries.slice(0, 2).join("、")}</p><i>查看地图 ›</i></button>
          <button type="button" data-open-view="industry"><span class="summary-source industry">行业</span><strong>${customer.industryName || customer.industry}</strong><p>景气度 87.9，企业链上地位评分 ${customer.chainScore}</p><i>查看行业 ›</i></button>
          <button type="button" data-open-view="policy"><span class="summary-source policy">政策</span><strong>政策契合度 ${customer.policyScore}%</strong><p>${customer.policySummary || "存在产业扶持机会，同时需要关注项目与合规要求。"}</p><i>查看政策 ›</i></button>
        </div>
      </section>

      <section class="customer-section-block">
        <div class="section-heading"><div><span class="section-index">02</span><h2>关键指标</h2></div><p>经营与结算表现</p></div>
        <div class="customer-metric-grid">
          ${metrics.map((item) => `
            <article class="customer-metric ${item.tone}"><span>${item.label}</span><strong>${item.value}<em>${item.unit}</em></strong><small>${item.delta}</small></article>
          `).join("")}
        </div>
      </section>

      <section class="app-card customer-industry-panel">
        <div class="section-heading"><div><span class="section-index">03</span><h2>所属行业分析</h2></div><p>近6个月</p></div>
        <div class="customer-industry-content">
          <div class="industry-score-box"><span>行业名称</span><h3>${customer.industryName || customer.industry}</h3><small>景气度评分</small><strong>${customer.policyScore || 87.9} ↑</strong></div>
          <div class="customer-chart-wrap">${customerTrendMarkup(trend)}</div>
        </div>
        <div class="industry-insight-strip"><b>趋势洞察</b><span>${customer.industryInsight || "近6个月景气持续上行，建议关注链上高成长企业"}</span></div>
      </section>

      <section class="app-card customer-policy-panel">
        <div class="section-heading"><div><span class="section-index">04</span><h2>政策分析</h2></div><p>行业政策导向</p></div>
        <div class="customer-policy-tones">
          ${policyTones.map((item) => `
            <article class="customer-policy-tone ${item.tone}"><strong>${item.label}</strong><p>${item.lines.join("<br>")}</p></article>
          `).join("")}
        </div>
        <p class="customer-policy-summary"><b>政策摘要</b>${customer.policySummary || "创新扶持与行业监管并行，建议结合企业资质识别可申报项目。"}</p>
      </section>

      <section class="customer-next-panel">
        <div class="section-heading"><div><span class="section-index">05</span><h2>客户经理下一步</h2></div><p>建议行动</p></div>
        <div class="customer-next-actions">
          <button type="button" data-open-view="industry"><span class="next-action-icon">析</span><b>看行业<small>洞察行业趋势</small></b><i>›</i></button>
          <button type="button" data-open-view="policy"><span class="next-action-icon">策</span><b>匹配政策机会<small>识别可申报政策</small></b><i>›</i></button>
          <button type="button" data-add-plan-customer="${customer.id}"><span class="next-action-icon">记</span><b>${state.followPlans.has(customer.id) ? "已加入计划" : "记录跟进"}<small>${state.followPlans.has(customer.id) ? "首页行动清单已同步" : "加入客户跟进计划"}</small></b><i>›</i></button>
        </div>
      </section>
    `;
  }

  function renderCustomerProfile() {
    $("#customerProfile").innerHTML = customerProfileMarkup(customerById(state.customer));
  }

  function addToFollowPlan(customerId) {
    const customer = customerById(customerId);
    if (state.followPlans.has(customer.id)) {
      showToast(`${customer.name} 已在跟进计划中`);
      return;
    }
    state.followPlans.add(customer.id);
    renderActions();
    if (state.view === "industry" && state.industryTab === "enterprise") renderIndustryEnterprise();
    if (state.view === "policy" && state.policyTab === "enterprise") renderPolicyEnterprise();
    if (state.view === "customer") renderCustomerProfile();
    showToast(`${customer.name} 已加入跟进计划`);
  }

  function openAiScript(customerId) {
    const customer = customerById(customerId);
    state.scriptCustomer = customer.id;
    $("#aiScriptCustomer").textContent = `${customer.name} · ${customer.industry}`;
    $("#aiScriptContent").innerHTML = `
      <section><span>开场</span><p>张总您好，我关注到贵公司在${customer.industry}领域的业务活跃度持续提升，今天希望结合成都属地产业机会，与您交流近期经营和项目安排。</p></section>
      <section><span>关键提问</span><p>目前在研发投入、设备更新、上下游账期或政策项目申报方面，哪一项最影响今年的增长节奏？</p></section>
      <section><span>价值建议</span><p>结合企业 ${customer.policyScore}% 的政策契合度和 ${customer.chainScore} 分的链上地位，可优先评估政策申报、科创融资与结算归集的组合方案。</p></section>
      <section><span>下一步</span><p>建议约定一次 30 分钟需求梳理，并将明确的融资、结算和政策事项纳入跟进计划。</p></section>
    `;
    const dialog = $("#aiScriptDialog");
    if (!dialog.open) dialog.showModal();
  }

  function resetMapFilters() {
    state.filters = { industry: "all", scale: "all", qualityOnly: false };
    $("#industryFilter").value = "all";
    $("#scaleFilter").value = "all";
    $("#qualityFilter").checked = false;
  }

  function bindEvents() {
    document.addEventListener("click", (event) => {
      const viewButton = event.target.closest("[data-open-view]");
      if (viewButton) switchView(viewButton.dataset.openView);

      if (event.target.closest("[data-back-home]")) switchView("home");

      const layerButton = event.target.closest("[data-customer-layer]");
      if (layerButton) {
        state.customerLayer = layerButton.dataset.customerLayer;
        renderCustomerLayerDetail();
        switchView("customer-layer");
      }

      const districtButton = event.target.closest("[data-district]");
      if (districtButton) {
        state.district = districtButton.dataset.district;
        state.selectedMapPoint = null;
        renderRegion();
      }

      const mapPoint = event.target.closest("[data-map-point]");
      if (mapPoint) {
        state.selectedMapPoint = mapPoint.dataset.mapPoint;
        renderRegionMap();
        renderMapSelection();
      }

      const industryTab = event.target.closest("[data-industry-tab]");
      if (industryTab) switchIndustryTab(industryTab.dataset.industryTab);

      const policyTab = event.target.closest("[data-policy-tab]");
      if (policyTab) switchPolicyTab(policyTab.dataset.policyTab);

      const industrySwitch = event.target.closest("[data-switch-industry]");
      if (industrySwitch) switchIndustryTab(industrySwitch.dataset.switchIndustry);

      const customerButton = event.target.closest("[data-customer-id]");
      if (customerButton) {
        state.customer = customerButton.dataset.customerId;
        renderCustomerProfile();
        switchView("customer");
      }

      const planButton = event.target.closest("[data-add-plan-customer]");
      if (planButton) addToFollowPlan(planButton.dataset.addPlanCustomer);

      const aiScriptButton = event.target.closest("[data-ai-script-customer]");
      if (aiScriptButton) openAiScript(aiScriptButton.dataset.aiScriptCustomer);

      const toastButton = event.target.closest("[data-show-toast]");
      if (toastButton) showToast(toastButton.dataset.showToast);
    });

    document.addEventListener("keydown", (event) => {
      const card = event.target.closest("[data-open-view]");
      if (card && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        switchView(card.dataset.openView);
      }

      const layerCard = event.target.closest("[data-customer-layer]");
      if (layerCard && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        layerCard.click();
      }

      const mapControl = event.target.closest("[data-district], [data-map-point]");
      if (mapControl && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        mapControl.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      }
    });

    $("#industryFilter").addEventListener("change", (event) => {
      state.filters.industry = event.target.value;
      state.selectedMapPoint = null;
      renderRegion();
    });
    $("#scaleFilter").addEventListener("change", (event) => {
      state.filters.scale = event.target.value;
      state.selectedMapPoint = null;
      renderRegion();
    });
    $("#qualityFilter").addEventListener("change", (event) => {
      state.filters.qualityOnly = event.target.checked;
      state.selectedMapPoint = null;
      renderRegion();
    });
    document.addEventListener("change", (event) => {
      if (event.target.id === "industryCustomerSelect") {
        state.industryCustomer = event.target.value;
        renderIndustryEnterprise();
      }
      if (event.target.id === "policyChainSelect") {
        state.policyChain = event.target.value;
        renderPolicyAnalysis();
        if (state.policyTab === "enterprise") renderPolicyEnterprise();
      }
      if (event.target.id === "policyCustomerSelect") {
        state.policyCustomer = event.target.value;
        renderPolicyEnterprise();
      }
    });
    $("#resetFilters").addEventListener("click", () => {
      resetMapFilters();
      state.selectedMapPoint = null;
      renderRegion();
    });
    $("#resetMap").addEventListener("click", () => {
      state.district = "all";
      state.mapZoom = 1;
      state.selectedMapPoint = null;
      renderRegion();
      showToast("已返回成都区域全图");
    });
    $("#zoomIn").addEventListener("click", () => {
      state.mapZoom = Math.min(1.8, Number((state.mapZoom + 0.2).toFixed(1)));
      renderRegionMap();
    });
    $("#zoomOut").addEventListener("click", () => {
      state.mapZoom = Math.max(1, Number((state.mapZoom - 0.2).toFixed(1)));
      renderRegionMap();
    });
    $("#closeAiScript").addEventListener("click", () => $("#aiScriptDialog").close());
    $("#regenerateScript").addEventListener("click", () => {
      openAiScript(state.scriptCustomer);
      showToast("已结合最新画像重新生成话术");
    });
    $("#useAiScript").addEventListener("click", () => {
      $("#aiScriptDialog").close();
      addToFollowPlan(state.scriptCustomer);
    });
    window.addEventListener("resize", () => {
      if (state.view === "industry" && state.industryTab === "chain") drawTrendChart();
    });
  }

  function init() {
    $("#appContext").textContent = `${data.meta.branch} · ${data.meta.role}`;
    renderCustomerLayers();
    renderHomeMiniMap();
    renderHomeIndustryRanks();
    renderHomePolicy();
    renderHomeCustomer();
    renderActions();
    renderCustomerLayerDetail();
    renderIndustry();
    renderPolicyAnalysis();
    renderPolicyEnterprise();
    renderCustomerProfile();
    bindEvents();
  }

  init();
})();
