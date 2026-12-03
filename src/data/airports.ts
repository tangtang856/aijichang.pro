export type BillingCycle = "monthly" | "quarterly" | "semiannual" | "annual" | "pay-as-you-go";

export interface Plan {
  name: string;
  price: number;
  currency: "CNY" | "USD";
  billingCycle: BillingCycle;
  billingLabel: string;
  /** 单周期可用标称流量（GB），按量包为一次性总流量 */
  trafficGB: number;
  /** 常见基础节点倍率，用于折算实际可用流量；若部分专线倍率波动则在 note 中说明 */
  multiplier: number;
  /** 折算月均等效流量（仅周期性套餐有效，按量包为 null） */
  monthlyEquivalentGB: number | null;
  /** 折算月均等效价格（仅周期性套餐有效，按量包为 null） */
  monthlyEquivalentPrice: number | null;
  note?: string;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;

  officialUrl?: string;
  officialUrlNote?: string;
  affiliateUrl?: string;

  startingPrice?: number;
  startingBillingNote?: string;
  currency?: "CNY" | "USD";

  lineType: string;
  plans: Plan[];

  protocols: string[];
  regions: string[];

  deviceLimit?: string;
  clientSupport: string[];

  aiSupport?: string[];
  streamingSupport?: string[];

  advantages: string[];
  disadvantages: string[];

  suitableFor: string[];
  categories: Array<"budget" | "premium" | "beginner" | "stable" | "ai" | "streaming">;

  /** 公开透明的文档可核验结构维度（不含虚构测速） */
  transparentMetrics: {
    architectureClarity: number;   // 线路与协议披露清晰度 (1-10)
    pricingFlexibility: number;    // 计费周期与门槛灵活度 (1-10)
    deviceFriendliness: number;    // 设备限制与客户端兼容友好度 (1-10)
    regionCoverage: number;        // 节点地区覆盖广度 (1-10)
  };

  sources: string[];
  lastVerified?: string;

  testStatus: "tested" | "official-data" | "unverified";
  unverifiedNotes: string[];
}

