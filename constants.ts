import { Brain, Rocket, ShieldCheck } from 'lucide-react';
import { ContentDictionary } from './types';

export const PYRAMID_UI_CONFIG = [
  {
    icon: Brain,
    color: "text-brand-accent", // Pink/Purple
    bg: "from-brand-accent/20 to-brand-accent/5",
    border: "border-brand-accent/30",
    glowColor: "#22d3ee",
    levelConfig: { level: "L1", size: 160, zIndex: 3, opacity: 40 }
  },
  {
    icon: Rocket,
    color: "text-brand-primary", // Indigo
    bg: "from-brand-primary/20 to-brand-primary/5",
    border: "border-brand-primary/30",
    glowColor: "#a78bfa",
    levelConfig: { level: "L2", size: 220, zIndex: 2, opacity: 35 }
  },
  {
    icon: ShieldCheck,
    color: "text-brand-secondary", // Purple
    bg: "from-brand-secondary/20 to-brand-secondary/5",
    border: "border-brand-secondary/30",
    glowColor: "#60a5fa",
    levelConfig: { level: "L3", size: 280, zIndex: 1, opacity: 30 }
  }
];

const CONTENT_ZH: ContentDictionary = {
  navbar: {
    methodology: "方法论",
    process: "全案流程",
    aiDemo: "AI 体验",
    services: "服务体系",
    contact: "联系我们",
    comingSoon: "Coming Soon"
  },
  hero: {
    badge: "TikTok 增长引擎已就绪",
    titleStart: "为增长而生",
    titleHighlight: "AI 将指引你的完美爆品",
    subtitle: "基于 50万+ 达人数据库和 AI 算法，45 天帮你打造下一个 TikTok 爆品",
    tags: ["500+ 合作品牌", "85% 爆品预测准确率", "4.2倍 平均 ROI"],
    description: "我们以数据与方法论驱动，从品类趋势、内容机制到达人结构深度建模，帮助品牌构建可复制、可持续的增长体系——真正跑出销量结果，而不是短期试运气。",
    ctaPrimary: "联系我们",
    ctaSecondary: "获取达人推荐"
  },
  pyramid: {
    title: "全案增长服务",
    steps: [
      {
        title: "顶级玩家的系统方法论 (System)",
        description: "头部品牌与大卖的核心能力不是预算，而是更强的数据模型、更清晰的内容路径、更高效的达人体系。我们把这些能力模型化，做成你的增长基础设施。"
      },
      {
        title: "放大增长 (Scale)",
        description: "全案咨询让品牌从“一次次投放” → “可重复的增长能力”。真正把 0→1、1→10 做成路径，而不是靠爆款运气。"
      },
      {
        title: "拒绝试错 (Validation)",
        description: "单次投放或零散达人合作无法构成稳定增长模型。我们为你提供结构化策略 + 数据洞察 + 方法论，避免无效投入。"
      }
    ]
  },
  process: {
    labels: {
      insight: "洞察",
      strategy: "策略",
      activation: "执行",
      system: "回流"
    },
    centerText: "增长\n飞轮",
    steps: [
      {
        step: "01",
        title: "爆品洞察 (Insight)",
        items: [
          "类目趋势结构化分析",
          "顶级卖家打法拆解",
          "潜在爆品销量突涨拐点预警",
          "竞品销售策略分析"
        ],
        outcome: "定义增长杠杆"
      },
      {
        step: "02",
        title: "达人矩阵设计 (Strategy)",
        items: [
          "KOC / KOL 分层矩阵",
          "内容需求 → 人群 → 达人画像",
          "50万达人数据库，7维度精准推荐",
          "成本品质比最佳组合",
          "一键批量建联与沟通策略"
        ],
        outcome: "构建可扩张的投放策略"
      },
      {
        step: "03",
        title: "投放执行 (Activation)",
        items: [
          "达人建联与内容协同",
          "节奏管理与预算配置",
          "多轮验证与规模化扩张",
          "全案托管与风控"
        ],
        outcome: "直接驱动销量增长"
      },
      {
        step: "04",
        title: "数据回流 (System)",
        items: [
          "内容有效性建模",
          "达人组合优化",
          "策略复利复用",
          "增长能力不断增强"
        ],
        outcome: "单品从“能卖”到“长期能卖”"
      }
    ]
  },
  comparison: {
    title: "为什么选择我们",
    subtitle: "咨询服务，而非单一工具",
    highlightBox: "将顶级卖家的选品&选人逻辑模型化，转化为你可复用的增长能力。",
    saasTitle: "传统 SaaS 工具",
    consultingTitle: "我们的咨询式增长服务",
    items: [
      {
        feature: "交付价值",
        saas: "提供数据查询 / 单次执行",
        consulting: "提供决策建议 + 增长结果 (从洞察到行动，不停留在“工具层”)"
      },
      {
        feature: "核心逻辑",
        saas: "依赖人工判断的标准化功能",
        consulting: "AI 深度分析 + 头部卖家方法论模型化 (直接复用顶尖卖家的增长逻辑)"
      },
      {
        feature: "执行方式",
        saas: "自助式操作，需要你自己跑",
        consulting: "围绕目标结果构建的端到端执行体系 (策略、执行、验证完整闭环)"
      },
      {
        feature: "成本效益",
        saas: "高昂人力成本或年费",
        consulting: "极致性价比，为可验证的结果付费 (减少试错成本，把钱花在能回本的地方)"
      }
    ]
  },
  demo: {
    title: "体验我们的 AI 逻辑",
    subtitle: "输入您的产品类目，立即获取简单的 AI 达人选品策略预览。",
    placeholder: "输入产品类目 (例如: 美白牙贴, 宠物零食, 瑜伽裤)",
    buttonLoading: "分析中...",
    button: "AI 分析",
    resultTitle: "只需一步，获取定制策略",
    resultDesc: "由于咨询请求量过大，我们将通过企业微信为您提供更深入的 1对1 选品策略报告。点击“AI 分析”或“联系我们”即可添加专家顾问。"
  },
  pricing: {
    title: "匹配您增长阶段的合作模式",
    description: "我们深知不同阶段的品牌与卖家面临的挑战各异。无论您是需要一次性的策略诊断，还是长期的增长陪跑，我们都提供灵活且可定制的解决方案。",
    tabs: {
      core: "全案咨询 (推荐)",
      modules: "专项模块",
      standard: "标准产品"
    },
    ctaCore: "申请全案咨询合伙人名额",
    ctaStandard: "立即购买",
    ctaBook: "预约咨询",
    categories: {
      standard: {
        title: "标准产品｜市场验证 (快速尝鲜)",
        subtitle: "低成本试错，快速验证人货场匹配度。适合作为进入咨询前的“探针”。",
        items: [
          {
            name: "试点版：智能达人推荐 Agent",
            price: "¥299 / 次",
            description: "用一顿商务午餐的成本，完成一次高精度的选品与人群匹配测试。",
            features: [
              "极速验证：替代传统人工 4-6 小时筛选",
              "10 位数据模型验证的精准达人名单",
              "包含完整的画像分析与建联建议",
              "一次性交付，拿到即可执行"
            ]
          },
          {
            name: "订阅版：达人推荐增长智库",
            price: "¥1,599 / 月",
            description: "别让昂贵的 SaaS 账号，变成您团队的工时黑洞。每月为您节约约 60 小时。",
            features: [
              "周度滚动更新 10-60 位精准达人",
              "拒绝隐形成本，直接交付筛选结果",
              "极致人力杠杆，相当于 1/3 实习生薪资",
              "持续动态更新，确保资源新鲜"
            ]
          }
        ]
      },
      modules: {
        title: "专项咨询｜模块化战略介入",
        subtitle: "聚焦关键卡点，提供外科手术式的精准解决方案。适合有执行团队但遇瓶颈的品牌。",
        items: [
          {
            name: "模块 A：单品增长策略案",
            description: "帮您想清楚“怎么打”，由您的内部团队负责“去打”。",
            features: [
              "深度品类数据分析报告",
              "竞品拆解 + 爆品路径规划书",
              "投放预算建议表"
            ]
          },
          {
            name: "模块 B：达人矩阵模型搭建",
            description: "资本效率最大化。通过数据纠偏修正投放逻辑，提升 ROI。",
            features: [
              "定制化达人筛选算法模型",
              "投放数据复盘诊断",
              "ROI 提升行动方案"
            ]
          },
          {
            name: "模块 C：团队内训与 SOP",
            description: "能力内化与迁移。协助企业构建可复用、可传承的内部增长能力。",
            features: [
              "0-1 增长团队架构设计",
              "业务流标准化手册（SOP）",
              "实战话术体系培训"
            ]
          }
        ]
      },
      core: {
        title: "核心服务｜全案咨询与增长陪跑（深度合伙）",
        subtitle: "“不是单纯的执行方，而是您的外部增长合伙人。”||适合希望构建长期增长模型、追求专业化运作，但内部缺乏完整操盘团队或希望提升资金效率的客户。",
        items: [
          {
            name: "全周期闭环管理",
            description: "打通“战略洞察-策略制定-执行交付-复盘迭代”的业务闭环，消除战略与执行之间的断层。",
            recommended: true,
            featuresTitle: "价值交付维度：",
            features: [
              "战略护航：基于专属数据模型与品类洞察，规划高确定性的产品增长路径。",
              "品牌资产沉淀：摒弃粗放的流量采买，通过精细化内容运营，实现品牌声量与销售转化的双重增值。",
              "敏捷迭代机制：建立实时数据监控看板，以动态策略调整应对市场波动，极致优化预算效率。",
              "全权托管服务：覆盖筛选、建联、风控、投放全流程，释放管理带宽，让决策层专注于核心业务。"
            ],
            partnership: {
              title: "🏆 [赛道先锋合作伙伴计划]",
              subtitle: "寻找细分领域的变革者与标杆",
              description: "为鼓励各细分赛道（如特定美妆品类、细分食品赛道等）的领军品牌抢占市场先机，针对该品类首位签约【核心服务】的合作伙伴，我们提供以下战略级权益：",
              benefits: [
                {
                  title: "最高优先级响应 (Priority Access)",
                  desc: "您的项目将纳入 P0 级战略序列。咨询报告产出、策略方案制定及数据复盘均享有最高优先权的资源调配，确保在时间窗口期内建立竞争优势。"
                },
                {
                  title: "标杆共创优待 (Inaugural Partnership Benefit)",
                  desc: "鉴于双方共同打造行业标杆案例的战略价值，您将享有首家签约专属商业条款与价格优待。"
                }
              ]
            }
          }
        ]
      }
    }
  },
  footer: {
    companyName: "杭州升澜智能科技有限责任公司",
    description: "我们不仅提供咨询，更构建可复制的增长基础设施。从数据洞察到执行落地，为您打造下一个 TikTok 爆品。",
    contactTitle: "联系我们",
    wechatTitle: "企业微信咨询",
    wechatDesc: "扫码添加专家顾问",
    rights: "© 2025 杭州升澜智能科技有限责任公司 All rights reserved.",
    privacy: "隐私政策",
    terms: "服务条款"
  },
  modal: {
    title: "添加专家顾问",
    subtitle: "扫码添加企业微信，免费咨询",
    highlight: "获取更多增长案例"
  }
};

