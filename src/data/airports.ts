export type BillingCycle = "monthly" | "quarterly" | "semiannual" | "annual" | "pay-as-you-go";

export interface Plan {
  name: string;
  price: number;
  currency: "CNY" | "USD";
  billingCycle: BillingCycle;
  billingLabel: string;
  /** 单周期可用标称流量（GB），按量/不限时包为一次性总流量 */
  trafficGB: number;
  /** 基准倍率（用于折算实际可用流量） */
  multiplier: number;
  /** 折算月均等效流量（仅周期性套餐有效，不限时包为 null） */
  monthlyEquivalentGB: number | null;
  /** 折算月均等效价格（仅周期性套餐有效，不限时包为 null） */
  monthlyEquivalentPrice: number | null;
  bandwidth?: string;
  deviceLimit?: string;
  note?: string;
}

export interface BrandTDK {
  reviewTitle: string;
  reviewDescription: string;
  reviewKeywords: string;
  profileTitle: string;
  profileDescription: string;
  profileKeywords: string;
}

export interface Airport {
  tdk: BrandTDK;
  rank: number;
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;

  officialUrl?: string;
  affiliateUrl: string;

  startingPrice: number;
  startingBillingNote: string;
  currency: "CNY" | "USD";

  lineType: string;
  plans: Plan[];

  protocols: string[];
  regions: string[];

  deviceLimit: string;
  clientSupport: string[];

  aiSupport: string[];
  streamingSupport: string[];

  advantages: string[];
  disadvantages: string[];

  suitableFor: string[];
  categories: Array<"budget" | "premium" | "beginner" | "stable" | "ai" | "streaming">;

  /** 公开透明的文档可核验结构维度（1-10分，不含虚构测速） */
  transparentMetrics: {
    architectureClarity: number;
    pricingFlexibility: number;
    deviceFriendliness: number;
    regionCoverage: number;
  };

  sources: string[];
  lastVerified: string;

  testStatus: "tested" | "official-data" | "unverified";
  unverifiedNotes: string[];
}