export const AIRPORTS: Airport[] = [
  {
    id: "flyingbird",
    name: "飞鸟机场（FlyingBird）",
    slug: "flyingbird",
    tagline: "全 IPLC 专线 · 月付 ¥15 起 · 不限在线设备数",
    description:
      "运营多年的专线机场服务商，主打全节点 IPLC 内网专线与 Shadowsocks 协议，入门月付门槛相对亲民，且公开说明不限制同时在线客户端数量，并提供多平台定制客户端。",
    officialUrl: undefined,
    officialUrlNote: "官网域名随网络环境不定期轮换，建议通过官方公开导航页或 Telegram 频道核实最新入口。",
    startingPrice: 15,
    startingBillingNote: "约 ¥15/月（青铜月付档）",
    currency: "CNY",
    lineType: "IPLC 内网专线",
    plans: [
      {
        name: "青铜套餐（月付）",
        price: 15,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付",
        trafficGB: 100,
        multiplier: 1,
        monthlyEquivalentGB: 100,
        monthlyEquivalentPrice: 15,
        note: "公开参考价，部分时期存在季付/半年付折扣，以官网实时页面为准"
      },
      {
        name: "白银套餐（月付）",
        price: 30,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付",
        trafficGB: 200,
        multiplier: 1,
        monthlyEquivalentGB: 200,
        monthlyEquivalentPrice: 30,
        note: "面向常规主力办公与视频用户"
      },
      {
        name: "黄金套餐（月付）",
        price: 75,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付",
        trafficGB: 500,
        multiplier: 1,
        monthlyEquivalentGB: 500,
        monthlyEquivalentPrice: 75,
        note: "大流量档位，具体活动价以官方后台为准"
      }
    ],
    protocols: ["Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "欧洲部分地区"],
    deviceLimit: "官方公开资料标注不限制同时在线设备数（禁止公开分享账号）",
    clientSupport: ["官方定制客户端（Windows/macOS/Android）", "Clash Verge Rev", "Shadowrocket", "sing-box"],
    aiSupport: ["官方标注支持 ChatGPT 等主流 AI 服务（具体节点可用性随风控波动）"],
    streamingSupport: ["官方标注支持 Netflix、Disney+ 等主流流媒体（具体片库因节点而异）"],
    advantages: [
      "提供 ¥15/月 100GB 的低门槛月付专线方案，试错成本较低",
      "不限制同时在线设备数量，适合手机、电脑、平板多端同用",
      "采用通用 Shadowsocks 协议，主流第三方客户端与官方客户端兼容性高",
      "按月付费灵活，不必被迫一次支付高额年费"
    ],
    disadvantages: [
      "实时晚高峰峰值速率与丢包率本站尚未独立实测",
      "主要提供常规热门地区节点，超冷门国家原生 IP 数量不如主打冷门地区的品牌",
      "官网访问域可能因环境变化调整，需通过可信渠道确认"
    ],
    suitableFor: ["预算 15–30 元/月的性价比用户", "多设备同时在线的家庭或个人用户", "首次接触机场的新手"],
    categories: ["budget", "beginner", "stable", "streaming"],
    transparentMetrics: {
      architectureClarity: 8,
      pricingFlexibility: 9,
      deviceFriendliness: 9,
      regionCoverage: 7
    },
    sources: [
      "飞鸟机场公开套餐介绍与社区整理资料（2026 年核对）",
      "公开客户端支持文档汇总"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    unverifiedNotes: [
      "晚高峰实际测速数据：尚未核实",
      "当前所有单节点的精确倍率明细：尚未核实（计算表按标准 1x 基准估算）",
      "特定冷门流媒体地区解锁稳定性：尚未核实"
    ]
  },
  {
    id: "mojie",
    name: "魔戒机场（Mojie）",
    slug: "mojie",
    tagline: "纯按量不限时流量包 · 低频与备用首选 · 多协议支持",
    description:
      "以纯流量按量计费、不限制使用时长为核心特色的机场服务，支持 VMess、Trojan 与 Hysteria 2 等协议，适合低频使用、临时查资料或作为主力专线之外的应急备用节点。",
    officialUrl: "https://mojie.uk",
    officialUrlNote: "公开常见域名包括 mojie.uk 等镜像，访问前请核对 HTTPS 证书与官方公告。",
    startingPrice: 19.9,
    startingBillingNote: "约 ¥19.9 / 130GB（不限时按量包，用完为止）",
    currency: "CNY",
    lineType: "中转与多协议优化混合线路（不同节点规格有差异）",
    plans: [
      {
        name: "不限时流量包（基础档）",
        price: 19.9,
        currency: "CNY",
        billingCycle: "pay-as-you-go",
        billingLabel: "不限时按量",
        trafficGB: 130,
        multiplier: 1,
        monthlyEquivalentGB: null,
        monthlyEquivalentPrice: null,
        note: "一次性购买不限到期时间，实际流量受节点倍率影响；不纳入月付直接比价"
      }
    ],
    protocols: ["VMess", "Trojan", "Hysteria 2"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "欧洲常见地区"],
    deviceLimit: "尚未核实（部分公开资料标注宽松或不限设备数，请以后台条款为准）",
    clientSupport: ["Clash Verge Rev", "sing-box", "Shadowrocket", "v2rayNG", "Mihomo 内核客户端"],
    aiSupport: ["部分节点支持常见 AI 服务，风控与可用性随出口 IP 变化（尚未独立实测）"],
    streamingSupport: ["部分节点支持常见流媒体解锁，稳定性不如高端独享专线（尚未独立实测）"],
    advantages: [
      "不限时按量计费，流量用完为止，低频用户不会因月度清零浪费预算",
      "单 GB 折算标称成本低，非常适合作为主力机场之外的第二备用订阅",
      "协议涵盖 VMess、Trojan 与抗弱网的 Hysteria 2，适配现代 Mihomo / sing-box 客户端"
    ],
    disadvantages: [
      "中转与低价定位在晚高峰或敏感时期的稳定性预期通常弱于高端 IPLC/IEPL 专线",
      "按量包若长期不用，仍存在服务商运营周期与域名变更风险，不宜一次囤积过大流量",
      "精准节点在线率、倍率列表与设备上限：尚未核实"
    ],
    suitableFor: ["每月流量消耗低于 20GB 的轻度用户", "需要低成本备用机场的双订阅策略用户", "偶尔查阅资料或临时出差用户"],
    categories: ["budget", "beginner"],
    transparentMetrics: {
      architectureClarity: 7,
      pricingFlexibility: 9,
      deviceFriendliness: 7,
      regionCoverage: 7
    },
    sources: [
      "魔戒机场公开按量套餐说明与第三方整理资料（2026 年核对）"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    unverifiedNotes: [
      "实时晚高峰速率与丢包率：尚未核实",
      "精确同时在线设备数上限：尚未核实",
      "高倍率节点占比及具体扣费细则：尚未核实"
    ]
  },
  {
    id: "tagvpn",
    name: "TAG VPN（TAG 机场）",
    slug: "tagvpn",
    tagline: "多国冷门原生 IP 节点 · IEPL/AIA 专线 · 季付起步",
    description:
      "老牌高品质专线机场之一，核心辨识度在于覆盖大量冷门国家/地区节点与原生或家宽属性出口，适合跨境电商、流媒体多区解锁以及对特定国家 IP 有明确需求的用户。",
    officialUrl: "https://tagvpn.net",
    officialUrlNote: "常见主域名为 tagvpn.net，如遇阻断需关注官方公告与可用镜像。",
    startingPrice: 165,
    startingBillingNote: "约 ¥160–¥185/季起（参考按季折合约 ¥55/月，具体以官网档位为准）",
    currency: "CNY",
    lineType: "IEPL / AIA 专线架构",
    plans: [
      {
        name: "基础季度套餐（参考）",
        price: 165,
        currency: "CNY",
        billingCycle: "quarterly",
        billingLabel: "季付（3个月）",
        trafficGB: 750,
        multiplier: 1,
        monthlyEquivalentGB: 250,
        monthlyEquivalentPrice: 55,
        note: "参考公开季付起步区间（¥160–¥185/季，约 250GB/月），实际价格随官方调整"
      }
    ],
    protocols: ["Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "德国", "荷兰", "土耳其", "阿根廷", "巴西", "印度等数十个国家/地区"],
    deviceLimit: "尚未核实（请购买前在官方套餐页确认具体设备或 IP 限制）",
    clientSupport: ["Clash Verge Rev", "Shadowrocket", "Surge", "Loon", "sing-box"],
    aiSupport: ["多国出口覆盖广泛，便于切换至 OpenAI / Anthropic / Google 支持区域"],
    streamingSupport: ["地区覆盖极广，在流媒体跨区与冷门地区内容访问上具备显著结构优势"],
    advantages: [
      "节点覆盖国家与地区数量显著多于普通机场，包含较多冷门地区与原生/家宽类型节点",
      "IEPL/AIA 专线定位，且运营历史相对较长",
      "Shadowsocks 协议通用性强，适配主流规则代理软件"
    ],
    disadvantages: [
      "常以季付、半年付或年付为主，缺乏超低价月付尝鲜门槛",
      "具体套餐的精确设备数限制与各冷门节点倍率：尚未核实",
      "若仅需要港日新美常规节点，为大量冷门地区溢价可能并不划算"
    ],
    suitableFor: ["需要冷门国家或特定地区 IP 的跨境与外贸用户", "多区流媒体爱好者", "需要多区域切换 AI 服务的进阶用户"],
    categories: ["premium", "streaming", "ai", "stable"],
    transparentMetrics: {
      architectureClarity: 8,
      pricingFlexibility: 6,
      deviceFriendliness: 7,
      regionCoverage: 10
    },
    sources: [
      "TAG VPN 公开介绍与 2026 年多方行业整理资料"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    unverifiedNotes: [
      "最新季付/年付精确标价（受汇率或活动浮动）：尚未核实",
      "设备连接数与冷门节点具体倍率表：尚未核实",
      "独立晚高峰测速结果：尚未核实"
    ]
  },
  {
    id: "wgetcloud",
    name: "WgetCloud（原 GaCloud）",
    slug: "wgetcloud",
    tagline: "多线 BGP + 专线架构 · 纯 Trojan 协议 · 面向办公与 AI",
    description:
      "定位中高端的稳定专线机场（前身为 GaCloud），采用多线 BGP 入口配合 IPLC/IEPL 内网专线，并精简统一至 Trojan 传输协议，主打面向开发、外贸与远程办公人群的稳定体验。",
    officialUrl: "https://wgetcloud.ltd",
    officialUrlNote: "常用公开入口为 wgetcloud.ltd，如域名更新请通过其官方渠道确认。",
    startingPrice: 79,
    startingBillingNote: "基础专线约 ¥79/月（160GB），另提供季付/年付档位",
    currency: "CNY",
    lineType: "多线 BGP 入口 + IPLC/IEPL 内网专线",
    plans: [
      {
        name: "基础专线（月付）",
        price: 79,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付",
        trafficGB: 160,
        multiplier: 1,
        monthlyEquivalentGB: 160,
        monthlyEquivalentPrice: 79,
        note: "公开参考价，新用户部分时期有首单折扣"
      },
      {
        name: "基础专线（年付）",
        price: 758,
        currency: "CNY",
        billingCycle: "annual",
        billingLabel: "年付（12个月）",
        trafficGB: 3360,
        multiplier: 1,
        monthlyEquivalentGB: 280,
        monthlyEquivalentPrice: 63.17,
        note: "公开资料显示年付档位单月配额高于月付（约 280GB/月），购买前请务必核实官方当前条款并评估长周期风险"
      }
    ],
    protocols: ["Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "欧洲主要节点"],
    deviceLimit: "尚未核实（不同专线档位可能对应不同设备限制，请以官方后台为准）",
    clientSupport: ["Clash Verge Rev", "Shadowrocket", "Surge", "Stash", "sing-box"],
    aiSupport: ["官方及公开资料重点覆盖 ChatGPT、Gemini 等 AI 工具访问场景"],
    streamingSupport: ["官方标注支持常见国际流媒体解锁，实际片库以节点实时状态为准"],
    advantages: [
      "多线 BGP 入口配合专线架构，兼顾电信、联通、移动不同宽带的接入适应性",
      "统一采用 Trojan 协议，伪装特征成熟，主流客户端普遍原生支持",
      "定位清晰，长期面向高频办公、科研开发和跨境业务场景"
    ],
    disadvantages: [
      "基础月付约 ¥79 起步，每 GB 标称成本明显高于普通性价比机场",
      "历史调整过低价档位，对轻度预算用户门槛偏高",
      "各档位具体设备上限与独立晚高峰延迟测试：尚未核实"
    ],
    suitableFor: ["远程办公与外贸从业者", "高频使用 AI 编程与大模型的开发者", "预算充足、将稳定性置于低价之上的用户"],
    categories: ["premium", "stable", "ai"],
    transparentMetrics: {
      architectureClarity: 9,
      pricingFlexibility: 6,
      deviceFriendliness: 8,
      regionCoverage: 8
    },
    sources: [
      "WgetCloud 公开产品资料与 2026 年行业评测整理"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    unverifiedNotes: [
      "最新月付/年付上架档位与首单折扣细则：尚未核实",
      "各档位同时在线设备数限制：尚未核实",
      "本站独立测速与晚高峰丢包率：尚未核实"
    ]
  },
  {
    id: "nexitally",
    name: "奶昔机场（Nexitally）",
    slug: "nexitally",
    tagline: "旗舰高端专线 · 自研面板与客户端 · 500GB 大流量档",
    description:
      "中文机场领域知名度极高的老牌高端专线服务商，拥有自研管理面板与定制客户端体系，支持 Shadowsocks、Trojan 及 AnyTLS 等协议，以高定价与大流量高品质专线定位著称。",
    officialUrl: "https://nexitally.com",
    officialUrlNote: "公开主域名为 nexitally.com，建议配合其官方 Telegram 频道防失联。",
    startingPrice: 123,
    startingBillingNote: "Smart Access 约 ¥123 / 31天（500GB，限 2 台设备）",
    currency: "CNY",
    lineType: "高端内网专线架构",
    plans: [
      {
        name: "Smart Access（31天周期）",
        price: 123,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "31天月付",
        trafficGB: 500,
        multiplier: 1,
        monthlyEquivalentGB: 500,
        monthlyEquivalentPrice: 123,
        note: "公开参考价，按 31 天周期计费，基础限制 2 台设备在线"
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "AnyTLS"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "欧洲及多地区高端专线"],
    deviceLimit: "Smart Access 基础套餐公开标注限制 2 台设备同时在线",
    clientSupport: ["自研专属客户端", "Clash Verge Rev", "Shadowrocket", "Surge", "sing-box"],
    aiSupport: ["广泛用于 ChatGPT、Claude 等高频 AI 场景（实际解锁视节点策略而定）"],
    streamingSupport: ["支持 Netflix、Disney+、YouTube Premium 等常见国际流媒体场景"],
    advantages: [
      "协议更新跟进积极（支持 Shadowsocks、Trojan 及 AnyTLS），技术栈成熟",
      "500GB 单周期大流量配额，单 GB 折算成本在高端专线阵营中具备一定规模优势",
      "自研面板与客户端体系完善，老牌运营周期长"
    ],
    disadvantages: [
      "单月起步门槛约 ¥123，对普通轻度或预算有限用户明显偏高",
      "基础 Smart Access 限制 2 台设备同时在线，多端用户可能受限",
      "轻量低价套餐供应不稳定，常规入手成本较高"
    ],
    suitableFor: ["月消耗 300–500GB 且预算充裕的重度用户", "对稳定性和品牌资历要求高的专业人士", "AI 重度使用者与 4K 流媒体用户"],
    categories: ["premium", "stable", "ai", "streaming"],
    transparentMetrics: {
      architectureClarity: 9,
      pricingFlexibility: 5,
      deviceFriendliness: 7,
      regionCoverage: 9
    },
    sources: [
      "Nexitally 公开套餐介绍与行业整理文档（2026 年核对）"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    unverifiedNotes: [
      "轻量套餐是否开放及当前精确售价：尚未核实",
      "部分高阶专线节点的实际倍率细则：尚未核实",
      "独立晚高峰测速数据：尚未核实"
    ]
  },
  {
    id: "amytelecom",
    name: "AmyTelecom（Amy 机场）",
    slug: "amytelecom",
    tagline: "深港 IPLC 专线 · 奶昔体系轻量分支 · SS-2022 协议",
    description:
      "知名高端品牌 Nexitally（奶昔）体系下的关联分支品牌，主打深港 IPLC 高品质专线与 Shadowsocks / SS-2022 协议，提供比主站更轻量的入门年付及中档月付选择。",
    officialUrl: "https://amytele.com",
    officialUrlNote: "常见公开域包括 amytele.com 等，使用前请确认官方最新可用域。",
    startingPrice: 57,
    startingBillingNote: "Gold 月付约 ¥57/月（300GB）；Bronze 轻量年付约 ¥273/年（50GB/月）",
    currency: "CNY",
    lineType: "深港 IPLC 专线架构",
    plans: [
      {
        name: "Gold 套餐（月付）",
        price: 57,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付",
        trafficGB: 300,
        multiplier: 1,
        monthlyEquivalentGB: 300,
        monthlyEquivalentPrice: 57,
        note: "公开参考价，适合月流量 200–300GB 的中高端用户"
      },
      {
        name: "Bronze 套餐（年付）",
        price: 273,
        currency: "CNY",
        billingCycle: "annual",
        billingLabel: "年付（12个月）",
        trafficGB: 600,
        multiplier: 1,
        monthlyEquivalentGB: 50,
        monthlyEquivalentPrice: 22.75,
        note: "轻量年付档位（50GB/月），选购年付前请综合评估自身长期需求"
      }
    ],
    protocols: ["Shadowsocks", "Shadowsocks-2022"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "欧洲部分地区"],
    deviceLimit: "尚未核实（不同套餐档位可能存在差异，请以官方后台说明为准）",
    clientSupport: ["Clash Verge Rev", "Shadowrocket", "Surge", "Loon", "sing-box"],
    aiSupport: ["公开资料标注支持 ChatGPT 等常见 AI 服务访问"],
    streamingSupport: ["公开资料标注支持 Netflix、Disney+ 等主流流媒体"],
    advantages: [
      "与奶昔主站同源专线体系，但月付 Gold 档位（约 ¥57/300GB）门槛更亲和",
      "支持 Shadowsocks-2022 现代加密协议，兼顾性能与主流内核兼容性",
      "兼顾轻量年付与中大流量月付，档位梯度比单一高价方案更灵活"
    ],
    disadvantages: [
      "Bronze 轻量档主要为年付模式，单月仅 50GB，不适合大流量视频用户",
      "设备同时在线限制与特殊节点倍率明细：尚未核实",
      "非超低价定位，预算在 20 元/月以下的用户需考虑入门品牌"
    ],
    suitableFor: ["想体验高端深港专线但觉得奶昔主站门槛偏高的用户", "月消耗 200–300GB 的 AI 与流媒体用户", "追求稳定性的中高端个人用户"],
    categories: ["premium", "stable", "ai", "streaming"],
    transparentMetrics: {
      architectureClarity: 8,
      pricingFlexibility: 7,
      deviceFriendliness: 8,
      regionCoverage: 8
    },
    sources: [
      "AmyTelecom 公开资料与 2026 年行业整理记录"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data",
    unverifiedNotes: [
      "各档位精确在线设备限制：尚未核实",
      "当前实时汇率/定价变动与折扣活动：尚未核实",
      "本站独立测速数据：尚未核实"
    ]
  }
];

export function computeOverallScore(airport: Airport): number {
  const m = airport.transparentMetrics;
  const sum = m.architectureClarity + m.pricingFlexibility + m.deviceFriendliness + m.regionCoverage;
  return Number((sum / 4).toFixed(1));
}

export function computeCostPerGB(plan: Plan): number {
  const effectiveGB = plan.trafficGB / (plan.multiplier || 1);
  return Number((plan.price / effectiveGB).toFixed(3));
}