const CONTENT_EN: ContentDictionary = {
  navbar: {
    methodology: "Methodology",
    process: "Process",
    aiDemo: "AI Demo",
    services: "Services",
    contact: "Contact Us",
    comingSoon: "Coming Soon"
  },
  hero: {
    badge: "TikTok Growth Engine Ready",
    titleStart: "Born for Growth",
    titleHighlight: "AI Guiding Your Perfect Hit",
    subtitle: "Based on 500k+ Creator Database and AI Algorithms, creating your next TikTok bestseller in 45 days.",
    tags: ["500+ Partner Brands", "85% Hit Prediction Accuracy", "4.2x Average ROI"],
    description: "Driven by data and methodology, we model everything from category trends and content mechanisms to creator structures, helping brands build a replicable, sustainable growth system—delivering real sales results, not just luck.",
    ctaPrimary: "Contact Us",
    ctaSecondary: "Get Creator List"
  },
  pyramid: {
    title: "Full-Stack Growth Service",
    steps: [
      {
        title: "Top Player's System Methodology (System)",
        description: "The core capability of top brands isn't budget, but stronger data models, clearer content paths, and more efficient creator systems. We model these capabilities into your growth infrastructure."
      },
      {
        title: "Scale Growth (Scale)",
        description: "Consulting moves brands from 'one-off campaigns' to 'repeatable growth capability'. Truly turning 0→1 and 1→10 into a path, not just relying on viral luck."
      },
      {
        title: "Reject Trial & Error (Validation)",
        description: "Single campaigns or scattered creator collabs cannot form a stable growth model. We provide structured strategy + data insights + methodology to avoid ineffective investment."
      }
    ]
  },
  process: {
    labels: {
      insight: "Insight",
      strategy: "Strategy",
      activation: "Action",
      system: "System"
    },
    centerText: "Growth\nFlywheel",
    steps: [
      {
        step: "01",
        title: "Hit Insight (Insight)",
        items: [
          "Category trend structural analysis",
          "Top seller strategy breakdown",
          "Potential hit sales inflection warning",
          "Competitor sales strategy analysis"
        ],
        outcome: "Define Growth Levers"
      },
      {
        step: "02",
        title: "Creator Matrix Design (Strategy)",
        items: [
          "KOC / KOL layered matrix",
          "Content needs → Audience → Creator persona",
          "500k creator database, 7-dimension matching",
          "Optimal cost-quality ratio combination",
          "One-click batch outreach strategy"
        ],
        outcome: "Build Scalable Strategy"
      },
      {
        step: "03",
        title: "Campaign Activation (Activation)",
        items: [
          "Creator outreach & content synergy",
          "Pacing management & budget allocation",
          "Multi-round validation & scaling",
          "Full custody & risk control"
        ],
        outcome: "Directly Drive Sales Growth"
      },
      {
        step: "04",
        title: "Data Feedback Loop (System)",
        items: [
          "Content effectiveness modeling",
          "Creator combination optimization",
          "Strategy compound interest reuse",
          "Continuous growth capability enhancement"
        ],
        outcome: "From 'Selling' to 'Always Selling'"
      }
    ]
  },
  comparison: {
    title: "Why Choose Us",
    subtitle: "Consulting Service, Not Just a Tool",
    highlightBox: "Modeling top sellers' product & creator selection logic, transforming it into your reusable growth capability.",
    saasTitle: "Traditional SaaS Tools",
    consultingTitle: "Our Growth Consulting",
    items: [
      {
        feature: "Value Delivery",
        saas: "Provides data query / single execution",
        consulting: "Provides decision advice + growth results (From insight to action, not just 'tooling')"
      },
      {
        feature: "Core Logic",
        saas: "Standard features relying on human judgment",
        consulting: "AI Deep Analysis + Top Seller Methodology Modeling (Directly reusing top sellers' growth logic)"
      },
      {
        feature: "Execution Mode",
        saas: "Self-service, requires you to run it",
        consulting: "End-to-end execution system built around results (Strategy, Execution, Validation closed loop)"
      },
      {
        feature: "Cost Efficiency",
        saas: "High labor costs or annual fees",
        consulting: "Extreme cost-performance, pay for verifiable results (Reduce trial costs, spend money where it returns)"
      }
    ]
  },
  demo: {
    title: "Experience Our AI Logic",
    subtitle: "Enter your product category to get a quick AI creator selection strategy preview.",
    placeholder: "Enter category (e.g., Whitening Strips, Pet Snacks, Yoga Pants)",
    buttonLoading: "Analyzing...",
    button: "AI Analyze",
    resultTitle: "Just One Step to Custom Strategy",
    resultDesc: "Due to high demand, we provide in-depth 1-on-1 selection strategy reports via WeChat. Click 'AI Analyze' or 'Contact Us' to add an expert consultant."
  },
  pricing: {
    title: "Cooperation Models for Your Stage",
    description: "We understand that brands and sellers face different challenges at different stages. Whether you need a one-time strategy diagnosis or long-term growth companionship, we offer flexible and customizable solutions.",
    tabs: {
      core: "Full Consulting (Recommended)",
      modules: "Specialized Modules",
      standard: "Standard Products"
    },
    ctaCore: "Apply for Consulting Partnership",
    ctaStandard: "Buy Now",
    ctaBook: "Book Consultation",
    categories: {
      standard: {
        title: "Standard Products | Market Validation (Quick Try)",
        subtitle: "Low-cost trial to quickly validate product-market-creator fit. Suitable as a 'probe' before entering consulting.",
        items: [
          {
            name: "Pilot: Smart Creator Rec. Agent",
            price: "¥299 / time",
            description: "Complete a high-precision product & audience matching test for the cost of a business lunch.",
            features: [
              "Instant Validation: Replaces 4-6 hours of manual work",
              "List of 10 model-verified precise creators",
              "Includes complete persona analysis & outreach advice",
              "One-time delivery, ready to execute"
            ]
          },
          {
            name: "Subscription: Creator Growth Library",
            price: "¥1,599 / mo",
            description: "Don't let expensive SaaS accounts become a time sink. Saves ~60 hours/month.",
            features: [
              "Weekly rolling update of 10-60 precise creators",
              "No hidden costs, direct delivery of screening results",
              "Extreme leverage, equivalent to 1/3 intern salary",
              "Continuous dynamic updates, keeping resources fresh"
            ]
          }
        ]
      },
      modules: {
        title: "Specialized Consulting | Modular Intervention",
        subtitle: "Focusing on key bottlenecks, providing surgical precise solutions. Suitable for brands with execution teams but hitting ceilings.",
        items: [
          {
            name: "Module A: Product Growth Strategy",
            description: "We help you figure out 'How to fight', your internal team is responsible for 'Fighting'.",
            features: [
              "In-depth category data analysis report",
              "Competitor breakdown + Hit path planning",
              "Ad budget suggestion table"
            ]
          },
          {
            name: "Module B: Creator Matrix Modeling",
            description: "Maximize capital efficiency. Correct ad logic through data correction, improving ROI.",
            features: [
              "Customized creator selection algorithm model",
              "Ad data review & diagnosis",
              "ROI improvement action plan"
            ]
          },
          {
            name: "Module C: Team Training & SOP",
            description: "Capability internalization. Assist enterprises in building reusable, inheritable internal growth capabilities.",
            features: [
              "0-1 Growth team structure design",
              "Business flow standardization manual (SOP)",
              "Practical script system training"
            ]
          }
        ]
      },
      core: {
        title: "Core Service | Full Consulting & Growth Partner",
        subtitle: "\"Not just an executor, but your external growth partner.\"||Suitable for clients who want to build a long-term growth model and pursue professional operations, but lack a complete internal team or wish to improve capital efficiency.",
        items: [
          {
            name: "Full Cycle Closed-Loop Management",
            description: "Connecting 'Strategic Insight - Strategy Formulation - Execution Delivery - Review Iteration', eliminating the gap between strategy and execution.",
            recommended: true,
            featuresTitle: "Value Delivery Dimensions:",
            features: [
              "Strategic Escort: Planning high-certainty product growth paths based on exclusive data models and category insights.",
              "Brand Asset Accumulation: Abandoning rough traffic buying, achieving double value increase in brand voice and sales conversion through refined content operations.",
              "Agile Iteration Mechanism: Establish real-time data monitoring dashboards to adjust strategies dynamically against market fluctuations, maximizing budget efficiency.",
              "Full Custody Service: Covering screening, outreach, risk control, and launching processes, freeing up management bandwidth for decision-makers to focus on core business."
            ],
            partnership: {
              title: "🏆 [Pioneer Partner Program]",
              subtitle: "Seeking changemakers and benchmarks in niche fields",
              description: "To encourage leading brands in niche tracks (e.g., specific beauty categories, niche food tracks) to seize market opportunities, we offer the following strategic benefits to the first partner signing [Core Service] in that category:",
              benefits: [
                {
                  title: "Priority Access",
                  desc: "Your project will be included in the P0 strategic sequence. Consulting reports, strategy formulation, and data reviews enjoy the highest priority resource allocation."
                },
                {
                  title: "Inaugural Partnership Benefit",
                  desc: "Given the strategic value of jointly creating industry benchmark cases, you will enjoy exclusive commercial terms and price preferences for the first signing."
                }
              ]
            }
          }
        ]
      }
    }
  },
  footer: {
    companyName: "Hangzhou Upwave Intelligent Technology Co., Ltd.",
    description: "We provide not just consulting, but build replicable growth infrastructure. From data insight to execution, creating your next TikTok bestseller.",
    contactTitle: "Contact Us",
    wechatTitle: "WeChat Consulting",
    wechatDesc: "Scan to add expert consultant",
    rights: "© 2025 Hangzhou Upwave Intelligent Technology Co., Ltd. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service"
  },
  modal: {
    title: "Add Expert Consultant",
    subtitle: "Scan WeChat for free consultation",
    highlight: "Get more growth case studies"
  }
};

export const DICTIONARY = {
  zh: CONTENT_ZH,
  en: CONTENT_EN
};