export const AIRPORTS: Airport[] = [
  {
    "rank": 1,
    "id": "breezenet",
    "name": "微风网络（Breezenet）",
    "slug": "breezenet",
    "tagline": "IEPL/IPLC 专线 · 月付 ¥8 起 200GB · VLESS / SS / Trojan",
    "description": "主打高性价比大流量 IEPL/IPLC 专线定位的机场服务，起步月付仅 ¥8 即可获得 200GB 流量，进阶档提供 ¥18/月 500GB 大流量配额，支持 VLESS、Shadowsocks 与 Trojan 多协议。",
    "officialUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "affiliateUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "startingPrice": 8,
    "startingBillingNote": "¥8/月起（200GB 月付入门版）",
    "currency": "CNY",
    "lineType": "IEPL / IPLC 专线",
    "plans": [
      {
        "name": "微风入门版",
        "price": 8,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 200,
        "multiplier": 1,
        "monthlyEquivalentGB": 200,
        "monthlyEquivalentPrice": 8,
        "bandwidth": "500 Mbps（资料标注）",
        "deviceLimit": "4 台设备",
        "note": "¥8/月起，200GB 超大月付流量"
      },
      {
        "name": "微风进阶版",
        "price": 18,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 500,
        "multiplier": 1,
        "monthlyEquivalentGB": 500,
        "monthlyEquivalentPrice": 18,
        "bandwidth": "1000 Mbps（资料标注）",
        "deviceLimit": "6 台设备",
        "note": "500GB 大流量专线进阶档"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "4–6 台设备同时在线（随套餐档位区分）",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box",
      "v2rayNG",
      "Clash Meta for Android"
    ],
    "aiSupport": [
      "ChatGPT Plus",
      "Claude",
      "Perplexity",
      "Midjourney（公开资料标注）"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K",
      "TikTok（公开资料标注）"
    ],
    "advantages": [
      "¥8/月 200GB 与 ¥18/月 500GB 在月付阵营中每 GB 标称成本极低",
      "同时支持 VLESS、Shadowsocks、Trojan 三种主流协议，客户端兼容面广",
      "支持 4–6 台设备同时在线，覆盖常规个人手机、电脑与平板多端场景",
      "覆盖港、台、日、新、美、英、德等常用地区"
    ],
    "disadvantages": [
      "参考资料提示入门档在大型促销高峰期可能存在节点排队拥挤风险",
      "季付、年付及不限时套餐细则未在公开整理资料中列示",
      "实时晚高峰速率、丢包率与具体倍率细则：尚未独立实测"
    ],
    "suitableFor": [
      "追求低月付大流量的性价比用户",
      "日常刷视频、查资料与使用 AI 的个人用户",
      "首次尝试机场的新手"
    ],
    "categories": [
      "budget",
      "beginner",
      "ai",
      "streaming"
    ],
    "transparentMetrics": {
      "architectureClarity": 9,
      "pricingFlexibility": 9,
      "deviceFriendliness": 8,
      "regionCoverage": 8
    },
    "sources": [
      "提取自 jiediantuijian.shop 公开套餐与线路整理资料（2026-12-03 核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本站独立晚高峰测速与丢包率：尚未核实",
      "是否存在特定冷门节点高倍率扣费：尚未核实",
      "优惠码及实时促销有效期请以官网结算页为准"
    ],
    "tdk": {
      "reviewTitle": "微风网络机场怎么样？2026 Breezenet 套餐价格、200GB–500GB 流量、IEPL 节点与测速评测 | AI机场志",
      "reviewDescription": "微风网络（Breezenet）怎么样？深度解析微风网络机场 2026 套餐价格（月付 ¥8/200GB、¥18/500GB）、IEPL/IPLC 专线节点分布（港台日新美英德）、VLESS/SS/Trojan 协议、4–6 台设备限制、500–1000Mbps 端口标注与晚高峰测速核验说明，附官网入口。",
      "reviewKeywords": "微风网络,微风网络机场,Breezenet,微风网络怎么样,微风网络如何,微风网络套餐价格,微风网络流量,微风网络节点,微风网络测速,微风网络评测,微风网络官网",
      "profileTitle": "微风网络（Breezenet）机场资料档案：¥8 起套餐价格、节点分布、协议与测速核验说明 | AI机场志",
      "profileDescription": "微风网络（Breezenet）机场完整参数档案：整理微风入门版 ¥8/月 200GB 与进阶版 ¥18/月 500GB 资费、IEPL/IPLC 线路、多地区节点清单、端口带宽标注、AI 与流媒体解锁资料及测速核验状态。",
      "profileKeywords": "微风网络官网,微风网络Breezenet,微风网络参数,微风网络价格表,微风网络节点列表,微风网络测速说明,IEPL专线机场"
    }
  },
  {
    "rank": 2,
    "id": "muguang",
    "name": "暮光网络（Twilight）",
    "slug": "muguang",
    "tagline": "专线节点 · 月付 ¥20 起 120GB · VLESS / Shadowsocks",
    "description": "提供清晰月付阶梯的专线节点机场，基础月付 ¥20 包含 120GB 流量，海量进阶月付 ¥38 包含 300GB 流量，采用 VLESS 与 Shadowsocks 双协议架构。",
    "officialUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "affiliateUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "startingPrice": 20,
    "startingBillingNote": "¥20/月起（120GB 专线基础月付）",
    "currency": "CNY",
    "lineType": "专线节点",
    "plans": [
      {
        "name": "专线基础月付",
        "price": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 120,
        "multiplier": 1,
        "monthlyEquivalentGB": 120,
        "monthlyEquivalentPrice": 20,
        "bandwidth": "500 Mbps（资料标注）",
        "deviceLimit": "4 台设备",
        "note": "¥20/月起，120GB/月专线节点"
      },
      {
        "name": "海量进阶月付",
        "price": 38,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 300,
        "multiplier": 1,
        "monthlyEquivalentGB": 300,
        "monthlyEquivalentPrice": 38,
        "bandwidth": "800 Mbps（资料标注）",
        "deviceLimit": "6 台设备",
        "note": "300GB/月大流量支持，每 GB 约 ¥0.127"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "德国",
      "英国"
    ],
    "deviceLimit": "4–6 台设备同时在线",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box",
      "v2rayNG"
    ],
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini（公开资料标注）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube Premium（公开资料标注）"
    ],
    "advantages": [
      "进阶档 ¥38/300GB 单价约 ¥0.127/GB，在 20–40 元专线区间较为均衡",
      "支持 VLESS 与 Shadowsocks 双协议，兼顾现代抗干扰能力与通用兼容性",
      "官方直售定价透明，无需研究复杂折扣套路"
    ],
    "disadvantages": [
      "参考资料提示暂无免费试用通道，设备限制在 4–6 台",
      "未列示按量不限时流量包，轻度低频用户易产生月度流量结余浪费",
      "晚高峰实测延迟与丢包率：尚未独立实测"
    ],
    "suitableFor": [
      "每月消耗 100–300GB 的常规主力用户",
      "偏好 VLESS 现代协议的 AI 与流媒体用户"
    ],
    "categories": [
      "stable",
      "ai",
      "streaming"
    ],
    "transparentMetrics": {
      "architectureClarity": 8,
      "pricingFlexibility": 8,
      "deviceFriendliness": 8,
      "regionCoverage": 8
    },
    "sources": [
      "提取自 jiediantuijian.shop 公开套餐与线路整理资料（2026-12-03 核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本站独立晚高峰测速与在线率：尚未核实",
      "季付/年付政策及单节点倍率：尚未核实"
    ],
    "tdk": {
      "reviewTitle": "暮光网络机场怎么样？2026 Twilight 套餐价格、120GB–300GB 流量、专线节点与测速评测 | AI机场志",
      "reviewDescription": "暮光网络（Twilight）机场如何？全面拆解暮光网络 2026 套餐价格（月付 ¥20/120GB、¥38/300GB）、专线节点地区（港台日新美德英）、VLESS/Shadowsocks 双协议、500–800Mbps 端口标注、AI/流媒体支持与测速核验状态。",
      "reviewKeywords": "暮光网络,暮光网络机场,Twilight机场,暮光网络怎么样,暮光网络如何,暮光网络套餐价格,暮光网络流量,暮光网络节点,暮光网络测速,暮光网络评测,暮光网络官网",
      "profileTitle": "暮光网络（Twilight）机场资料档案：¥20 起套餐价格、VLESS 节点、流量与测速说明 | AI机场志",
      "profileDescription": "暮光网络（Twilight）机场结构化参数档案：汇总专线基础月付 ¥20/120GB、海量进阶 ¥38/300GB 价格流量表、VLESS/SS 协议兼容、4–6 台设备配额、端口标注与晚高峰测速核验说明。",
      "profileKeywords": "暮光网络官网,暮光网络参数,暮光网络价格表,暮光网络节点,暮光网络测速,VLESS专线机场"
    }
  },
  {
    "rank": 3,
    "id": "feimaoyun",
    "name": "飞猫云（FlyCat）",
    "slug": "feimaoyun",
    "tagline": "月付 ¥16 起 350GB（年付折算约 ¥7/月起）· 新手友好",
    "description": "主打高性价比与新手易上手体验的综合型机场，采用 IEPL/IPLC 与优质中转双线调度，畅享月付版 ¥16 即可提供 350GB 流量，另提供年付折算约 ¥7/月起（150GB/月）特惠方案。",
    "officialUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "affiliateUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "startingPrice": 16,
    "startingBillingNote": "畅享月付 ¥16/月（350GB）；特惠年付折算约 ¥7/月起（150GB/月）",
    "currency": "CNY",
    "lineType": "IEPL / IPLC + 优质中转双线冗余",
    "plans": [
      {
        "name": "畅享月付版",
        "price": 16,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 350,
        "multiplier": 1,
        "monthlyEquivalentGB": 350,
        "monthlyEquivalentPrice": 16,
        "bandwidth": "800 Mbps（资料标注）",
        "deviceLimit": "6 台设备",
        "note": "¥16/月 350GB，双线冗余入口智能调度"
      },
      {
        "name": "特惠年付折算档",
        "price": 84,
        "currency": "CNY",
        "billingCycle": "annual",
        "billingLabel": "年付折算（参考约¥7/月起）",
        "trafficGB": 1800,
        "multiplier": 1,
        "monthlyEquivalentGB": 150,
        "monthlyEquivalentPrice": 7,
        "bandwidth": "400 Mbps（资料标注）",
        "deviceLimit": "4 台设备",
        "note": "参考资料仅标注折算约 ¥7/月起（150GB/月），一次性年付总价以官网实时结算页为准"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "V2Ray",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "韩国",
      "德国",
      "英国"
    ],
    "deviceLimit": "4–6 台设备同时在线",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box",
      "v2rayNG",
      "一键导入支持"
    ],
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Copilot（公开资料标注）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube Premium（公开资料标注）"
    ],
    "advantages": [
      "畅享月付版 ¥16/月 350GB，每 GB 标称单价约 ¥0.046，大流量性价比突出",
      "同时提供 SS / V2Ray / Trojan 协议与新手友好一键配置，入门门槛低",
      "包含韩国在内的东亚及欧美常见地区，支持 4–6 台设备"
    ],
    "disadvantages": [
      "参考资料提示冷门小众国家地区节点较少",
      "特惠年付档位一次性精确总价未在外部资料列示，且首次试用建议优先选月付",
      "实时晚高峰测速与节点倍率明细：尚未独立实测"
    ],
    "suitableFor": [
      "预算 15–20 元且每月需要 200–350GB 流量的新手与常规用户",
      "多设备日常追剧与查资料用户"
    ],
    "categories": [
      "budget",
      "beginner",
      "streaming"
    ],
    "transparentMetrics": {
      "architectureClarity": 8,
      "pricingFlexibility": 9,
      "deviceFriendliness": 9,
      "regionCoverage": 8
    },
    "sources": [
      "提取自 jiediantuijian.shop 公开套餐与线路整理资料（2026-12-03 核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "特惠年付一次性实付总额：尚未核实（按折算 ¥7/月 × 12 估算参考）",
      "本站独立晚高峰速率与丢包率：尚未核实"
    ],
    "tdk": {
      "reviewTitle": "飞猫云机场怎么样？2026 FlyCat 月付 ¥16/350GB 价格、双线节点、年付折算与测速评测 | AI机场志",
      "reviewDescription": "飞猫云（FlyCat）机场如何？深入评测飞猫云 2026 畅享月付 ¥16/350GB 与年付折算约 ¥7/月（150GB/月）套餐价格、IEPL/IPLC+中转双线冗余节点、SS/V2Ray/Trojan 三协议、400–800Mbps 端口标注与测速核验情况。",
      "reviewKeywords": "飞猫云,飞猫云机场,FlyCat机场,飞猫云怎么样,飞猫云如何,飞猫云套餐价格,飞猫云流量,飞猫云节点,飞猫云测速,飞猫云评测,飞猫云官网",
      "profileTitle": "飞猫云（FlyCat）机场资料档案：套餐价格表、350GB 流量、节点协议与测速核验说明 | AI机场志",
      "profileDescription": "飞猫云（FlyCat）完整资料档案：涵盖畅享月付 ¥16/350GB 及特惠年付折算档参数、港台日新美韩德英节点覆盖、一键客户端兼容、4–6 台设备限制与晚高峰测速核验说明。",
      "profileKeywords": "飞猫云官网,飞猫云参数,飞猫云价格表,飞猫云节点列表,飞猫云测速说明,性价比大流量机场"
    }
  },
  {
    "rank": 4,
    "id": "wuyou",
    "name": "无忧（WorryFree）",
    "slug": "wuyou",
    "tagline": "IPLC 专线 · 月付 ¥19 起 100GB · SS / V2Ray 双协议",
    "description": "定位亲民档 IPLC 专线机场，基础版月付 ¥19 包含 100GB 流量，进阶版 ¥36 提供 260GB 流量，支持 Shadowsocks 与 V2Ray 经典协议，面向注重专线性价比的个人用户。",
    "officialUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "affiliateUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "startingPrice": 19,
    "startingBillingNote": "¥19/月起（100GB IPLC 专线基础版）",
    "currency": "CNY",
    "lineType": "IPLC 专线",
    "plans": [
      {
        "name": "无忧基础版",
        "price": 19,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 100,
        "multiplier": 1,
        "monthlyEquivalentGB": 100,
        "monthlyEquivalentPrice": 19,
        "bandwidth": "400 Mbps（资料标注）",
        "deviceLimit": "4 台设备",
        "note": "¥19/月起，100GB/月 IPLC 专线"
      },
      {
        "name": "无忧进阶版",
        "price": 36,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 260,
        "multiplier": 1,
        "monthlyEquivalentGB": 260,
        "monthlyEquivalentPrice": 36,
        "bandwidth": "800 Mbps（资料标注）",
        "deviceLimit": "6 台设备",
        "note": "260GB/月进阶专线，每 GB 成本降至约 ¥0.138"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "4–6 台设备同时在线",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box",
      "v2rayNG"
    ],
    "aiSupport": [
      "ChatGPT",
      "Claude（公开资料标注）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube HD（公开资料标注）"
    ],
    "advantages": [
      "¥19/月即可入手 IPLC 专线定位套餐，月付门槛控制在 20 元以内",
      "进阶版 ¥36/260GB 性价比提升明显，适合中等流量主力用户",
      "Shadowsocks / V2Ray 双协议覆盖全平台老旧与最新客户端"
    ],
    "disadvantages": [
      "基础档标称端口 400 Mbps 处于中等水平，重度大文件下载需选进阶版",
      "协议暂未列示 Hysteria 2 或 VLESS 等新一代抗弱网协议",
      "实时晚高峰速度与节点倍率：尚未独立实测"
    ],
    "suitableFor": [
      "预算 20 元左右想尝试 IPLC 专线的个人用户",
      "日常办公、查资料与适度视频用户"
    ],
    "categories": [
      "budget",
      "stable",
      "beginner"
    ],
    "transparentMetrics": {
      "architectureClarity": 8,
      "pricingFlexibility": 8,
      "deviceFriendliness": 8,
      "regionCoverage": 8
    },
    "sources": [
      "提取自 jiediantuijian.shop 公开套餐与线路整理资料（2026-12-03 核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本站独立晚高峰测速数据：尚未核实",
      "特定冷门节点倍率与优惠码状态：尚未核实"
    ],
    "tdk": {
      "reviewTitle": "无忧机场怎么样？2026 WorryFree IPLC 专线 ¥19 起价格、流量、节点与测速核验评测 | AI机场志",
      "reviewDescription": "无忧（WorryFree）机场如何？客观分析无忧机场 2026 套餐价格（月付 ¥19/100GB、¥36/260GB）、真实 IPLC 专线架构、Shadowsocks/V2Ray 协议、400–800Mbps 端口标注、港台日新美英德节点与测速核验状态。",
      "reviewKeywords": "无忧机场,无忧链接,WorryFree机场,无忧机场怎么样,无忧机场如何,无忧机场套餐价格,无忧机场流量,无忧机场节点,无忧机场测速,无忧机场评测,无忧官网",
      "profileTitle": "无忧（WorryFree）机场资料档案：IPLC 套餐价格、100GB–260GB 流量与节点测速说明 | AI机场志",
      "profileDescription": "无忧（WorryFree）机场参数档案：收录无忧基础版 ¥19/月 100GB 与进阶版 ¥36/月 260GB 套餐价格、IPLC 专线地区覆盖、4–6 台设备限制、端口标注及独立测速核验说明。",
      "profileKeywords": "无忧机场官网,无忧WorryFree,无忧机场参数,无忧套餐价格表,无忧节点,IPLC专线测速"
    }
  },
  {
    "rank": 5,
    "id": "lingmao",
    "name": "灵猫（Civet）",
    "slug": "lingmao",
    "tagline": "IPLC 专线 · 月付 ¥25 起 150GB · 全节点 AI 与流媒体定位",
    "description": "定位中端真实 IPLC 专线的机场服务，提供 ¥25/月 150GB 专线版与 ¥48/月 350GB 旗舰大流量版，采用 V2Ray 与 Shadowsocks 协议，侧重晚高峰稳定与原生解锁体验。",
    "officialUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "affiliateUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "startingPrice": 25,
    "startingBillingNote": "¥25/月起（150GB IPLC 专线版）",
    "currency": "CNY",
    "lineType": "IPLC 专线",
    "plans": [
      {
        "name": "IPLC 专线版",
        "price": 25,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 150,
        "multiplier": 1,
        "monthlyEquivalentGB": 150,
        "monthlyEquivalentPrice": 25,
        "bandwidth": "500 Mbps（资料标注）",
        "deviceLimit": "4 台设备",
        "note": "¥25/月起，150GB/月 IPLC 专线"
      },
      {
        "name": "旗舰大流量版",
        "price": 48,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 350,
        "multiplier": 1,
        "monthlyEquivalentGB": 350,
        "monthlyEquivalentPrice": 48,
        "bandwidth": "1000 Mbps（资料标注）",
        "deviceLimit": "6 台设备",
        "note": "350GB/月千兆档位，面向流媒体与 AI 高频用户"
      }
    ],
    "protocols": [
      "V2Ray",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "4–6 台设备同时在线",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box",
      "v2rayNG"
    ],
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini（公开资料标注）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K（公开资料标注）"
    ],
    "advantages": [
      "真实 IPLC 专线定位明确，旗舰档标称 1000 Mbps 端口与 350GB 大流量",
      "覆盖港、台、日、新、美、英、德等核心区域，兼顾 AI 与流媒体场景",
      "采用成熟稳定的 V2Ray / Shadowsocks 协议，主流客户端零学习成本"
    ],
    "disadvantages": [
      "起步月付 ¥25 属于常规专线门槛，不适合追求 10 元以内超低价的用户",
      "未列示按量不限时流量包",
      "实际原生 IP 解锁比例与晚高峰带宽：尚未独立实测"
    ],
    "suitableFor": [
      "看重 IPLC 专线质量的办公与开发用户",
      "高频使用 Claude / ChatGPT 与 4K 流媒体的用户"
    ],
    "categories": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "transparentMetrics": {
      "architectureClarity": 8,
      "pricingFlexibility": 7,
      "deviceFriendliness": 8,
      "regionCoverage": 8
    },
    "sources": [
      "提取自 jiediantuijian.shop 公开套餐与线路整理资料（2026-12-03 核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本站独立测速与流媒体解锁实测：尚未核实",
      "是否存在高倍率专线节点：尚未核实"
    ],
    "tdk": {
      "reviewTitle": "灵猫机场怎么样？2026 Civet IPLC 专线 ¥25 起价格、150GB–350GB 流量、节点与测速评测 | AI机场志",
      "reviewDescription": "灵猫（Civet）机场如何？深度评测灵猫机场 2026 套餐价格（月付 ¥25/150GB、¥48/350GB）、IPLC 专线节点、V2Ray/Shadowsocks 协议、500–1000Mbps 端口标注、ChatGPT/Claude/4K 流媒体资料及测速核验状态。",
      "reviewKeywords": "灵猫机场,灵猫Civet,灵猫怎么样,灵猫机场如何,灵猫套餐价格,灵猫流量,灵猫节点,灵猫测速,灵猫评测,灵猫官网",
      "profileTitle": "灵猫（Civet）机场资料档案：套餐价格、千兆端口标注、IPLC 节点与测速核验说明 | AI机场志",
      "profileDescription": "灵猫（Civet）机场完整资料档案：汇总 IPLC 专线版 ¥25/150GB 与旗舰版 ¥48/350GB 资费、500–1000Mbps 端口标注、港台日新美英德节点列表、4–6 台设备限制与测速核验说明。",
      "profileKeywords": "灵猫官网,灵猫机场参数,灵猫价格表,灵猫IPLC节点,灵猫测速说明,IPLC机场推荐"
    }
  },
  {
    "rank": 6,
    "id": "flashleap",
    "name": "闪跃（FlashLeap）",
    "slug": "flashleap",
    "tagline": "IPLC 纯专线 · 月付 ¥24 起 150GB · 多协议低延迟定位",
    "description": "定位 IPLC 纯专线架构的稳定型机场服务，提供 ¥24/月 150GB 入门版与 ¥46/月 360GB 进阶版，支持 Shadowsocks、Trojan 与 V2Ray 协议，主打低延迟办公、游戏与 4K 流媒体场景。",
    "officialUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "affiliateUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "startingPrice": 24,
    "startingBillingNote": "¥24/月起（150GB IPLC 纯专线入门版）",
    "currency": "CNY",
    "lineType": "IPLC 纯专线",
    "plans": [
      {
        "name": "纯专线入门版",
        "price": 24,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 150,
        "multiplier": 1,
        "monthlyEquivalentGB": 150,
        "monthlyEquivalentPrice": 24,
        "bandwidth": "500 Mbps（资料标注）",
        "deviceLimit": "4 台设备",
        "note": "¥24/月起，150GB/月 IPLC 纯专线"
      },
      {
        "name": "纯专线进阶版",
        "price": 46,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 360,
        "multiplier": 1,
        "monthlyEquivalentGB": 360,
        "monthlyEquivalentPrice": 46,
        "bandwidth": "1000 Mbps（资料标注）",
        "deviceLimit": "6 台设备",
        "note": "360GB/月进阶档，面向大流量与高码率流媒体"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "4–6 台设备同时在线",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box",
      "v2rayNG",
      "Loon"
    ],
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Midjourney（公开资料标注）"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K（公开资料标注）"
    ],
    "advantages": [
      "IPLC 纯专线架构定位清晰，入门 ¥24/150GB 与进阶 ¥46/360GB 档位梯度合理",
      "支持 Shadowsocks、Trojan、V2Ray 三类经典通用协议，全平台客户端开箱即用",
      "进阶档每 GB 折算约 ¥0.128，在纯专线阵营中具备不错的大流量单价"
    ],
    "disadvantages": [
      "参考资料提示热门促销期部分节点或库存可能紧俏",
      "未在公开资料中列示不限时按量流量包",
      "实时低延迟数值与晚高峰峰值带宽：尚未独立实测"
    ],
    "suitableFor": [
      "看重 IPLC 专线稳定性的常规与中重度用户",
      "需要 300GB+ 月流量的 4K 视频与 AI 用户",
      "偏好通用三协议免折腾的用户"
    ],
    "categories": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "transparentMetrics": {
      "architectureClarity": 9,
      "pricingFlexibility": 7,
      "deviceFriendliness": 8,
      "regionCoverage": 8
    },
    "sources": [
      "提取自 jiediantuijian.shop 公开套餐与线路整理资料（2026-12-03 核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本站独立晚高峰延迟与测速数据：尚未核实",
      "单节点倍率细则：尚未核实"
    ],
    "tdk": {
      "reviewTitle": "闪跃 FlashLeap 机场怎么样？2026 IPLC 纯专线 ¥24 起价格、流量、节点与测速评测 | AI机场志",
      "reviewDescription": "闪跃（FlashLeap）机场如何？详细解析闪跃 2026 套餐价格（月付 ¥24/150GB、¥46/360GB）、IPLC 纯专线低延迟架构、SS/Trojan/V2Ray 三协议、500–1000Mbps 端口标注、节点分布与晚高峰测速核验状态。",
      "reviewKeywords": "闪跃机场,FlashLeap,闪跃怎么样,闪跃机场如何,闪跃套餐价格,闪跃流量,闪跃节点,闪跃测速,FlashLeap评测,闪跃官网",
      "profileTitle": "闪跃（FlashLeap）机场资料档案：纯专线套餐价格、150GB–360GB 流量与节点测速说明 | AI机场志",
      "profileDescription": "闪跃（FlashLeap）机场参数档案：列出纯专线入门版 ¥24/150GB 与进阶版 ¥46/360GB 资费、三协议兼容、4–6 台设备支持、多地区节点与独立测速核验说明。",
      "profileKeywords": "闪跃官网,FlashLeap参数,闪跃价格表,闪跃IPLC节点,闪跃测速说明,低延迟专线机场"
    }
  },
  {
    "rank": 7,
    "id": "firefly",
    "name": "萤火虫（Firefly）",
    "slug": "firefly",
    "tagline": "月付 ¥16 起 160GB（年付折算约 ¥8/月起）· VLESS / Trojan",
    "description": "主打轻量低预算与现代协议（VLESS / Trojan）的优质线路机场，标准月付 ¥16 提供 160GB 流量，另提供年付折算约 ¥8/月起（60GB/月）的轻量特惠方案。",
    "officialUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "affiliateUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "startingPrice": 16,
    "startingBillingNote": "标准月付 ¥16/月（160GB）；特惠年付折算约 ¥8/月起（60GB/月）",
    "currency": "CNY",
    "lineType": "优质优化线路",
    "plans": [
      {
        "name": "标准月付版",
        "price": 16,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 160,
        "multiplier": 1,
        "monthlyEquivalentGB": 160,
        "monthlyEquivalentPrice": 16,
        "bandwidth": "600 Mbps（资料标注）",
        "deviceLimit": "5 台设备",
        "note": "¥16/月 160GB，每 GB ¥0.100，支持 VLESS / Trojan"
      },
      {
        "name": "特惠年付折算档",
        "price": 96,
        "currency": "CNY",
        "billingCycle": "annual",
        "billingLabel": "年付折算（参考约¥8/月）",
        "trafficGB": 720,
        "multiplier": 1,
        "monthlyEquivalentGB": 60,
        "monthlyEquivalentPrice": 8,
        "bandwidth": "300 Mbps（资料标注）",
        "deviceLimit": "3 台设备",
        "note": "参考资料仅标注折算约 ¥8/月（60GB/月），一次性年付总价以官网实时结算页为准"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "3–5 台设备同时在线",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box",
      "v2rayNG"
    ],
    "aiSupport": [
      "ChatGPT",
      "Claude（公开资料标注）"
    ],
    "streamingSupport": [
      "Netflix",
      "YouTube Premium（公开资料标注）"
    ],
    "advantages": [
      "标准月付 ¥16/160GB 单价清晰（¥0.100/GB），且支持 5 台设备同时在线",
      "全面采用 VLESS 与 Trojan 现代加密协议，伪装特征成熟",
      "提供轻量 60GB/月档位，契合轻度浏览与查资料需求"
    ],
    "disadvantages": [
      "轻量特惠档仅 60GB/月且限 3 台设备，不适合高码率 4K 重度追剧",
      "非纯 IPLC/IEPL 高端专线架构，极高峰波动需自行短期验证",
      "特惠年付精确一次性总额及实测速率：尚未核实"
    ],
    "suitableFor": [
      "预算 15 元左右的轻中度月付用户",
      "偏好 VLESS / Trojan 协议的新手与学生群体"
    ],
    "categories": [
      "budget",
      "beginner"
    ],
    "transparentMetrics": {
      "architectureClarity": 7,
      "pricingFlexibility": 8,
      "deviceFriendliness": 8,
      "regionCoverage": 7
    },
    "sources": [
      "提取自 jiediantuijian.shop 公开套餐与线路整理资料（2026-12-03 核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "年付一次性实付总价：尚未核实（按折算 ¥8/月 × 12 估算）",
      "本站独立晚高峰测速与丢包率：尚未核实"
    ],
    "tdk": {
      "reviewTitle": "萤火虫 Firefly 机场怎么样？2026 月付 ¥16/160GB 价格、VLESS 节点、流量与测速评测 | AI机场志",
      "reviewDescription": "萤火虫（Firefly）机场如何？客观评测萤火虫 2026 标准月付 ¥16/160GB 与年付折算约 ¥8/月（60GB/月）价格流量、VLESS/Trojan 现代协议、300–600Mbps 端口标注、3–5 台设备配额及节点测速核验说明。",
      "reviewKeywords": "萤火虫机场,Firefly机场,萤火虫怎么样,萤火虫机场如何,萤火虫套餐价格,萤火虫流量,萤火虫节点,萤火虫测速,Firefly评测,萤火虫官网",
      "profileTitle": "萤火虫（Firefly）机场资料档案：套餐价格、年付折算流量、VLESS 节点与测速说明 | AI机场志",
      "profileDescription": "萤火虫（Firefly）机场结构化资料档案：整理标准月付 ¥16/160GB、特惠年付折算档参数、VLESS/Trojan 协议、港台日新美英德节点、设备限制与晚高峰测速核验状态。",
      "profileKeywords": "萤火虫机场官网,Firefly参数,萤火虫价格表,萤火虫节点,萤火虫测速说明,VLESS机场"
    }
  },
  {
    "rank": 8,
    "id": "kuajie",
    "name": "跨界（Kuajie）",
    "slug": "kuajie",
    "tagline": "全专线架构 · 月付 ¥20 起 120GB · SS / Trojan 轻量低耗",
    "description": "采用全专线架构与 Shadowsocks / Trojan 轻量协议的机场服务，主打设备低功耗连接与稳定传输，提供 ¥20/月 120GB 基础版及 ¥42/月 320GB 旗舰版。",
    "officialUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    "affiliateUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    "startingPrice": 20,
    "startingBillingNote": "¥20/月起（120GB 全专线基础版）",
    "currency": "CNY",
    "lineType": "全专线架构",
    "plans": [
      {
        "name": "全专线基础版",
        "price": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 120,
        "multiplier": 1,
        "monthlyEquivalentGB": 120,
        "monthlyEquivalentPrice": 20,
        "bandwidth": "500 Mbps（资料标注）",
        "deviceLimit": "4 台设备",
        "note": "¥20/月起，120GB/月全专线架构"
      },
      {
        "name": "全专线旗舰版",
        "price": 42,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 320,
        "multiplier": 1,
        "monthlyEquivalentGB": 320,
        "monthlyEquivalentPrice": 42,
        "bandwidth": "1000 Mbps（资料标注）",
        "deviceLimit": "6 台设备",
        "note": "320GB/月全专线千兆档，每 GB 约 ¥0.131"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "4–6 台设备同时在线",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box",
      "Surge",
      "路由器软路由"
    ],
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Perplexity（公开资料标注）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K（公开资料标注）"
    ],
    "advantages": [
      "全专线架构起步 ¥20/月，门槛适中；旗舰档 ¥42/320GB 单价表现均衡",
      "Shadowsocks + Trojan 协议组合开销低，手机续航和软路由兼容性好",
      "覆盖常规热门东亚与欧美节点，适合多场景日常主力"
    ],
    "disadvantages": [
      "参考资料提示月付套餐偶有售罄需等待补货",
      "无按量不限时套餐，不适合极低频备用场景",
      "实际晚高峰速度与补货周期：尚未独立实测"
    ],
    "suitableFor": [
      "注重手机低功耗或软路由部署的专线用户",
      "月消耗 120–320GB 的办公、AI 与流媒体用户"
    ],
    "categories": [
      "stable",
      "premium",
      "ai",
      "streaming"
    ],
    "transparentMetrics": {
      "architectureClarity": 8,
      "pricingFlexibility": 7,
      "deviceFriendliness": 8,
      "regionCoverage": 8
    },
    "sources": [
      "提取自 jiediantuijian.shop 公开套餐与线路整理资料（2026-12-03 核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "当前月付库存状态与补货频率：尚未核实",
      "本站独立晚高峰测速结果：尚未核实"
    ],
    "tdk": {
      "reviewTitle": "跨界机场怎么样？2026 Kuajie 全专线 ¥20 起价格、120GB–320GB 流量、节点与测速评测 | AI机场志",
      "reviewDescription": "跨界（Kuajie）机场如何？深度拆解跨界 2026 全专线套餐价格（月付 ¥20/120GB、¥42/320GB）、Shadowsocks/Trojan 轻量低功耗协议、500–1000Mbps 端口标注、4–6 台设备限制及节点测速核验说明。",
      "reviewKeywords": "跨界机场,跨界云,Kuajie机场,跨界机场怎么样,跨界机场如何,跨界套餐价格,跨界流量,跨界节点,跨界测速,跨界评测,跨界官网",
      "profileTitle": "跨界（Kuajie）机场资料档案：全专线套餐价格、SS/Trojan 节点与测速核验说明 | AI机场志",
      "profileDescription": "跨界（Kuajie）机场完整参数档案：包含全专线基础版 ¥20/120GB 与旗舰版 ¥42/320GB 资费、软路由与客户端兼容清单、地区节点覆盖、端口标注与独立测速核验状态。",
      "profileKeywords": "跨界机场官网,跨界Kuajie参数,跨界价格表,跨界专线节点,跨界测速说明,全专线机场"
    }
  },
  {
    "rank": 9,
    "id": "yinxingren",
    "name": "隐形人（Invisible）",
    "slug": "yinxingren",
    "tagline": "IEPL 纯专线 · 月付 ¥24 起 144GB · 支持 5–8 台设备",
    "description": "主打 IEPL 纯专线架构与多协议抗干扰能力的中高端机场，支持 Shadowsocks、Trojan 与 Hysteria 2，提供 5–8 台较宽裕的同时在线设备配额，面向看重稳定性与多端办公的用户。",
    "officialUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "affiliateUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "startingPrice": 24,
    "startingBillingNote": "¥24/月起（144GB IEPL 纯专线入门版）",
    "currency": "CNY",
    "lineType": "IEPL 纯专线",
    "plans": [
      {
        "name": "纯专线入门版",
        "price": 24,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 144,
        "multiplier": 1,
        "monthlyEquivalentGB": 144,
        "monthlyEquivalentPrice": 24,
        "bandwidth": "500 Mbps（资料标注）",
        "deviceLimit": "5 台设备",
        "note": "¥24/月起，144GB/月 IEPL 纯专线"
      },
      {
        "name": "纯专线主力版",
        "price": 48,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 350,
        "multiplier": 1,
        "monthlyEquivalentGB": 350,
        "monthlyEquivalentPrice": 48,
        "bandwidth": "1000 Mbps（资料标注）",
        "deviceLimit": "8 台设备",
        "note": "350GB/月大带宽主力档，支持 8 台设备"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "Hysteria 2"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "韩国",
      "德国"
    ],
    "deviceLimit": "5–8 台设备同时在线",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box",
      "Clash Meta for Android",
      "Surge"
    ],
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Midjourney",
      "Gemini",
      "Copilot（公开资料标注）"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube Premium",
      "HBO Max（公开资料标注）"
    ],
    "advantages": [
      "IEPL 纯专线定位，同时涵盖 Shadowsocks、Trojan 与抗弱网的 Hysteria 2 协议",
      "支持 5–8 台设备同时在线，在同价位专线品牌中设备配额较宽裕",
      "地区覆盖较全，包含港、台、日、新、美、英、韩、德等常见办公与 AI 区域"
    ],
    "disadvantages": [
      "起步月付 ¥24 高于普通入门低价机场，不提供免费长期试用",
      "公开资料仅列示月付档位，未列示按量不限时流量包",
      "晚高峰实际延迟与带宽速率：尚未独立实测"
    ],
    "suitableFor": [
      "看重连续稳定性的远程办公与开发用户",
      "高频使用 ChatGPT / Claude / Copilot 的 AI 用户",
      "拥有 5–8 台设备的多端用户"
    ],
    "categories": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "transparentMetrics": {
      "architectureClarity": 9,
      "pricingFlexibility": 7,
      "deviceFriendliness": 9,
      "regionCoverage": 9
    },
    "sources": [
      "提取自 jiediantuijian.shop 公开套餐与线路整理资料（2026-12-03 核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本站独立晚高峰测速与丢包率：尚未核实",
      "各节点具体流量倍率明细：尚未核实",
      "季付或年付折扣请以官网最新页面为准"
    ],
    "tdk": {
      "reviewTitle": "隐形人机场怎么样？2026 Invisible IEPL 纯专线 ¥24 起价格、流量、Hysteria 2 节点与测速评测 | AI机场志",
      "reviewDescription": "隐形人（Invisible）机场如何？全面评测隐形人 2026 IEPL 纯专线套餐价格（月付 ¥24/144GB、¥48/350GB）、SS/Trojan/Hysteria 2 三协议、5–8 台多设备配额、500–1000Mbps 端口标注与测速核验情况。",
      "reviewKeywords": "隐形人机场,Invisible机场,隐形人怎么样,隐形人机场如何,隐形人套餐价格,隐形人流量,隐形人节点,隐形人测速,隐形人评测,隐形人官网",
      "profileTitle": "隐形人（Invisible）机场资料档案：IEPL 套餐价格、5–8 台设备、节点与测速说明 | AI机场志",
      "profileDescription": "隐形人（Invisible）机场参数档案：汇集纯专线入门版 ¥24/144GB、主力版 ¥48/350GB 资费、Hysteria 2/Trojan/SS 协议、港台日新美英韩德节点与晚高峰测速核验说明。",
      "profileKeywords": "隐形人机场官网,Invisible参数,隐形人价格表,隐形人IEPL节点,隐形人测速说明,Hysteria2专线机场"
    }
  },
  {
    "rank": 10,
    "id": "feiv",
    "name": "飞V（FlyV）",
    "slug": "feiv",
    "tagline": "月付 ¥4.9 起极低门槛 · 提供 ¥29/200GB 不限时流量包",
    "description": "面向超低预算与应急备用场景的轻量化机场，是本库 14 个品牌中唯一明确提供不限时流量包（¥29 / 200GB 永久不清零）的服务，同时提供 ¥4.9/月 100GB 极低门槛月付档。",
    "officialUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "affiliateUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "startingPrice": 4.9,
    "startingBillingNote": "¥4.9/月起（100GB 月付）；另提供 ¥29/200GB 不限时流量包",
    "currency": "CNY",
    "lineType": "优化线路",
    "plans": [
      {
        "name": "轻量入门版",
        "price": 4.9,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 100,
        "multiplier": 1,
        "monthlyEquivalentGB": 100,
        "monthlyEquivalentPrice": 4.9,
        "bandwidth": "300 Mbps（资料标注）",
        "deviceLimit": "3 台设备",
        "note": "¥4.9/月起，超低入门试错门槛"
      },
      {
        "name": "不限时海量版",
        "price": 29,
        "currency": "CNY",
        "billingCycle": "pay-as-you-go",
        "billingLabel": "不限时按量",
        "trafficGB": 200,
        "multiplier": 1,
        "monthlyEquivalentGB": null,
        "monthlyEquivalentPrice": null,
        "bandwidth": "500 Mbps（资料标注）",
        "deviceLimit": "5 台设备",
        "note": "200GB 永久不清零，不纳入月付直接比价，适合低频与应急备用"
      }
    ],
    "protocols": [
      "Trojan",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "3–5 台设备同时在线",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box",
      "v2rayNG"
    ],
    "aiSupport": [
      "ChatGPT",
      "Claude（公开资料标注）"
    ],
    "streamingSupport": [
      "YouTube HD",
      "Bilibili 港澳台",
      "Netflix / Disney+（公开资料标注，实际稳定性以官方为准）"
    ],
    "advantages": [
      "¥4.9/月 100GB 起步门槛全库最低，极低成本即可完成入门体验",
      "提供罕见的 ¥29/200GB 不限时永久流量包，非常适合作为主力专线之外的第二应急备份",
      "支持 Trojan 与 V2Ray 主流协议，配置简单"
    ],
    "disadvantages": [
      "参考资料提示晚高峰带宽有一定限制，节点数量相比纯专线品牌偏精简",
      "超低价定位不宜作为高强度商业办公唯一依赖，建议搭配专线主力使用",
      "实际晚高峰速度与高倍率节点明细：尚未独立实测"
    ],
    "suitableFor": [
      "预算极度有限的轻度查资料用户",
      "需要低成本不限时备用订阅的双订阅策略用户",
      "首次体验机场不想多花钱的新手"
    ],
    "categories": [
      "budget",
      "beginner"
    ],
    "transparentMetrics": {
      "architectureClarity": 7,
      "pricingFlexibility": 10,
      "deviceFriendliness": 8,
      "regionCoverage": 7
    },
    "sources": [
      "提取自 jiediantuijian.shop 公开套餐与线路整理资料（2026-12-03 核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "晚高峰实际带宽限制与丢包表现：尚未核实",
      "不限时流量包节点倍率细则：尚未核实"
    ],
    "tdk": {
      "reviewTitle": "飞V机场怎么样？2026 FlyV ¥4.9 月付与 ¥29/200GB 不限时流量、节点与测速核验评测 | AI机场志",
      "reviewDescription": "飞V（FlyV）机场如何？深度评测飞V 2026 轻量月付 ¥4.9/100GB 与不限时永久流量包 ¥29/200GB 套餐价格、Trojan/V2Ray 协议、300–500Mbps 端口标注、3–5 台设备配额及应急备用测速核验说明。",
      "reviewKeywords": "飞V机场,FlyV机场,飞V怎么样,飞V机场如何,飞V套餐价格,飞V不限时流量,飞V节点,飞V测速,飞V评测,飞V官网",
      "profileTitle": "飞V（FlyV）机场资料档案：低价月付与不限时流量包价格、节点协议与测速说明 | AI机场志",
      "profileDescription": "飞V（FlyV）机场结构化参数档案：详列 ¥4.9/月 100GB 入门档与 ¥29/200GB 不限时海量包资费、优化线路地区覆盖、客户端兼容列表及晚高峰测速核验说明。",
      "profileKeywords": "飞V机场官网,FlyV参数,飞V价格表,不限时流量包机场,飞V节点,飞V测速说明"
    }
  },
  {
    "rank": 11,
    "id": "laddercloud",
    "name": "梯子云（LadderCloud）",
    "slug": "laddercloud",
    "tagline": "优化中转/专线 · 月付 ¥25 起 125GB · 最高 350–500GB 弹性档",
    "description": "采用优化中转与专线结合架构的综合机场，支持 Shadowsocks、Trojan 与 V2Ray 三大通用协议，基础档 ¥25/月 125GB，海量专线版 ¥48/月提供 350GB（公开备注提及弹性可达 500GB）。",
    "officialUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "affiliateUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "startingPrice": 25,
    "startingBillingNote": "¥25/月起（125GB 中转基础版）",
    "currency": "CNY",
    "lineType": "优化中转 / 专线混合",
    "plans": [
      {
        "name": "中转基础版",
        "price": 25,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 125,
        "multiplier": 1,
        "monthlyEquivalentGB": 125,
        "monthlyEquivalentPrice": 25,
        "bandwidth": "500 Mbps（资料标注）",
        "deviceLimit": "4 台设备",
        "note": "¥25/月起，125GB 高速中转"
      },
      {
        "name": "海量专线版",
        "price": 48,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 350,
        "multiplier": 1,
        "monthlyEquivalentGB": 350,
        "monthlyEquivalentPrice": 48,
        "bandwidth": "1000 Mbps（资料标注）",
        "deviceLimit": "6 台设备",
        "note": "表格标称 350GB/月（参考备注提及最高弹性档可达 500GB，单价按稳妥 350GB 核算）"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "4–6 台设备同时在线",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box",
      "v2rayNG",
      "Loon"
    ],
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini（公开资料标注）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube Premium（公开资料标注）"
    ],
    "advantages": [
      "SS / Trojan / V2Ray 三协议齐全，全平台客户端兼容度高",
      "进阶海量专线版提供 350GB（弹性可达 500GB）大流量与 6 台设备支持",
      "地区覆盖东亚及欧美主流节点，满足日常 AI 与多区内容需求"
    ],
    "disadvantages": [
      "基础档 ¥25/125GB（¥0.200/GB）起步单价略高于同档纯月付竞争者",
      "350GB 与 500GB 弹性方案的触发条件未在公开表格详细披露",
      "实际晚高峰速度与节点倍率：尚未独立实测"
    ],
    "suitableFor": [
      "偏好三协议全兼容的中大流量用户",
      "需要 350GB+ 月流量看流媒体与办公的用户"
    ],
    "categories": [
      "stable",
      "ai",
      "streaming"
    ],
    "transparentMetrics": {
      "architectureClarity": 8,
      "pricingFlexibility": 7,
      "deviceFriendliness": 8,
      "regionCoverage": 8
    },
    "sources": [
      "提取自 jiediantuijian.shop 公开套餐与线路整理资料（2026-12-03 核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "500GB 弹性流量具体档位与条件：尚未核实",
      "本站独立晚高峰测速数据：尚未核实"
    ],
    "tdk": {
      "reviewTitle": "梯子云 LadderCloud 机场怎么样？2026 ¥25 起套餐价格、125GB–500GB 流量、节点与测速评测 | AI机场志",
      "reviewDescription": "梯子云（LadderCloud）机场如何？客观解析梯子云 2026 中转基础版 ¥25/125GB 与海量专线版 ¥48/350GB（弹性可达 500GB）价格流量、SS/Trojan/V2Ray 三协议、500–1000Mbps 端口标注及测速核验状态。",
      "reviewKeywords": "梯子云,梯子云机场,LadderCloud,梯子云怎么样,梯子云如何,梯子云套餐价格,梯子云流量,梯子云节点,梯子云测速,梯子云评测,梯子云官网",
      "profileTitle": "梯子云（LadderCloud）机场资料档案：套餐价格、三协议节点、弹性流量与测速说明 | AI机场志",
      "profileDescription": "梯子云（LadderCloud）机场完整资料档案：汇总基础版 ¥25/125GB、海量专线版 ¥48/350GB 资费与每 GB 单价、三协议支持、4–6 台设备限制、多国节点及独立测速核验说明。",
      "profileKeywords": "梯子云官网,LadderCloud参数,梯子云价格表,梯子云节点,梯子云测速说明,大流量专线机场"
    }
  },
  {
    "rank": 12,
    "id": "wavenet",
    "name": "浪网（WaveNet）",
    "slug": "wavenet",
    "tagline": "自研客户端优化线路 · 月付 ¥30 起 150GB · 支持 5–8 台设备",
    "description": "主打自研客户端体验与 VLESS / Trojan 先进协议栈的进阶机场，提供 ¥30/月 150GB 与 ¥58/月 360GB 两个主力月付档位，支持 5–8 台设备同时在线。",
    "officialUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "affiliateUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "startingPrice": 30,
    "startingBillingNote": "¥30/月起（150GB 自研优化版）",
    "currency": "CNY",
    "lineType": "自研客户端优化线路",
    "plans": [
      {
        "name": "自研优化版",
        "price": 30,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 150,
        "multiplier": 1,
        "monthlyEquivalentGB": 150,
        "monthlyEquivalentPrice": 30,
        "bandwidth": "600 Mbps（资料标注）",
        "deviceLimit": "5 台设备",
        "note": "¥30/月起，150GB/月自研客户端优化线路"
      },
      {
        "name": "自研旗舰版",
        "price": 58,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 360,
        "multiplier": 1,
        "monthlyEquivalentGB": 360,
        "monthlyEquivalentPrice": 58,
        "bandwidth": "1000 Mbps（资料标注）",
        "deviceLimit": "8 台设备",
        "note": "360GB/月高流量方案，支持 8 台设备"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "5–8 台设备同时在线",
    "clientSupport": [
      "官方自研客户端",
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box"
    ],
    "aiSupport": [
      "ChatGPT Plus",
      "Claude",
      "Perplexity（公开资料标注）"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K（公开资料标注）"
    ],
    "advantages": [
      "支持 5–8 台设备在线，且提供自研客户端配合 VLESS / Trojan 现代协议",
      "覆盖香港、台湾、日本、新加坡、美国、英国、德国等主流商务与 AI 节点",
      "进阶旗舰档标称 1000 Mbps 端口与 360GB 流量，面向高频稳定需求"
    ],
    "disadvantages": [
      "月付 ¥30 起步门槛相对偏高，入门档每 GB 成本约 ¥0.200",
      "不提供低价入门尝鲜或按量不限时流量包",
      "自研客户端实测稳定性与晚高峰带宽：尚未独立实测"
    ],
    "suitableFor": [
      "预算 30–60 元/月、偏爱开箱自研客户端与稳定性的进阶用户",
      "多设备同时在线的远程办公与 AI 重度用户"
    ],
    "categories": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "transparentMetrics": {
      "architectureClarity": 8,
      "pricingFlexibility": 6,
      "deviceFriendliness": 9,
      "regionCoverage": 8
    },
    "sources": [
      "提取自 jiediantuijian.shop 公开套餐与线路整理资料（2026-12-03 核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "自研客户端更新频率及具体支持系统明细：尚未核实",
      "本站独立晚高峰测速结果：尚未核实"
    ],
    "tdk": {
      "reviewTitle": "浪网 WaveNet 机场怎么样？2026 自研客户端 ¥30 起价格、150GB–360GB 流量、节点与测速评测 | AI机场志",
      "reviewDescription": "浪网（WaveNet）机场如何？全面评测浪网 2026 自研优化版 ¥30/150GB 与旗舰版 ¥58/360GB 套餐价格、自研客户端与 VLESS/Trojan 协议、5–8 台多设备配额、600–1000Mbps 端口标注及节点测速核验说明。",
      "reviewKeywords": "浪网机场,WaveNet机场,浪网怎么样,浪网机场如何,浪网套餐价格,浪网流量,浪网节点,浪网测速,WaveNet评测,浪网官网",
      "profileTitle": "浪网（WaveNet）机场资料档案：自研线路套餐价格、5–8 台设备、VLESS 节点与测速说明 | AI机场志",
      "profileDescription": "浪网（WaveNet）机场参数档案：列出自研优化版 ¥30/150GB、旗舰版 ¥58/360GB 价格流量、VLESS/Trojan 协议、港台日新美英德节点覆盖、设备上限与独立测速核验说明。",
      "profileKeywords": "浪网官网,WaveNet参数,浪网价格表,浪网自研客户端,浪网节点,浪网测速说明"
    }
  },
  {
    "rank": 13,
    "id": "lingdong",
    "name": "灵动云（Lingdong）",
    "slug": "lingdong",
    "tagline": "优化节点 · 月付 ¥20 起 100GB · Trojan / Shadowsocks",
    "description": "主打均衡配置与 Trojan 安全防封协议的稳定型中档机场，基础版 ¥20/月 100GB，畅享月付版 ¥36/月 260GB，支持 4–6 台设备与主流地区覆盖。",
    "officialUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "affiliateUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "startingPrice": 20,
    "startingBillingNote": "¥20/月起（100GB 均衡基础版）",
    "currency": "CNY",
    "lineType": "优化节点线路",
    "plans": [
      {
        "name": "均衡基础版",
        "price": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 100,
        "multiplier": 1,
        "monthlyEquivalentGB": 100,
        "monthlyEquivalentPrice": 20,
        "bandwidth": "400 Mbps（资料标注）",
        "deviceLimit": "4 台设备",
        "note": "¥20/月起，100GB/月均衡配置"
      },
      {
        "name": "畅享月付版",
        "price": 36,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 260,
        "multiplier": 1,
        "monthlyEquivalentGB": 260,
        "monthlyEquivalentPrice": 36,
        "bandwidth": "800 Mbps（资料标注）",
        "deviceLimit": "6 台设备",
        "note": "260GB/月，Trojan 安全协议稳定防封"
      }
    ],
    "protocols": [
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "4–6 台设备同时在线",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box",
      "Surge"
    ],
    "aiSupport": [
      "ChatGPT",
      "Claude（公开资料标注）"
    ],
    "streamingSupport": [
      "Netflix",
      "YouTube 4K",
      "Disney+（公开资料标注）"
    ],
    "advantages": [
      "Trojan + Shadowsocks 组合成熟稳定，客户端适配无障碍",
      "畅享月付版 ¥36/260GB 较基础档单价下降明显（约 ¥0.138/GB）",
      "定价档位清晰，覆盖 4–6 台常规多端设备"
    ],
    "disadvantages": [
      "参考资料提示促销折扣活动相对较少，基础档 ¥20/100GB 单价偏常规",
      "未标注纯 IPLC/IEPL 内网专线标识，亦无按量不限时包",
      "晚高峰实测速度与节点倍率：尚未独立实测"
    ],
    "suitableFor": [
      "偏好 Trojan 协议与简洁档位的日常中度用户",
      "预算 20–36 元/月的个人办公与追剧用户"
    ],
    "categories": [
      "beginner",
      "streaming"
    ],
    "transparentMetrics": {
      "architectureClarity": 7,
      "pricingFlexibility": 7,
      "deviceFriendliness": 8,
      "regionCoverage": 7
    },
    "sources": [
      "提取自 jiediantuijian.shop 公开套餐与线路整理资料（2026-12-03 核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本站独立晚高峰测速与丢包率：尚未核实",
      "各节点具体倍率与季年付方案：尚未核实"
    ],
    "tdk": {
      "reviewTitle": "灵动云机场怎么样？2026 Lingdong ¥20 起套餐价格、100GB–260GB 流量、节点与测速评测 | AI机场志",
      "reviewDescription": "灵动云（Lingdong）机场如何？深度分析灵动云 2026 均衡基础版 ¥20/100GB 与畅享月付版 ¥36/260GB 套餐价格、Trojan/Shadowsocks 协议、400–800Mbps 端口标注、4–6 台设备限制及节点测速核验状态。",
      "reviewKeywords": "灵动云,灵动云机场,Lingdong机场,灵动云怎么样,灵动云如何,灵动云套餐价格,灵动云流量,灵动云节点,灵动云测速,灵动云评测,灵动云官网",
      "profileTitle": "灵动云（Lingdong）机场资料档案：Trojan/SS 套餐价格、流量配额与节点测速说明 | AI机场志",
      "profileDescription": "灵动云（Lingdong）机场完整参数档案：整理均衡基础版 ¥20/100GB、畅享月付版 ¥36/260GB 资费与每 GB 单价、Trojan 防封协议、多地区节点与晚高峰测速核验说明。",
      "profileKeywords": "灵动云官网,灵动云参数,灵动云价格表,灵动云节点,灵动云测速说明,Trojan机场推荐"
    }
  },
  {
    "rank": 14,
    "id": "quanqiuyun",
    "name": "全球云（GlobalCloud）",
    "slug": "quanqiuyun",
    "tagline": "经典中转优化 · 月付 ¥20 起 120GB · VLESS / Trojan 双协议",
    "description": "采用经典中转优化线路与 VLESS / Trojan 双协议的均衡型机场，提供 ¥20/月 120GB 经典版与 ¥38/月 300GB 海量版，支持 4–6 台设备同时在线。",
    "officialUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "affiliateUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "startingPrice": 20,
    "startingBillingNote": "¥20/月起（120GB 中转经典版）",
    "currency": "CNY",
    "lineType": "中转优化线路",
    "plans": [
      {
        "name": "中转经典版",
        "price": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 120,
        "multiplier": 1,
        "monthlyEquivalentGB": 120,
        "monthlyEquivalentPrice": 20,
        "bandwidth": "500 Mbps（资料标注）",
        "deviceLimit": "4 台设备",
        "note": "¥20/月起，120GB/月经典中转优化"
      },
      {
        "name": "中转海量版",
        "price": 38,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 300,
        "multiplier": 1,
        "monthlyEquivalentGB": 300,
        "monthlyEquivalentPrice": 38,
        "bandwidth": "800 Mbps（资料标注）",
        "deviceLimit": "6 台设备",
        "note": "300GB/月，VLESS / Trojan 双协议"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "4–6 台设备同时在线",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box",
      "v2rayNG"
    ],
    "aiSupport": [
      "ChatGPT",
      "Claude（公开资料标注）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K（公开资料标注）"
    ],
    "advantages": [
      "中转海量版 ¥38/300GB 单价约 ¥0.127/GB，兼顾大流量与合理月费",
      "采用 VLESS / Trojan 双现代协议，适配主流新内核客户端",
      "支持 4–6 台设备及主流东亚/欧美节点"
    ],
    "disadvantages": [
      "参考资料提示相比全内网 IPLC/IEPL 专线，中转路由延迟通常高约 20ms 左右",
      "未列示按量不限时流量包",
      "晚高峰实测速率与实时优惠码状态：尚未独立实测"
    ],
    "suitableFor": [
      "看重 VLESS/Trojan 现代协议与 300GB 大流量的中度用户",
      "对极限游戏低延迟无严苛要求的办公与流媒体用户"
    ],
    "categories": [
      "beginner",
      "ai",
      "streaming"
    ],
    "transparentMetrics": {
      "architectureClarity": 8,
      "pricingFlexibility": 8,
      "deviceFriendliness": 8,
      "regionCoverage": 8
    },
    "sources": [
      "提取自 jiediantuijian.shop 公开套餐与线路整理资料（2026-12-03 核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "本站独立晚高峰测速与延迟测试：尚未核实",
      "单节点倍率与最新优惠活动：尚未核实"
    ],
    "tdk": {
      "reviewTitle": "全球云机场怎么样？2026 GlobalCloud 中转 ¥20 起价格、120GB–300GB 流量、节点与测速评测 | AI机场志",
      "reviewDescription": "全球云（GlobalCloud）机场如何？客观评测全球云 2026 经典中转版 ¥20/120GB 与海量版 ¥38/300GB 套餐价格、VLESS/Trojan 双协议、500–800Mbps 端口标注、4–6 台设备限制、延迟差异与测速核验状态。",
      "reviewKeywords": "全球云,全球云机场,GlobalCloud机场,全球云怎么样,全球云如何,全球云套餐价格,全球云流量,全球云节点,全球云测速,全球云评测,全球云官网",
      "profileTitle": "全球云（GlobalCloud）机场资料档案：经典中转套餐价格、VLESS/Trojan 节点与测速说明 | AI机场志",
      "profileDescription": "全球云（GlobalCloud）机场参数档案：汇集经典版 ¥20/120GB 与海量版 ¥38/300GB 套餐价格流量、VLESS/Trojan 协议支持、港台日新美英德节点覆盖与独立测速核验说明。",
      "profileKeywords": "全球云官网,GlobalCloud参数,全球云价格表,全球云节点,全球云测速说明,中转优化机场"
    }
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
