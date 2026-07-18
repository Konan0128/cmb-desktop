window.CMB_DASHBOARD_DATA = {
  meta: {
    branch: "成都综合支行",
    manager: "张经理",
    role: "对公客户经理",
    dateLabel: "2026-07-18 星期六"
  },
  homeKpis: [
    { id: "follow", title: "今日待跟进客户", value: "18", unit: "户", delta: "较昨日 +3", icon: "访" },
    { id: "policy", title: "政策高契合客户", value: "32", unit: "户", delta: "较昨日 +6", icon: "政" },
    { id: "region", title: "重点区域提醒", value: "2", unit: "个", delta: "较昨日 +1", icon: "区" }
  ],
  homeIndustryRanks: [
    { name: "电子信息", score: 92, trend: [58, 64, 62, 76, 73, 92], color: "red" },
    { name: "生物医药", score: 88, trend: [55, 63, 61, 70, 69, 88], color: "red" },
    { name: "先进制造", score: 85, trend: [62, 66, 70, 74, 79, 85], color: "gray" }
  ],
  policyMatches: [
    { name: "成都智联电子科技有限公司", fit: 92 },
    { name: "四川普芯微电子有限公司", fit: 88 }
  ],
  actions: [
    { level: "访", levelTone: "red", title: "拜访 成都智联电子科技有限公司", area: "高新区", action: "去拜访" },
    { level: "中", levelTone: "orange", title: "查看 四川普芯微电子有限公司 画像", area: "双流区", action: "查看画像" },
    { level: "低", levelTone: "blue", title: "记录 四川华宇智能设备有限公司 跟进", area: "锦江区", action: "记录跟进" }
  ],
  districts: [
    {
      id: "gaoxin",
      name: "高新区",
      subtitle: "电子信息与生物医药集聚区",
      customers: 1888,
      policyCustomers: 96,
      todayFollow: 8,
      increase: "8.6%",
      policyIncrease: "12.5%",
      x: 57,
      y: 58,
      industries: ["电子信息", "生物医药", "软件服务"],
      parks: ["天府软件园", "高新园区"],
      structure: "规上企业占比高，高新技术企业集中",
      portraitItems: [
        { icon: "产", title: "主导产业", text: "电子信息 / 生物医药 / 软件服务" },
        { icon: "园", title: "重点园区", text: "天府软件园 / 高新园区" },
        { icon: "客", title: "客户结构", text: "政策高契合客户 96 户，高潜客户 56 户" }
      ]
    },
    {
      id: "wuhou",
      name: "武侯区",
      subtitle: "生物医药与商务服务聚集区",
      customers: 1128,
      policyCustomers: 72,
      todayFollow: 5,
      increase: "6.1%",
      policyIncrease: "9.3%",
      x: 47,
      y: 55,
      industries: ["生物医药", "商务服务"],
      parks: ["华西健康谷"],
      structure: "医疗资源密集，研发型企业多",
      portraitItems: [
        { icon: "产", title: "主导产业", text: "生物医药 / 商务服务" },
        { icon: "园", title: "重点园区", text: "华西健康谷" },
        { icon: "客", title: "客户结构", text: "高链上地位客户 18 户" }
      ]
    },
    {
      id: "shuangliu",
      name: "双流区",
      subtitle: "先进制造与临空经济聚集区",
      customers: 678,
      policyCustomers: 45,
      todayFollow: 4,
      increase: "5.8%",
      policyIncrease: "8.1%",
      x: 37,
      y: 61,
      industries: ["先进制造", "低空经济"],
      parks: ["航空经济区"],
      structure: "制造链条完整，设备更新需求强",
      portraitItems: [
        { icon: "产", title: "主导产业", text: "先进制造 / 低空经济" },
        { icon: "园", title: "重点园区", text: "航空经济区" },
        { icon: "客", title: "客户结构", text: "链上企业 13 户" }
      ]
    },
    {
      id: "jinjiang",
      name: "锦江区",
      subtitle: "现代服务与数字经济核心区",
      customers: 812,
      policyCustomers: 54,
      todayFollow: 6,
      increase: "6.8%",
      policyIncrease: "10.2%",
      x: 63,
      y: 48,
      industries: ["现代服务", "数字经济"],
      parks: ["东大街金融带"],
      structure: "结算活跃，轻资产企业较多",
      portraitItems: [
        { icon: "产", title: "主导产业", text: "现代服务 / 数字经济" },
        { icon: "园", title: "重点片区", text: "东大街金融带" },
        { icon: "客", title: "客户结构", text: "结算活跃客户 88 户" }
      ]
    }
  ],
  mapLabels: [
    { name: "温江区", x: 26, y: 37 },
    { name: "郫都区", x: 47, y: 28 },
    { name: "金牛区", x: 51, y: 43 },
    { name: "成华区", x: 68, y: 41 },
    { name: "青羊区", x: 48, y: 51 },
    { name: "龙泉驿区", x: 79, y: 59 },
    { name: "天府新区", x: 58, y: 75 },
    { name: "新津区", x: 38, y: 72 }
  ],
  mapPoints: [
    {
      id: "map-zhilian", customerId: "zhilian", name: "成都智联电子科技有限公司",
      district: "gaoxin", districtName: "高新区", industry: "电子信息", industryKey: "electronic",
      x: 58, y: 55, scale: "large", scaleLabel: "大型", color: "red", quality: true,
      policyScore: 92, opportunity: "设备更新贷"
    },
    {
      id: "map-zhihang", customerId: "zhihang", name: "成都智航科技有限公司",
      district: "gaoxin", districtName: "高新区", industry: "低空经济", industryKey: "low-altitude",
      x: 62, y: 61, scale: "medium", scaleLabel: "中型", color: "purple", quality: true,
      policyScore: 87, opportunity: "供应链融资"
    },
    {
      id: "map-cloud", name: "成都云枢软件有限公司",
      district: "gaoxin", districtName: "高新区", industry: "现代服务", industryKey: "service",
      x: 54, y: 62, scale: "small", scaleLabel: "小型", color: "blue", quality: false,
      policyScore: 76, opportunity: "结算归集"
    },
    {
      id: "map-puxin", customerId: "puxin", name: "四川普芯微电子有限公司",
      district: "shuangliu", districtName: "双流区", industry: "电子信息", industryKey: "electronic",
      x: 36, y: 61, scale: "medium", scaleLabel: "中型", color: "red", quality: true,
      policyScore: 88, opportunity: "科创贷"
    },
    {
      id: "map-aero", name: "成都临空精密制造有限公司",
      district: "shuangliu", districtName: "双流区", industry: "先进制造", industryKey: "manufacturing",
      x: 31, y: 66, scale: "large", scaleLabel: "大型", color: "orange", quality: true,
      policyScore: 84, opportunity: "设备更新贷"
    },
    {
      id: "map-baili", customerId: "baili", name: "成都百利天恒药业股份有限公司",
      district: "wuhou", districtName: "武侯区", industry: "生物医药", industryKey: "biomed",
      x: 45, y: 54, scale: "large", scaleLabel: "大型", color: "green", quality: true,
      policyScore: 89, opportunity: "研发贷"
    },
    {
      id: "map-medical", name: "四川华西医疗器械有限公司",
      district: "wuhou", districtName: "武侯区", industry: "生物医药", industryKey: "biomed",
      x: 42, y: 49, scale: "small", scaleLabel: "小型", color: "green", quality: false,
      policyScore: 73, opportunity: "流动资金贷"
    },
    {
      id: "map-huayu", customerId: "huayu", name: "四川华宇智能设备有限公司",
      district: "jinjiang", districtName: "锦江区", industry: "先进制造", industryKey: "manufacturing",
      x: 65, y: 47, scale: "medium", scaleLabel: "中型", color: "orange", quality: false,
      policyScore: 76, opportunity: "设备更新贷"
    },
    {
      id: "map-digital", name: "成都数融商务服务有限公司",
      district: "jinjiang", districtName: "锦江区", industry: "现代服务", industryKey: "service",
      x: 69, y: 51, scale: "small", scaleLabel: "小型", color: "blue", quality: true,
      policyScore: 81, opportunity: "结算归集"
    },
    {
      id: "map-optics", name: "成都芯光电子有限公司",
      district: "gaoxin", districtName: "高新区", industry: "电子信息", industryKey: "electronic",
      x: 67, y: 57, scale: "small", scaleLabel: "小型", color: "red", quality: true,
      policyScore: 90, opportunity: "知识产权质押"
    },
    {
      id: "map-robot", name: "四川领航机器人科技有限公司",
      district: "jinjiang", districtName: "锦江区", industry: "先进制造", industryKey: "manufacturing",
      x: 72, y: 44, scale: "large", scaleLabel: "大型", color: "orange", quality: true,
      policyScore: 86, opportunity: "并购融资"
    },
    {
      id: "map-biotech", name: "成都科源生物技术有限公司",
      district: "wuhou", districtName: "武侯区", industry: "生物医药", industryKey: "biomed",
      x: 50, y: 58, scale: "medium", scaleLabel: "中型", color: "green", quality: true,
      policyScore: 91, opportunity: "研发贷"
    }
  ],
  industry: {
    name: "低空经济产业链",
    scope: "成都区域 · 行业洞察",
    kpis: [
      { title: "产业链景气度", value: "87.9", suffix: "↑" },
      { title: "区域景气度", value: "82.4", suffix: "↑" },
      { title: "链上企业", value: "13", suffix: "户" },
      { title: "高分企业", value: "4", suffix: "户" }
    ],
    trend: {
      months: ["1月", "2月", "3月", "4月", "5月", "6月"],
      industry: [76.5, 79.2, 81.8, 84.1, 86.3, 87.9],
      region: [72.8, 74.6, 76.9, 78.0, 80.1, 82.4]
    },
    distribution: [
      { area: "高新区", count: 3 },
      { area: "双流区", count: 3 },
      { area: "龙泉驿区", count: 2 },
      { area: "郫都区", count: 2 },
      { area: "新都区", count: 1 },
      { area: "温江区", count: 1 }
    ],
    chain: [
      { stage: "上游", count: 9, coverage: "69%", text: "原材料 / 零部件 / 核心系统" },
      { stage: "中游", count: 4, coverage: "31%", text: "整机制造 / 集成与总装" },
      { stage: "下游", count: 0, coverage: "0%", text: "运营服务 / 应用场景" }
    ],
    summary: "当前低空经济在成都区域景气度持续上升，产业链上游环节表现最为活跃，高新区企业集聚效应显著。建议优先关注上游核心零部件与中游整机制造环节的高成长企业，把握行业发展机遇。",
    enterprise: "zhihang"
  },
  policies: [
    {
      id: "ai-policy",
      title: "成都市支持人工智能企业梯度培育若干措施",
      tag: "新机会",
      summary: "面向规上、高新技术和专精特新企业，支持算力、模型、应用和产业化项目。",
      matches: 32,
      product: "科创贷 + 政策贴息 + 结算归集",
      customers: ["zhilian", "puxin"]
    },
    {
      id: "low-altitude-policy",
      title: "低空经济产业链培育专项政策",
      tag: "重点政策",
      summary: "支持低空飞行器研发、整机制造、飞控系统和应用场景示范。",
      matches: 13,
      product: "设备更新贷 + 供应链票据",
      customers: ["zhihang", "huayu"]
    }
  ],
  customers: [
    {
      id: "zhilian",
      name: "成都智联电子科技有限公司",
      district: "高新区",
      industry: "电子信息",
      tag: "高潜客户",
      revenue: "5000万-1亿",
      creditRange: "1500 - 3000万",
      monthlySettlement: "210 万元",
      settlement: "高",
      founded: "2018年",
      attributes: ["规上以上", "高新技术企业", "政策高契合"],
      policyScore: 92,
      chainScore: 89,
      brief: "该客户处于电子信息产业链核心配套位置，政策契合度高，近期存在设备更新和流动资金需求，适合以科创贷和政策贴息组合切入。",
      nextStep: "去拜访"
    },
    {
      id: "puxin",
      name: "四川普芯微电子有限公司",
      district: "双流区",
      industry: "电子信息",
      tag: "政策契合",
      revenue: "3000万-5000万",
      creditRange: "800 - 1500万",
      monthlySettlement: "120 万元",
      settlement: "中高",
      founded: "2020年",
      attributes: ["专精特新", "电子信息", "政策契合"],
      policyScore: 88,
      chainScore: 82,
      brief: "该客户命中人工智能与电子信息扶持政策，订单增长稳定，可围绕政策贴息和结算归集设计首次方案。",
      nextStep: "查看画像"
    },
    {
      id: "zhihang",
      name: "成都智航科技有限公司",
      district: "高新区",
      industry: "低空经济产业链",
      tag: "链上企业",
      revenue: "5000万-1亿",
      creditRange: "3000万-5000万",
      monthlySettlement: "320 万元",
      settlement: "高",
      founded: "2016年",
      attributes: ["专精特新", "小巨人企业", "低空经济"],
      policyScore: 87,
      chainScore: 82.1,
      brief: "该客户位于低空经济产业链中游整机制造节点，行业景气度持续提升，同区域同链企业较少，具备重点跟进价值。",
      nextStep: "建议跟进"
    },
    {
      id: "huayu",
      name: "四川华宇智能设备有限公司",
      district: "锦江区",
      industry: "先进制造",
      tag: "待跟进",
      revenue: "2000万-5000万",
      creditRange: "1000 - 2000万",
      monthlySettlement: "90 万元",
      settlement: "中",
      founded: "2019年",
      attributes: ["设备更新", "先进制造"],
      policyScore: 76,
      chainScore: 74,
      brief: "设备更新需求明确，可作为制造业政策覆盖名单进行轻量跟进。",
      nextStep: "记录跟进"
    },
    {
      id: "baili",
      name: "成都百利天恒药业股份有限公司",
      district: "武侯区",
      industry: "生物医药",
      tag: "重点客户",
      revenue: "1亿以上",
      creditRange: "1亿-1.5亿",
      monthlySettlement: "680 万元",
      settlement: "高",
      founded: "2006年",
      attributes: ["创新药龙头", "重点客户"],
      policyScore: 89,
      chainScore: 91,
      brief: "研发能力强，政策命中创新药与高端医疗器械方向，适合通过研发贷和知识产权质押组合服务。",
      nextStep: "生成话术"
    }
  ]
};

