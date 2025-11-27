import { ChartBar, Users, Database, Zap, Layers, Target, ShieldCheck, Rocket, Brain, BarChart3, Repeat, Award } from 'lucide-react';
import { Stat, FlywheelStep, ServiceModule } from './types';

export const HERO_CONTENT = {
  title: "为增长而生：AI 将指引你的完美爆品方案",
  subtitle: "基于 50万+ 达人数据库和 AI 算法，45 天帮你打造下一个 TikTok 爆品",
  tags: ["500+ 合作品牌", "85% 爆品预测准确率", "4.2倍 平均 ROI"],
  description: "我们以数据与方法论驱动，从品类趋势、内容机制到达人结构深度建模，帮助品牌构建可复制、可持续的增长体系——真正跑出销量结果，而不是短期试运气。"
};

export const PYRAMID_STEPS = [
  {
    title: "顶级玩家的系统方法论 (System)",
    description: "头部品牌与大卖的核心能力不是预算，而是更强的数据模型、更清晰的内容路径、更高效的达人体系。我们把这些能力模型化，做成你的增长基础设施。",
    icon: Brain,
    color: "text-brand-accent", // Pink/Purple
    bg: "from-brand-accent/20 to-brand-accent/5",
    border: "border-brand-accent/30"
  },
  {
    title: "放大增长 (Scale)",
    description: "全案咨询让品牌从“一次次投放” → “可重复的增长能力”。真正把 0→1、1→10 做成路径，而不是靠爆款运气。",
    icon: Rocket,
    color: "text-brand-primary", // Indigo
    bg: "from-brand-primary/20 to-brand-primary/5",
    border: "border-brand-primary/30"
  },
  {
    title: "拒绝试错 (Validation)",
    description: "单次投放或零散达人合作无法构成稳定增长模型。我们为你提供结构化策略 + 数据洞察 + 方法论，避免无效投入。",
    icon: ShieldCheck,
    color: "text-brand-secondary", // Purple
    bg: "from-brand-secondary/20 to-brand-secondary/5",
    border: "border-brand-secondary/30"
  }
];

export const FLYWHEEL_STEPS: FlywheelStep[] = [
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
];

export const COMPARISON_DATA = [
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
];

export const SERVICE_CATEGORIES = {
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
    // Note: We use a special delimiter '||' here which we will replace with a break in the component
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
};