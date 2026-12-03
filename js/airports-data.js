/* 由统一机场数据库同步生成，供横向对比工具与站内搜索使用 */
window.AIRPORTS_DATA = [
  {
    "id": "flyingbird",
    "name": "飞鸟机场（FlyingBird）",
    "slug": "flyingbird",
    "tagline": "全 IPLC 专线 · 月付 ¥15 起 · 不限在线设备数",
    "description": "运营多年的专线机场服务商，主打全节点 IPLC 内网专线与 Shadowsocks 协议，入门月付门槛相对亲民，且公开说明不限制同时在线客户端数量，并提供多平台定制客户端。",
    "officialUrl": "",
    "officialUrlNote": "官网域名随网络环境不定期轮换，建议通过官方公开导航页或 Telegram 频道核实最新入口。",
    "startingPrice": 15,
    "startingBillingNote": "约 ¥15/月（青铜月付档）",
    "currency": "CNY",
    "lineType": "IPLC 内网专线",
    "plans": [
      {
        "name": "青铜套餐（月付）",
        "price": 15,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 100,
        "multiplier": 1,
        "monthlyEquivalentGB": 100,
        "monthlyEquivalentPrice": 15,
        "note": "公开参考价，部分时期存在季付/半年付折扣，以官网实时页面为准"
      },
      {
        "name": "白银套餐（月付）",
        "price": 30,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 200,
        "multiplier": 1,
        "monthlyEquivalentGB": 200,
        "monthlyEquivalentPrice": 30,
        "note": "面向常规主力办公与视频用户"
      },
      {
        "name": "黄金套餐（月付）",
        "price": 75,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 500,
        "multiplier": 1,
        "monthlyEquivalentGB": 500,
        "monthlyEquivalentPrice": 75,
        "note": "大流量档位，具体活动价以官方后台为准"
      }
    ],
    "protocols": [
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "欧洲部分地区"
    ],
    "deviceLimit": "官方公开资料标注不限制同时在线设备数（禁止公开分享账号）",
    "clientSupport": [
      "官方定制客户端（Windows/macOS/Android）",
      "Clash Verge Rev",
      "Shadowrocket",
      "sing-box"
    ],
    "aiSupport": [
      "官方标注支持 ChatGPT 等主流 AI 服务（具体节点可用性随风控波动）"
    ],
    "streamingSupport": [
      "官方标注支持 Netflix、Disney+ 等主流流媒体（具体片库因节点而异）"
    ],
    "advantages": [
      "提供 ¥15/月 100GB 的低门槛月付专线方案，试错成本较低",
      "不限制同时在线设备数量，适合手机、电脑、平板多端同用",
      "采用通用 Shadowsocks 协议，主流第三方客户端与官方客户端兼容性高",
      "按月付费灵活，不必被迫一次支付高额年费"
    ],
    "disadvantages": [
      "实时晚高峰峰值速率与丢包率本站尚未独立实测",
      "主要提供常规热门地区节点，超冷门国家原生 IP 数量不如主打冷门地区的品牌",
      "官网访问域可能因环境变化调整，需通过可信渠道确认"
    ],
    "suitableFor": [
      "预算 15–30 元/月的性价比用户",
      "多设备同时在线的家庭或个人用户",
      "首次接触机场的新手"
    ],
    "categories": [
      "budget",
      "beginner",
      "stable",
      "streaming"
    ],
    "transparentMetrics": {
      "architectureClarity": 8,
      "pricingFlexibility": 9,
      "deviceFriendliness": 9,
      "regionCoverage": 7
    },
    "sources": [
      "飞鸟机场公开套餐介绍与社区整理资料（2026 年核对）",
      "公开客户端支持文档汇总"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "晚高峰实际测速数据：尚未核实",
      "当前所有单节点的精确倍率明细：尚未核实（计算表按标准 1x 基准估算）",
      "特定冷门流媒体地区解锁稳定性：尚未核实"
    ]
  },
  {
    "id": "mojie",
    "name": "魔戒机场（Mojie）",
    "slug": "mojie",
    "tagline": "纯按量不限时流量包 · 低频与备用首选 · 多协议支持",
    "description": "以纯流量按量计费、不限制使用时长为核心特色的机场服务，支持 VMess、Trojan 与 Hysteria 2 等协议，适合低频使用、临时查资料或作为主力专线之外的应急备用节点。",
    "officialUrl": "https://mojie.uk",
    "officialUrlNote": "公开常见域名包括 mojie.uk 等镜像，访问前请核对 HTTPS 证书与官方公告。",
    "startingPrice": 19.9,
    "startingBillingNote": "约 ¥19.9 / 130GB（不限时按量包，用完为止）",
    "currency": "CNY",
    "lineType": "中转与多协议优化混合线路（不同节点规格有差异）",
    "plans": [
      {
        "name": "不限时流量包（基础档）",
        "price": 19.9,
        "currency": "CNY",
        "billingCycle": "pay-as-you-go",
        "billingLabel": "不限时按量",
        "trafficGB": 130,
        "multiplier": 1,
        "monthlyEquivalentGB": null,
        "monthlyEquivalentPrice": null,
        "note": "一次性购买不限到期时间，实际流量受节点倍率影响；不纳入月付直接比价"
      }
    ],
    "protocols": [
      "VMess",
      "Trojan",
      "Hysteria 2"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "欧洲常见地区"
    ],
    "deviceLimit": "尚未核实（部分公开资料标注宽松或不限设备数，请以后台条款为准）",
    "clientSupport": [
      "Clash Verge Rev",
      "sing-box",
      "Shadowrocket",
      "v2rayNG",
      "Mihomo 内核客户端"
    ],
    "aiSupport": [
      "部分节点支持常见 AI 服务，风控与可用性随出口 IP 变化（尚未独立实测）"
    ],
    "streamingSupport": [
      "部分节点支持常见流媒体解锁，稳定性不如高端独享专线（尚未独立实测）"
    ],
    "advantages": [
      "不限时按量计费，流量用完为止，低频用户不会因月度清零浪费预算",
      "单 GB 折算标称成本低，非常适合作为主力机场之外的第二备用订阅",
      "协议涵盖 VMess、Trojan 与抗弱网的 Hysteria 2，适配现代 Mihomo / sing-box 客户端"
    ],
    "disadvantages": [
      "中转与低价定位在晚高峰或敏感时期的稳定性预期通常弱于高端 IPLC/IEPL 专线",
      "按量包若长期不用，仍存在服务商运营周期与域名变更风险，不宜一次囤积过大流量",
      "精准节点在线率、倍率列表与设备上限：尚未核实"
    ],
    "suitableFor": [
      "每月流量消耗低于 20GB 的轻度用户",
      "需要低成本备用机场的双订阅策略用户",
      "偶尔查阅资料或临时出差用户"
    ],
    "categories": [
      "budget",
      "beginner"
    ],
    "transparentMetrics": {
      "architectureClarity": 7,
      "pricingFlexibility": 9,
      "deviceFriendliness": 7,
      "regionCoverage": 7
    },
    "sources": [
      "魔戒机场公开按量套餐说明与第三方整理资料（2026 年核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "实时晚高峰速率与丢包率：尚未核实",
      "精确同时在线设备数上限：尚未核实",
      "高倍率节点占比及具体扣费细则：尚未核实"
    ]
  },
  {
    "id": "tagvpn",
    "name": "TAG VPN（TAG 机场）",
    "slug": "tagvpn",
    "tagline": "多国冷门原生 IP 节点 · IEPL/AIA 专线 · 季付起步",
    "description": "老牌高品质专线机场之一，核心辨识度在于覆盖大量冷门国家/地区节点与原生或家宽属性出口，适合跨境电商、流媒体多区解锁以及对特定国家 IP 有明确需求的用户。",
    "officialUrl": "https://tagvpn.net",
    "officialUrlNote": "常见主域名为 tagvpn.net，如遇阻断需关注官方公告与可用镜像。",
    "startingPrice": 165,
    "startingBillingNote": "约 ¥160–¥185/季起（参考按季折合约 ¥55/月，具体以官网档位为准）",
    "currency": "CNY",
    "lineType": "IEPL / AIA 专线架构",
    "plans": [
      {
        "name": "基础季度套餐（参考）",
        "price": 165,
        "currency": "CNY",
        "billingCycle": "quarterly",
        "billingLabel": "季付（3个月）",
        "trafficGB": 750,
        "multiplier": 1,
        "monthlyEquivalentGB": 250,
        "monthlyEquivalentPrice": 55,
        "note": "参考公开季付起步区间（¥160–¥185/季，约 250GB/月），实际价格随官方调整"
      }
    ],
    "protocols": [
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国",
      "荷兰",
      "土耳其",
      "阿根廷",
      "巴西",
      "印度等数十个国家/地区"
    ],
    "deviceLimit": "尚未核实（请购买前在官方套餐页确认具体设备或 IP 限制）",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Surge",
      "Loon",
      "sing-box"
    ],
    "aiSupport": [
      "多国出口覆盖广泛，便于切换至 OpenAI / Anthropic / Google 支持区域"
    ],
    "streamingSupport": [
      "地区覆盖极广，在流媒体跨区与冷门地区内容访问上具备显著结构优势"
    ],
    "advantages": [
      "节点覆盖国家与地区数量显著多于普通机场，包含较多冷门地区与原生/家宽类型节点",
      "IEPL/AIA 专线定位，且运营历史相对较长",
      "Shadowsocks 协议通用性强，适配主流规则代理软件"
    ],
    "disadvantages": [
      "常以季付、半年付或年付为主，缺乏超低价月付尝鲜门槛",
      "具体套餐的精确设备数限制与各冷门节点倍率：尚未核实",
      "若仅需要港日新美常规节点，为大量冷门地区溢价可能并不划算"
    ],
    "suitableFor": [
      "需要冷门国家或特定地区 IP 的跨境与外贸用户",
      "多区流媒体爱好者",
      "需要多区域切换 AI 服务的进阶用户"
    ],
    "categories": [
      "premium",
      "streaming",
      "ai",
      "stable"
    ],
    "transparentMetrics": {
      "architectureClarity": 8,
      "pricingFlexibility": 6,
      "deviceFriendliness": 7,
      "regionCoverage": 10
    },
    "sources": [
      "TAG VPN 公开介绍与 2026 年多方行业整理资料"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "最新季付/年付精确标价（受汇率或活动浮动）：尚未核实",
      "设备连接数与冷门节点具体倍率表：尚未核实",
      "独立晚高峰测速结果：尚未核实"
    ]
  },
  {
    "id": "wgetcloud",
    "name": "WgetCloud（原 GaCloud）",
    "slug": "wgetcloud",
    "tagline": "多线 BGP + 专线架构 · 纯 Trojan 协议 · 面向办公与 AI",
    "description": "定位中高端的稳定专线机场（前身为 GaCloud），采用多线 BGP 入口配合 IPLC/IEPL 内网专线，并精简统一至 Trojan 传输协议，主打面向开发、外贸与远程办公人群的稳定体验。",
    "officialUrl": "https://wgetcloud.ltd",
    "officialUrlNote": "常用公开入口为 wgetcloud.ltd，如域名更新请通过其官方渠道确认。",
    "startingPrice": 79,
    "startingBillingNote": "基础专线约 ¥79/月（160GB），另提供季付/年付档位",
    "currency": "CNY",
    "lineType": "多线 BGP 入口 + IPLC/IEPL 内网专线",
    "plans": [
      {
        "name": "基础专线（月付）",
        "price": 79,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 160,
        "multiplier": 1,
        "monthlyEquivalentGB": 160,
        "monthlyEquivalentPrice": 79,
        "note": "公开参考价，新用户部分时期有首单折扣"
      },
      {
        "name": "基础专线（年付）",
        "price": 758,
        "currency": "CNY",
        "billingCycle": "annual",
        "billingLabel": "年付（12个月）",
        "trafficGB": 3360,
        "multiplier": 1,
        "monthlyEquivalentGB": 280,
        "monthlyEquivalentPrice": 63.17,
        "note": "公开资料显示年付档位单月配额高于月付（约 280GB/月），购买前请务必核实官方当前条款并评估长周期风险"
      }
    ],
    "protocols": [
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "欧洲主要节点"
    ],
    "deviceLimit": "尚未核实（不同专线档位可能对应不同设备限制，请以官方后台为准）",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Surge",
      "Stash",
      "sing-box"
    ],
    "aiSupport": [
      "官方及公开资料重点覆盖 ChatGPT、Gemini 等 AI 工具访问场景"
    ],
    "streamingSupport": [
      "官方标注支持常见国际流媒体解锁，实际片库以节点实时状态为准"
    ],
    "advantages": [
      "多线 BGP 入口配合专线架构，兼顾电信、联通、移动不同宽带的接入适应性",
      "统一采用 Trojan 协议，伪装特征成熟，主流客户端普遍原生支持",
      "定位清晰，长期面向高频办公、科研开发和跨境业务场景"
    ],
    "disadvantages": [
      "基础月付约 ¥79 起步，每 GB 标称成本明显高于普通性价比机场",
      "历史调整过低价档位，对轻度预算用户门槛偏高",
      "各档位具体设备上限与独立晚高峰延迟测试：尚未核实"
    ],
    "suitableFor": [
      "远程办公与外贸从业者",
      "高频使用 AI 编程与大模型的开发者",
      "预算充足、将稳定性置于低价之上的用户"
    ],
    "categories": [
      "premium",
      "stable",
      "ai"
    ],
    "transparentMetrics": {
      "architectureClarity": 9,
      "pricingFlexibility": 6,
      "deviceFriendliness": 8,
      "regionCoverage": 8
    },
    "sources": [
      "WgetCloud 公开产品资料与 2026 年行业评测整理"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "最新月付/年付上架档位与首单折扣细则：尚未核实",
      "各档位同时在线设备数限制：尚未核实",
      "本站独立测速与晚高峰丢包率：尚未核实"
    ]
  },
  {
    "id": "nexitally",
    "name": "奶昔机场（Nexitally）",
    "slug": "nexitally",
    "tagline": "旗舰高端专线 · 自研面板与客户端 · 500GB 大流量档",
    "description": "中文机场领域知名度极高的老牌高端专线服务商，拥有自研管理面板与定制客户端体系，支持 Shadowsocks、Trojan 及 AnyTLS 等协议，以高定价与大流量高品质专线定位著称。",
    "officialUrl": "https://nexitally.com",
    "officialUrlNote": "公开主域名为 nexitally.com，建议配合其官方 Telegram 频道防失联。",
    "startingPrice": 123,
    "startingBillingNote": "Smart Access 约 ¥123 / 31天（500GB，限 2 台设备）",
    "currency": "CNY",
    "lineType": "高端内网专线架构",
    "plans": [
      {
        "name": "Smart Access（31天周期）",
        "price": 123,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "31天月付",
        "trafficGB": 500,
        "multiplier": 1,
        "monthlyEquivalentGB": 500,
        "monthlyEquivalentPrice": 123,
        "note": "公开参考价，按 31 天周期计费，基础限制 2 台设备在线"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "AnyTLS"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "欧洲及多地区高端专线"
    ],
    "deviceLimit": "Smart Access 基础套餐公开标注限制 2 台设备同时在线",
    "clientSupport": [
      "自研专属客户端",
      "Clash Verge Rev",
      "Shadowrocket",
      "Surge",
      "sing-box"
    ],
    "aiSupport": [
      "广泛用于 ChatGPT、Claude 等高频 AI 场景（实际解锁视节点策略而定）"
    ],
    "streamingSupport": [
      "支持 Netflix、Disney+、YouTube Premium 等常见国际流媒体场景"
    ],
    "advantages": [
      "协议更新跟进积极（支持 Shadowsocks、Trojan 及 AnyTLS），技术栈成熟",
      "500GB 单周期大流量配额，单 GB 折算成本在高端专线阵营中具备一定规模优势",
      "自研面板与客户端体系完善，老牌运营周期长"
    ],
    "disadvantages": [
      "单月起步门槛约 ¥123，对普通轻度或预算有限用户明显偏高",
      "基础 Smart Access 限制 2 台设备同时在线，多端用户可能受限",
      "轻量低价套餐供应不稳定，常规入手成本较高"
    ],
    "suitableFor": [
      "月消耗 300–500GB 且预算充裕的重度用户",
      "对稳定性和品牌资历要求高的专业人士",
      "AI 重度使用者与 4K 流媒体用户"
    ],
    "categories": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "transparentMetrics": {
      "architectureClarity": 9,
      "pricingFlexibility": 5,
      "deviceFriendliness": 7,
      "regionCoverage": 9
    },
    "sources": [
      "Nexitally 公开套餐介绍与行业整理文档（2026 年核对）"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "轻量套餐是否开放及当前精确售价：尚未核实",
      "部分高阶专线节点的实际倍率细则：尚未核实",
      "独立晚高峰测速数据：尚未核实"
    ]
  },
  {
    "id": "amytelecom",
    "name": "AmyTelecom（Amy 机场）",
    "slug": "amytelecom",
    "tagline": "深港 IPLC 专线 · 奶昔体系轻量分支 · SS-2022 协议",
    "description": "知名高端品牌 Nexitally（奶昔）体系下的关联分支品牌，主打深港 IPLC 高品质专线与 Shadowsocks / SS-2022 协议，提供比主站更轻量的入门年付及中档月付选择。",
    "officialUrl": "https://amytele.com",
    "officialUrlNote": "常见公开域包括 amytele.com 等，使用前请确认官方最新可用域。",
    "startingPrice": 57,
    "startingBillingNote": "Gold 月付约 ¥57/月（300GB）；Bronze 轻量年付约 ¥273/年（50GB/月）",
    "currency": "CNY",
    "lineType": "深港 IPLC 专线架构",
    "plans": [
      {
        "name": "Gold 套餐（月付）",
        "price": 57,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "trafficGB": 300,
        "multiplier": 1,
        "monthlyEquivalentGB": 300,
        "monthlyEquivalentPrice": 57,
        "note": "公开参考价，适合月流量 200–300GB 的中高端用户"
      },
      {
        "name": "Bronze 套餐（年付）",
        "price": 273,
        "currency": "CNY",
        "billingCycle": "annual",
        "billingLabel": "年付（12个月）",
        "trafficGB": 600,
        "multiplier": 1,
        "monthlyEquivalentGB": 50,
        "monthlyEquivalentPrice": 22.75,
        "note": "轻量年付档位（50GB/月），选购年付前请综合评估自身长期需求"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Shadowsocks-2022"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "欧洲部分地区"
    ],
    "deviceLimit": "尚未核实（不同套餐档位可能存在差异，请以官方后台说明为准）",
    "clientSupport": [
      "Clash Verge Rev",
      "Shadowrocket",
      "Surge",
      "Loon",
      "sing-box"
    ],
    "aiSupport": [
      "公开资料标注支持 ChatGPT 等常见 AI 服务访问"
    ],
    "streamingSupport": [
      "公开资料标注支持 Netflix、Disney+ 等主流流媒体"
    ],
    "advantages": [
      "与奶昔主站同源专线体系，但月付 Gold 档位（约 ¥57/300GB）门槛更亲和",
      "支持 Shadowsocks-2022 现代加密协议，兼顾性能与主流内核兼容性",
      "兼顾轻量年付与中大流量月付，档位梯度比单一高价方案更灵活"
    ],
    "disadvantages": [
      "Bronze 轻量档主要为年付模式，单月仅 50GB，不适合大流量视频用户",
      "设备同时在线限制与特殊节点倍率明细：尚未核实",
      "非超低价定位，预算在 20 元/月以下的用户需考虑入门品牌"
    ],
    "suitableFor": [
      "想体验高端深港专线但觉得奶昔主站门槛偏高的用户",
      "月消耗 200–300GB 的 AI 与流媒体用户",
      "追求稳定性的中高端个人用户"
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
      "AmyTelecom 公开资料与 2026 年行业整理记录"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "unverifiedNotes": [
      "各档位精确在线设备限制：尚未核实",
      "当前实时汇率/定价变动与折扣活动：尚未核实",
      "本站独立测速数据：尚未核实"
    ]
  }
];
window.SITE_SEARCH_INDEX = [
  {
    "path": "index.html",
    "title": "2026 机场推荐与高性价比 VPN 节点选购指南",
    "desc": "AI机场志（aijichang.pro）提供 2026 机场推荐、梯子推荐、性价比机场排行榜、独立品牌评测、2–4 家横向对比工具及全平台 VPN 节点配置教程，资料公开可核验。",
    "category": "首页",
    "tags": "机场推荐 机场节点 性价比机场 梯子推荐 vpn vpn机场 vpn节点 vpn推荐"
  },
  {
    "path": "recommend/index.html",
    "title": "2026 梯子推荐与分场景 VPN 机场清单：按预算与用途筛选",
    "desc": "按低预算性价比、高端专线、新手入门、稳定优先、AI 服务与流媒体六大真实使用场景整理的 2026 机场与 VPN 推荐中心。",
    "category": "推荐专题",
    "tags": "梯子推荐 vpn推荐 机场推荐 场景筛选"
  },
  {
    "path": "recommend/budget/index.html",
    "title": "2026 性价比机场与低预算套餐推荐",
    "desc": "聚焦 15–30 元月付及不限时按量付费的高性价比机场，公开折算每 GB 单价，避开低价年付跑路陷阱。",
    "category": "机场推荐专题",
    "tags": "低预算与性价比 机场推荐 vpn节点 梯子推荐"
  },
  {
    "path": "recommend/premium/index.html",
    "title": "2026 高端专线机场推荐（IPLC / IEPL）",
    "desc": "整理 WgetCloud、Nexitally 奶昔、AmyTelecom、TAG VPN 等主打 IPLC/IEPL 内网专线的高端机场资料与套餐对比。",
    "category": "机场推荐专题",
    "tags": "高端专线 机场推荐 vpn节点 梯子推荐"
  },
  {
    "path": "recommend/beginner/index.html",
    "title": "新手入门机场推荐与首次选购指南",
    "desc": "为首次接触机场与 VPN 节点的新手整理低门槛方案，重点考察月付灵活度、客户端易用性与通用协议兼容性。",
    "category": "机场推荐专题",
    "tags": "新手入门 机场推荐 vpn节点 梯子推荐"
  },
  {
    "path": "recommend/stable/index.html",
    "title": "稳定优先机场推荐：看重连续可用性怎么选",
    "desc": "从专线架构、多线 BGP 入口、成熟协议栈及双订阅冗余策略四个维度，整理稳定性导向的机场服务资料。",
    "category": "机场推荐专题",
    "tags": "稳定优先 机场推荐 vpn节点 梯子推荐"
  },
  {
    "path": "recommend/ai/index.html",
    "title": "面向 AI 服务的机场节点与线路选购指南",
    "desc": "针对 ChatGPT、Claude、Gemini、Cursor 等 AI 工具的地区限制与 IP 风控特征，分析适合 AI 场景的机场节点选型标准。",
    "category": "机场推荐专题",
    "tags": "AI 服务专用 机场推荐 vpn节点 梯子推荐"
  },
  {
    "path": "recommend/streaming/index.html",
    "title": "流媒体解锁导向机场推荐与节点选择",
    "desc": "整理覆盖多国节点与流媒体解锁导向的机场资料，讲解 Netflix 非自制剧、Disney+、YouTube 4K 选购与分流要点。",
    "category": "机场推荐专题",
    "tags": "流媒体解锁 机场推荐 vpn节点 梯子推荐"
  },
  {
    "path": "ranking/index.html",
    "title": "2026 机场排行榜总览：公开透明的评分维度与分类榜单",
    "desc": "查看 AI机场志综合排行榜、性价比每 GB 单价榜、低预算榜与稳定性导向榜，所有评分规则与公式完全公开。",
    "category": "排行榜",
    "tags": "机场排行榜 综合排名 性价比排行 低预算 稳定"
  },
  {
    "path": "ranking/overall/index.html",
    "title": "2026 机场综合排行榜",
    "desc": "2026 中文机场综合排行榜，公开 4 项可核验评价维度，涵盖飞鸟、WgetCloud、AmyTelecom、TAG VPN、奶昔与魔戒机场对比。",
    "category": "排行榜",
    "tags": "综合排行榜 机场排名 机场推荐"
  },
  {
    "path": "ranking/value/index.html",
    "title": "2026 性价比机场排行榜（每 GB 单价）",
    "desc": "按真实可用流量自动核算每 GB 单价，严格区分月付套餐、季年付折算与不限时按量包，客观对比各品牌性价比。",
    "category": "排行榜",
    "tags": "性价比机场 性价比排行 每GB单价 月付 按量包"
  },
  {
    "path": "ranking/budget/index.html",
    "title": "2026 低预算机场排行榜",
    "desc": "按实际单次最低起步支出排序，帮助学生与轻度用户快速筛选低门槛、可月付或按量付费的机场方案。",
    "category": "排行榜",
    "tags": "低预算机场 便宜机场 性价比机场"
  },
  {
    "path": "ranking/stable/index.html",
    "title": "2026 稳定性导向机场排行榜",
    "desc": "依据跨境专线架构（IPLC/IEPL/BGP）、成熟传输协议栈与地区冗余度整理的稳定性导向排行榜，适合远程办公与开发者。",
    "category": "排行榜",
    "tags": "稳定机场 专线机场 IPLC IEPL BGP"
  },
  {
    "path": "airport/index.html",
    "title": "中文机场品牌资料库：公开套餐、协议与地区结构化档案",
    "desc": "AI机场志统一结构化机场数据库，收录飞鸟、魔戒、TAG VPN、WgetCloud、奶昔与 AmyTelecom 的公开套餐、协议与核验状态。",
    "category": "品牌资料库",
    "tags": "机场资料库 飞鸟 魔戒 TAG WgetCloud 奶昔 AmyTelecom"
  },
  {
    "path": "airport/flyingbird/index.html",
    "title": "飞鸟机场（FlyingBird） 资料档案",
    "desc": "飞鸟机场（FlyingBird）结构化资料档案，包含公开起步价（约 ¥15/月（青铜月付档））、IPLC 内网专线、支持协议（Shadowsocks）及未核实项清单。",
    "category": "品牌资料库",
    "tags": "飞鸟机场（FlyingBird） flyingbird Shadowsocks IPLC 内网专线"
  },
  {
    "path": "airport/mojie/index.html",
    "title": "魔戒机场（Mojie） 资料档案",
    "desc": "魔戒机场（Mojie）结构化资料档案，包含公开起步价（约 ¥19.9 / 130GB（不限时按量包，用完为止））、中转与多协议优化混合线路（不同节点规格有差异）、支持协议（VMess/Trojan/Hysteria 2）及未核实项清单。",
    "category": "品牌资料库",
    "tags": "魔戒机场（Mojie） mojie VMess Trojan Hysteria 2 中转与多协议优化混合线路（不同节点规格有差异）"
  },
  {
    "path": "airport/tagvpn/index.html",
    "title": "TAG VPN（TAG 机场） 资料档案",
    "desc": "TAG VPN（TAG 机场）结构化资料档案，包含公开起步价（约 ¥160–¥185/季起（参考按季折合约 ¥55/月，具体以官网档位为准））、IEPL / AIA 专线架构、支持协议（Shadowsocks）及未核实项清单。",
    "category": "品牌资料库",
    "tags": "TAG VPN（TAG 机场） tagvpn Shadowsocks IEPL / AIA 专线架构"
  },
  {
    "path": "airport/wgetcloud/index.html",
    "title": "WgetCloud（原 GaCloud） 资料档案",
    "desc": "WgetCloud（原 GaCloud）结构化资料档案，包含公开起步价（基础专线约 ¥79/月（160GB），另提供季付/年付档位）、多线 BGP 入口 + IPLC/IEPL 内网专线、支持协议（Trojan）及未核实项清单。",
    "category": "品牌资料库",
    "tags": "WgetCloud（原 GaCloud） wgetcloud Trojan 多线 BGP 入口 + IPLC/IEPL 内网专线"
  },
  {
    "path": "airport/nexitally/index.html",
    "title": "奶昔机场（Nexitally） 资料档案",
    "desc": "奶昔机场（Nexitally）结构化资料档案，包含公开起步价（Smart Access 约 ¥123 / 31天（500GB，限 2 台设备））、高端内网专线架构、支持协议（Shadowsocks/Trojan/AnyTLS）及未核实项清单。",
    "category": "品牌资料库",
    "tags": "奶昔机场（Nexitally） nexitally Shadowsocks Trojan AnyTLS 高端内网专线架构"
  },
  {
    "path": "airport/amytelecom/index.html",
    "title": "AmyTelecom（Amy 机场） 资料档案",
    "desc": "AmyTelecom（Amy 机场）结构化资料档案，包含公开起步价（Gold 月付约 ¥57/月（300GB）；Bronze 轻量年付约 ¥273/年（50GB/月））、深港 IPLC 专线架构、支持协议（Shadowsocks/Shadowsocks-2022）及未核实项清单。",
    "category": "品牌资料库",
    "tags": "AmyTelecom（Amy 机场） amytelecom Shadowsocks Shadowsocks-2022 深港 IPLC 专线架构"
  },
  {
    "path": "review/index.html",
    "title": "独立机场评测中心：区分官方资料与实测边界的客观分析",
    "desc": "浏览 AI机场志独立机场评测，每篇评测均包含套餐单价核算、协议与客户端支持、优缺点剖析、购买前注意事项及未核实项披露。",
    "category": "独立评测",
    "tags": "机场评测 独立评测 优缺点 避坑"
  },
  {
    "path": "review/flyingbird/index.html",
    "title": "飞鸟机场（FlyingBird） 深度评测",
    "desc": "2026 飞鸟机场（FlyingBird）独立客观评测：拆解约 ¥15/月（青铜月付档）真实每 GB 成本、IPLC 内网专线架构、协议与客户端支持、优缺点及购买前必查注意事项。",
    "category": "独立评测",
    "tags": "飞鸟机场（FlyingBird） 评测 优缺点 套餐 Shadowsocks"
  },
  {
    "path": "review/mojie/index.html",
    "title": "魔戒机场（Mojie） 深度评测",
    "desc": "2026 魔戒机场（Mojie）独立客观评测：拆解约 ¥19.9 / 130GB（不限时按量包，用完为止）真实每 GB 成本、中转与多协议优化混合线路（不同节点规格有差异）架构、协议与客户端支持、优缺点及购买前必查注意事项。",
    "category": "独立评测",
    "tags": "魔戒机场（Mojie） 评测 优缺点 套餐 VMess Trojan Hysteria 2"
  },
  {
    "path": "review/tagvpn/index.html",
    "title": "TAG VPN（TAG 机场） 深度评测",
    "desc": "2026 TAG VPN（TAG 机场）独立客观评测：拆解约 ¥160–¥185/季起（参考按季折合约 ¥55/月，具体以官网档位为准）真实每 GB 成本、IEPL / AIA 专线架构架构、协议与客户端支持、优缺点及购买前必查注意事项。",
    "category": "独立评测",
    "tags": "TAG VPN（TAG 机场） 评测 优缺点 套餐 Shadowsocks"
  },
  {
    "path": "review/wgetcloud/index.html",
    "title": "WgetCloud（原 GaCloud） 深度评测",
    "desc": "2026 WgetCloud（原 GaCloud）独立客观评测：拆解基础专线约 ¥79/月（160GB），另提供季付/年付档位真实每 GB 成本、多线 BGP 入口 + IPLC/IEPL 内网专线架构、协议与客户端支持、优缺点及购买前必查注意事项。",
    "category": "独立评测",
    "tags": "WgetCloud（原 GaCloud） 评测 优缺点 套餐 Trojan"
  },
  {
    "path": "review/nexitally/index.html",
    "title": "奶昔机场（Nexitally） 深度评测",
    "desc": "2026 奶昔机场（Nexitally）独立客观评测：拆解Smart Access 约 ¥123 / 31天（500GB，限 2 台设备）真实每 GB 成本、高端内网专线架构架构、协议与客户端支持、优缺点及购买前必查注意事项。",
    "category": "独立评测",
    "tags": "奶昔机场（Nexitally） 评测 优缺点 套餐 Shadowsocks Trojan AnyTLS"
  },
  {
    "path": "review/amytelecom/index.html",
    "title": "AmyTelecom（Amy 机场） 深度评测",
    "desc": "2026 AmyTelecom（Amy 机场）独立客观评测：拆解Gold 月付约 ¥57/月（300GB）；Bronze 轻量年付约 ¥273/年（50GB/月）真实每 GB 成本、深港 IPLC 专线架构架构、协议与客户端支持、优缺点及购买前必查注意事项。",
    "category": "独立评测",
    "tags": "AmyTelecom（Amy 机场） 评测 优缺点 套餐 Shadowsocks Shadowsocks-2022"
  },
  {
    "path": "compare/index.html",
    "title": "机场横向对比工具（2–4 家）",
    "desc": "自由挑选 2 至 4 家中文机场品牌，在同一表格横向对比价格、流量、每 GB 成本、线路地区、协议、设备限制、AI 与流媒体支持及优缺点。",
    "category": "互动工具",
    "tags": "机场对比 横向比较 套餐对比 每GB成本"
  },
  {
    "path": "guides/index.html",
    "title": "机场与 VPN 节点使用教程中心：全平台客户端配置指南",
    "desc": "涵盖 Windows、Android、iOS、macOS 及通用订阅链接基础的机场节点使用教程，手把手配置 Clash Verge Rev、Shadowrocket 与 sing-box。",
    "category": "使用教程",
    "tags": "使用教程 Clash Shadowrocket sing-box Windows Android iOS macOS"
  },
  {
    "path": "guides/windows/index.html",
    "title": "Windows 机场客户端配置教程",
    "desc": "面向 Windows 10 / 11 用户的完整机场节点导入与代理配置教程，涵盖 Clash Verge Rev 安装、订阅更新、规则分流与 Tun 模式排查。",
    "category": "使用教程",
    "tags": "Windows 教程 客户端 订阅 Clash Shadowrocket sing-box"
  },
  {
    "path": "guides/android/index.html",
    "title": "Android 安卓机场节点配置教程",
    "desc": "手把手讲解安卓手机如何安装 Clash Meta for Android 或 sing-box，导入机场订阅、开启规则分流并解决后台被杀问题。",
    "category": "使用教程",
    "tags": "Android 教程 客户端 订阅 Clash Shadowrocket sing-box"
  },
  {
    "path": "guides/ios/index.html",
    "title": "iOS 苹果手机与 iPad 机场配置教程",
    "desc": "详解 iPhone 与 iPad 使用 Shadowrocket（小火箭）、Loon、Stash 等客户端导入机场节点、配置规则分流与美区 App Store 注意事项。",
    "category": "使用教程",
    "tags": "iOS 教程 客户端 订阅 Clash Shadowrocket sing-box"
  },
  {
    "path": "guides/macos/index.html",
    "title": "macOS 苹果电脑机场客户端配置教程",
    "desc": "面向 Apple Silicon（M 系列）与 Intel Mac 用户的机场节点配置指南，涵盖 Clash Verge Rev 安装授权、增强模式与终端代理配置。",
    "category": "使用教程",
    "tags": "macOS 教程 客户端 订阅 Clash Shadowrocket sing-box"
  },
  {
    "path": "guides/subscription-basics/index.html",
    "title": "机场订阅链接与分流基础教程",
    "desc": "搞懂什么是机场订阅链接（Subscription URL）、通用订阅与 Clash 订阅的区别、订阅转换安全风险及正确维护习惯。",
    "category": "使用教程",
    "tags": "通用基础 教程 客户端 订阅 Clash Shadowrocket sing-box"
  },
  {
    "path": "blog/index.html",
    "title": "机场与 VPN 资讯博客：选购避坑、协议趋势与成本分析",
    "desc": "原创中文机场与 VPN 选购指南文章，深入分析新手选型、传统 VPN 区别、月付 vs 按量精算、低价年付风险与 AI 节点风控。",
    "category": "博客文章",
    "tags": "博客 选购指南 避坑 VPN对比 AI节点"
  },
  {
    "path": "blog/how-to-choose-airport/index.html",
    "title": "2026 新手怎么选机场：购买前必查 6 项指标",
    "desc": "告别盲目跟风与广告软文，从计费周期、线路架构、节点倍率、协议兼容、设备限制与真实用途 6 个维度，手把手教你挑选靠谱的 VPN 机场。",
    "category": "博客文章",
    "tags": "选购指南 2026 新手怎么选机场：购买前必查 6 项指标 机场推荐 vpn"
  },
  {
    "path": "blog/vpn-vs-airport-proxy/index.html",
    "title": "传统 VPN 与机场节点的核心区别解析",
    "desc": "全面对比海外商业 VPN（如 OpenVPN/WireGuard 架构）与中文机场代理节点（Shadowsocks/Trojan/Hysteria 2）在协议、分流与费用上的差异。",
    "category": "博客文章",
    "tags": "深度对比 传统 VPN 与机场节点的核心区别解析 机场推荐 vpn"
  },
  {
    "path": "blog/monthly-vs-payg-plans/index.html",
    "title": "月付机场与不限时按量包怎么选更划算",
    "desc": "用具体流量模型测算月付套餐（如 15 元/100GB）与不限时按量包（如 19.9 元/130GB）在轻度、中度与双订阅场景下的真实年度成本。",
    "category": "博客文章",
    "tags": "成本精算 月付机场与不限时按量包怎么选更划算 机场推荐 vpn"
  },
  {
    "path": "blog/why-avoid-annual-cheap-airports/index.html",
    "title": "为什么老手都提醒慎买低价年付机场",
    "desc": "拆解“年付 9.9 元/19 元不限流量”背后的带宽成本逻辑、超售陷阱与失联风险，建立理性的资金风控观念。",
    "category": "博客文章",
    "tags": "避坑指南 为什么老手都提醒慎买低价年付机场 机场推荐 vpn"
  },
  {
    "path": "blog/chatgpt-claude-node-selection/index.html",
    "title": "AI 工具选节点指南：ChatGPT 与 Claude 线路注意事项",
    "desc": "分析使用 ChatGPT、Claude、Gemini 与 AI 编程工具时遭遇 403、风控验证与账号受限的常见网络诱因，并给出节点固定与分流策略。",
    "category": "博客文章",
    "tags": "AI 实战 AI 工具选节点指南：ChatGPT 与 Claude 线路注意事项 机场推荐 vpn"
  },
  {
    "path": "glossary/index.html",
    "title": "机场与代理技术知识百科：IPLC、协议、倍率与原生 IP 术语表",
    "desc": "系统整理机场与 VPN 节点高频技术概念，包括 IPLC/IEPL 专线、Shadowsocks/Trojan/Hysteria 2、节点倍率、原生 IP 与分流规则。",
    "category": "知识百科",
    "tags": "知识百科 术语 IPLC IEPL 倍率 原生IP 分流规则"
  },
  {
    "path": "glossary/iplc-iepl/index.html",
    "title": "IPLC 与 IEPL 专线原理解析",
    "desc": "用通俗语言解释 IPLC、IEPL 内网专线、普通国内中转与海外公网直连四种机场线路架构的原理、优缺点及价格差异。",
    "category": "知识百科",
    "tags": "IPLC / IEPL 专线 知识百科 机场节点 术语"
  },
  {
    "path": "glossary/protocols-ss-trojan-hysteria2/index.html",
    "title": "主流代理协议解析：SS、Trojan、VLESS 与 Hysteria 2",
    "desc": "系统对比 Shadowsocks、SS-2022、Trojan、VMess、VLESS Reality 与 Hysteria 2 的传输机制、适用线路及客户端兼容情况。",
    "category": "知识百科",
    "tags": "代理协议（SS / Trojan / Hy2） 知识百科 机场节点 术语"
  },
  {
    "path": "glossary/traffic-multiplier/index.html",
    "title": "节点倍率与实际可用流量折算说明",
    "desc": "详解机场节点名称后面的 0.5x、1x、2x、5x 倍率含义，以及如何用公式折算真实可用流量与每 GB 单价。",
    "category": "知识百科",
    "tags": "节点倍率 知识百科 机场节点 术语"
  },
  {
    "path": "glossary/native-ip-and-unlock/index.html",
    "title": "原生 IP、住宅家宽 IP 与解锁机制详解",
    "desc": "科普数据中心 IP、广播 IP、原生 IP 与住宅家宽 IP 的区别，说明为什么它们会直接影响 Netflix、TikTok 与 ChatGPT 的访问体验。",
    "category": "知识百科",
    "tags": "原生 IP 与解锁 知识百科 机场节点 术语"
  },
  {
    "path": "glossary/clash-singbox-rules/index.html",
    "title": "代理分流规则与 Tun 模式基础百科",
    "desc": "讲清 Clash、Shadowrocket、sing-box 中的 Rule、Global、Direct 三种运行模式差异，以及系统代理与 Tun 虚拟网卡的使用时机。",
    "category": "知识百科",
    "tags": "分流规则与 Tun 模式 知识百科 机场节点 术语"
  },
  {
    "path": "about/index.html",
    "title": "关于 AI机场志（aijichang.pro）",
    "desc": "了解 AI机场志的建站定位、信息整理方式与透明化运营原则。本站不虚构评测团队或未经核实的测速数据。",
    "category": "站点规范",
    "tags": "关于我们 站点政策 透明规范"
  },
  {
    "path": "contact/index.html",
    "title": "联系我们与数据勘误",
    "desc": "联系 AI机场志（aijichang.pro）提交机场价格更新、失效链接反馈、技术教程建议或版权声明处理。",
    "category": "站点规范",
    "tags": "联系我们 站点政策 透明规范"
  },
  {
    "path": "editorial-policy/index.html",
    "title": "编辑政策、排行标准与商业披露",
    "desc": "公开说明 AI机场志的内容来源、排行榜评分公式、未核实数据处理原则、更新机制以及商业推广/联盟链接披露政策。",
    "category": "站点规范",
    "tags": "编辑政策 站点政策 透明规范"
  },
  {
    "path": "privacy-policy/index.html",
    "title": "隐私政策",
    "desc": "AI机场志（aijichang.pro）关于静态浏览、无强制账号注册、本地存储与第三方外链的隐私保护说明。",
    "category": "站点规范",
    "tags": "隐私政策 站点政策 透明规范"
  },
  {
    "path": "disclaimer/index.html",
    "title": "免责声明",
    "desc": "关于 AI机场志所载网络技术资料、第三方服务商价格变动风险及用户遵守当地法律法规的免责声明。",
    "category": "站点规范",
    "tags": "免责声明 站点政策 透明规范"
  }
];