window.CMB_DASHBOARD_DATA.policyAnalysis = {
  name: "人工智能产业链",
  scope: "成都区域 · 政策分析",
  kpis: [
    { label: "相关政策总量", value: 128, unit: "条", tone: "total" },
    { label: "鼓励政策", value: 78, unit: "条", tone: "support" },
    { label: "中性政策", value: 32, unit: "条", tone: "neutral" },
    { label: "抑制政策", value: 18, unit: "条", tone: "restrict" }
  ],
  sentiments: [
    { label: "鼓励", count: 78, ratio: "60.9%", tone: "support", description: "有利于产业发展、技术创新与市场拓展的支持性政策" },
    { label: "中性", count: 32, ratio: "25.0%", tone: "neutral", description: "维持市场秩序、规范管理、平衡多方利益的中性政策" },
    { label: "抑制", count: 18, ratio: "14.1%", tone: "restrict", description: "限制产能扩张、提高准入门槛或限制行为的约束性政策" }
  ],
  policies: [
    {
      tone: "support",
      tag: "鼓励",
      title: "成都市人工智能产业高质量发展行动方案（2025-2027年）",
      summary: "支持大模型研发、行业应用与算力基础设施建设"
    },
    {
      tone: "neutral",
      tag: "中性",
      title: "成都市人工智能产业项目管理办法（试行）",
      summary: "规范项目申报、验收与专项资金绩效管理"
    },
    {
      tone: "restrict",
      tag: "抑制",
      title: "成都市数据安全与算法治理实施细则",
      summary: "对高风险数据处理与算法应用提出合规约束"
    }
  ],
  conclusion: "当前人工智能政策以鼓励为主（60.9%），重点支持核心技术研发、行业模型与场景落地；中性政策占25.0%，主要规范项目管理与资金绩效；抑制政策占14.1%，集中在数据安全与算法治理。"
};

window.CMB_DASHBOARD_DATA.customers.unshift({
  id: "xiangxiang",
  name: "成都翔翔低空科技有限公司",
  shortMark: "翔",
  district: "高新区",
  industry: "低空经济",
  industryName: "低空经济产业链",
  rating: "A",
  manager: "张经理",
  tag: "重点客户",
  revenue: "2.48亿元",
  creditRange: "3000万-5000万",
  monthlySettlement: "1,250万元",
  settlement: "高",
  founded: "2016年",
  attributes: ["专精特新", "低空经济", "高新区"],
  policyScore: 87.9,
  chainScore: 89,
  brief: "客户处于低空经济产业链关键环节，经营与结算活跃度持续上行，具备政策项目申报和综合金融服务的跟进价值。",
  keyMetrics: [
    { label: "年营收", value: "2.48", unit: "亿元", delta: "同比 +18.6%", tone: "red" },
    { label: "净利润", value: "3,860", unit: "万元", delta: "同比 +22.3%", tone: "gold" },
    { label: "月均结算额", value: "1,250", unit: "万元", delta: "同比 +15.7%", tone: "blue" },
    { label: "授信使用率", value: "58", unit: "%", delta: "较上月 +3.2%", tone: "green" }
  ],
  industryTrend: {
    months: ["1月", "2月", "3月", "4月", "5月", "6月"],
    values: [76.5, 79.2, 81.8, 84.1, 86.3, 87.9]
  },
  industryInsight: "近6个月景气上行，核心机会集中在上游零部件与运营服务",
  policyTones: [
    { tone: "support", label: "鼓励", lines: ["低空装备创新", "应用示范"] },
    { tone: "neutral", label: "中性", lines: ["园区建设规范", "管理要求"] },
    { tone: "restrict", label: "抑制", lines: ["高耗能配套", "项目限制"] }
  ],
  policySummary: "鼓励创新应用与安全监管并行，规范园区建设，控制高耗能配套。",
  nextStep: "记录跟进"
});

window.CMB_DASHBOARD_DATA.customerLayers = [
  {
    id: "upper",
    code: "K上沿",
    name: "科创赛道客户",
    description: "技术驱动、高成长、高研发投入的科创企业",
    count: 2186,
    ratio: "25.3%",
    trend: "+12.6%",
    tone: "upper",
    customerIds: ["xiangxiang", "zhilian", "zhihang"]
  },
  {
    id: "lower",
    code: "K下沿",
    name: "稳健实体客户",
    description: "经营稳定、现金流清晰、产业基础扎实的实体企业",
    count: 4236,
    ratio: "49.0%",
    trend: "+5.8%",
    tone: "lower",
    customerIds: ["baili", "huayu", "puxin"]
  },
  {
    id: "vertical",
    code: "K竖线",
    name: "其他成长客户",
    description: "处于转型、培育或观察阶段的其他属地企业",
    count: 2220,
    ratio: "25.7%",
    trend: "+3.2%",
    tone: "vertical",
    customerIds: ["puxin", "huayu", "zhilian"]
  }
];

window.CMB_DASHBOARD_DATA.workbenchActions = [
  { id: "region", mode: "看", tone: "red", title: "看区域", summary: "定位高密度客群与重点片区", meta: "2 个重点区域", view: "map", action: "进入地图" },
  { id: "industry", mode: "看", tone: "blue", title: "看行业", summary: "查看产业景气与链上结构", meta: "低空经济 87.9", view: "industry", action: "行业洞察" },
  { id: "policy", mode: "看", tone: "green", title: "看政策", summary: "识别扶持机会与风险告警", meta: "31 条鼓励政策", view: "policy", action: "政策分析" },
  { id: "customer", mode: "看", tone: "purple", title: "看客户", summary: "汇总区域、行业和政策画像", meta: "6 户重点客户", view: "customer", action: "客户360" },
  { id: "follow", mode: "做", tone: "orange", title: "做跟进", summary: "将重点客户加入今日跟进计划", meta: "待安排", customerId: "xiangxiang", action: "加入计划" }
];

window.CMB_DASHBOARD_DATA.policyChains = [
  Object.assign({
    id: "ai",
    category: "数字经济",
    external: [
      { level: "国家", count: 42, signal: "持续加码", detail: "算力基础设施、行业大模型和数据要素" },
      { level: "四川省", count: 37, signal: "加速落地", detail: "制造、医疗与政务应用场景示范" },
      { level: "成都市", count: 49, signal: "项目密集", detail: "梯度培育、算力补贴和场景开放" }
    ],
    opportunities: ["核心技术研发补贴", "行业模型示范项目", "算力券与场景开放"],
    alerts: ["数据跨境与算法备案要求趋严", "专项资金项目需关注绩效验收"]
  }, window.CMB_DASHBOARD_DATA.policyAnalysis),
  {
    id: "low-altitude",
    category: "先进制造",
    name: "低空经济产业链",
    scope: "成都区域 · 政策分析",
    kpis: [
      { label: "相关政策总量", value: 96, unit: "条", tone: "total" },
      { label: "鼓励政策", value: 61, unit: "条", tone: "support" },
      { label: "中性政策", value: 24, unit: "条", tone: "neutral" },
      { label: "抑制政策", value: 11, unit: "条", tone: "restrict" }
    ],
    sentiments: [
      { label: "鼓励", count: 61, ratio: "63.5%", tone: "support", description: "支持飞行器研发、场景示范与基础设施建设" },
      { label: "中性", count: 24, ratio: "25.0%", tone: "neutral", description: "规范空域协同、园区建设和项目验收管理" },
      { label: "抑制", count: 11, ratio: "11.5%", tone: "restrict", description: "约束高耗能配套、无序扩张及安全风险项目" }
    ],
    policies: [
      { tone: "support", tag: "鼓励", title: "成都市低空经济高质量发展实施方案", summary: "支持整机研发、核心零部件和示范航线建设" },
      { tone: "neutral", tag: "中性", title: "成都低空基础设施项目管理指引", summary: "规范起降点、通信导航和项目验收管理" },
      { tone: "restrict", tag: "抑制", title: "低空飞行安全与数据合规管理细则", summary: "强化飞行安全、数据采集与运营资质要求" }
    ],
    conclusion: "低空经济政策以鼓励为主，机会集中在核心零部件、整机研发和场景运营；风险主要来自适航、安全、空域和数据合规要求。",
    external: [
      { level: "国家", count: 28, signal: "制度成形", detail: "空域改革、适航审定和基础设施标准" },
      { level: "四川省", count: 31, signal: "场景扩容", detail: "物流、文旅、应急和城市治理场景" },
      { level: "成都市", count: 37, signal: "产业集聚", detail: "整机、零部件、起降设施与运营服务" }
    ],
    opportunities: ["核心零部件研发支持", "示范航线场景开放", "低空基础设施项目"],
    alerts: ["适航审定周期可能影响项目落地", "运营数据与飞行安全要求持续提高"]
  },
  {
    id: "electronic",
    category: "先进制造",
    name: "电子信息产业链",
    scope: "成都区域 · 政策分析",
    kpis: [
      { label: "相关政策总量", value: 154, unit: "条", tone: "total" },
      { label: "鼓励政策", value: 89, unit: "条", tone: "support" },
      { label: "中性政策", value: 43, unit: "条", tone: "neutral" },
      { label: "抑制政策", value: 22, unit: "条", tone: "restrict" }
    ],
    sentiments: [
      { label: "鼓励", count: 89, ratio: "57.8%", tone: "support", description: "支持关键器件、先进封装与国产化替代" },
      { label: "中性", count: 43, ratio: "27.9%", tone: "neutral", description: "规范园区项目、能耗指标和专项资金管理" },
      { label: "抑制", count: 22, ratio: "14.3%", tone: "restrict", description: "约束低水平重复建设与高耗能落后产能" }
    ],
    policies: [
      { tone: "support", tag: "鼓励", title: "成都市电子信息产业建圈强链行动计划", summary: "支持核心器件、先进封装和链主企业培育" },
      { tone: "neutral", tag: "中性", title: "电子信息重大产业化项目管理办法", summary: "规范项目申报、建设进度和资金绩效" },
      { tone: "restrict", tag: "抑制", title: "高耗能电子制造项目准入指引", summary: "提高能效、环保和产能利用率准入要求" }
    ],
    conclusion: "电子信息政策体系成熟，支持重点集中于关键器件与国产替代；项目筛选需同步关注能耗、环保和重复建设风险。",
    external: [
      { level: "国家", count: 58, signal: "自主可控", detail: "关键技术攻关与产业基础再造" },
      { level: "四川省", count: 41, signal: "链群协同", detail: "集成电路、新型显示和智能终端" },
      { level: "成都市", count: 55, signal: "强链补链", detail: "关键器件、封装测试和链主培育" }
    ],
    opportunities: ["关键器件技术攻关", "设备更新与国产替代", "链主企业配套项目"],
    alerts: ["高耗能项目准入门槛提高", "需防范低水平重复建设"]
  }
];

window.CMB_DASHBOARD_DATA.mapPoints.forEach((point) => {
  if (point.customerId) return;
  const customerId = `customer-${point.id}`;
  point.customerId = customerId;
  const revenueByScale = { large: "1亿以上", medium: "3000万-1亿", small: "1000万-3000万" };
  const creditByScale = { large: "3000万-5000万", medium: "1000万-3000万", small: "500万-1000万" };
  window.CMB_DASHBOARD_DATA.customers.push({
    id: customerId,
    name: point.name,
    district: point.districtName,
    industry: point.industry,
    industryName: `${point.industry}产业链`,
    rating: point.quality ? "A" : "B",
    manager: "张经理",
    tag: point.quality ? "优质客户" : "成长客户",
    revenue: revenueByScale[point.scale],
    creditRange: creditByScale[point.scale],
    monthlySettlement: point.scale === "large" ? "380万元" : point.scale === "medium" ? "180万元" : "68万元",
    settlement: point.quality ? "高" : "中",
    founded: "2019年",
    attributes: [point.scaleLabel + "企业", point.industry, point.quality ? "优质客户" : "培育客户"],
    policyScore: point.policyScore,
    chainScore: Math.max(65, point.policyScore - 3),
    brief: `该客户位于${point.districtName}，属于${point.industry}领域，当前预测商机为${point.opportunity}，建议结合区域、行业和政策信息持续跟进。`,
    nextStep: "记录跟进"
  });
});
