// Senior technology roles in China. Kept in sync by hand with the returnee
// recruiting list; edit both when a role opens or closes.
export type Locale = "en" | "zh";

/** Where applications are sent. */
export const CAREERS_EMAIL = "collin.liu@sienovo.cn";

type Text = Record<Locale, string>;
type List = Record<Locale, string[]>;

export type Category = "llm" | "embodied" | "infra" | "telecom" | "search" | "engineering" | "cloud";

export const categories: { id: Category; name: Text }[] = [
  { id: "llm", name: { zh: "大模型与算法", en: "LLMs & algorithms" } },
  { id: "embodied", name: { zh: "具身智能", en: "Embodied AI" } },
  { id: "infra", name: { zh: "AI 基础设施与算力", en: "AI infrastructure & compute" } },
  { id: "telecom", name: { zh: "通信 AI", en: "AI for telecom" } },
  { id: "search", name: { zh: "搜索、广告与推荐", en: "Search, ads & recommendation" } },
  { id: "engineering", name: { zh: "AI 工程与评测", en: "AI engineering & testing" } },
  { id: "cloud", name: { zh: "云计算", en: "Cloud computing" } },
];

/**
 * Salary bands are market reference ranges by level, not confirmed offers.
 * The page labels them that way.
 */
export const salaryBands = {
  senior: { zh: "年薪参考 ¥60–100 万", en: "Ref. ¥0.6–1.0M / year" },
  architect: { zh: "年薪参考 ¥80–150 万", en: "Ref. ¥0.8–1.5M / year" },
  chief: { zh: "年薪参考 ¥120–200 万", en: "Ref. ¥1.2–2.0M / year" },
  executive: { zh: "年薪 ¥150 万起，面议", en: "From ¥1.5M / year, negotiable" },
} satisfies Record<string, Text>;

export type CareerJob = {
  slug: string;
  category: Category;
  title: Text;
  experience: Text;
  location: Text;
  salary: Text;
  summary: Text;
  duties: List;
  requirements: List;
  pluses?: List;
};

const NEGOTIABLE: Text = { zh: "面议", en: "Negotiable" };
const exp8: Text = { zh: "硕士 8 年以上", en: "8+ years (master's)" };
const exp8or10: Text = { zh: "硕士 8 年以上 / 本科 10 年以上", en: "8+ yrs (master's) / 10+ yrs (bachelor's)" };
const loc = (zh: string, en: string): Text => ({ zh, en });

export const careerJobs: CareerJob[] = [
  // ── 大模型与算法 ──────────────────────────────────────────────
  {
    slug: "llm-algorithm-expert",
    category: "llm",
    title: { zh: "AI 大模型算法资深专家", en: "Principal LLM Algorithm Expert" },
    experience: exp8or10,
    location: loc("深圳 / 西安 / 上海", "Shenzhen / Xi'an / Shanghai"),
    salary: salaryBands.senior,
    summary: {
      zh: "负责大模型落地应用的算法与训练设计，覆盖视觉、语言理解、自动驾驶、具身智能等方向，并牵头训推提效。",
      en: "Own algorithm and training design for applied large models across vision, language, autonomous driving and embodied AI, and lead training and inference efficiency work.",
    },
    duties: {
      zh: [
        "负责模型结构设计与演进判断，或预训练、后训练的语料配比与训练方法设计",
        "负责模型训推提效，包括剪枝、量化、算子优化与网络效率优化",
      ],
      en: [
        "Model architecture design and roadmap, or pre-/post-training design including data mix and training methods",
        "Training and inference efficiency: pruning, quantization, operator and network optimization",
      ],
    },
    requirements: {
      zh: [
        "计算机、电子、通信、人工智能等相关专业，重点院校本科 10 年以上或研究生 8 年以上工作经验",
        "有大模型相关公司经历，如算力平台、头部互联网企业或自动驾驶公司",
        "在某一应用方向或训推性能方面有成熟经验和深刻理解",
      ],
      en: [
        "CS, EE, telecom, AI or related; 10+ years with a bachelor's or 8+ years with a graduate degree from a top university",
        "Experience at a large-model company, such as a compute platform, major internet company or autonomous-driving company",
        "Deep, proven expertise in an application area or in training/inference performance",
      ],
    },
  },
  {
    slug: "applied-llm-algorithm-expert",
    category: "llm",
    title: { zh: "AI 算法资深专家（应用大模型）", en: "Principal AI Algorithm Expert (Applied LLMs)" },
    experience: exp8,
    location: loc("深圳 / 成都 / 长沙 / 上海 / 西安", "Shenzhen / Chengdu / Changsha / Shanghai / Xi'an"),
    salary: salaryBands.senior,
    summary: {
      zh: "负责大模型后训练、精调、RLHF、蒸馏量化等研究与落地，重点面向 AI 编程工具等行业场景。",
      en: "Research and deliver LLM post-training, fine-tuning, RLHF, distillation and quantization, with a focus on AI coding tools and other industry use cases.",
    },
    duties: {
      zh: [
        "负责大模型预训练、后训练、精调与 RLHF 等强化学习方法的研究与应用",
        "开展模型蒸馏、压缩与量化，完成性能评估与调优",
        "组织数据收集、清洗、标注与知识体系建设",
        "与算法、工程团队配合，完成从需求分析到产品落地的全流程",
      ],
      en: [
        "Pre-training, post-training, fine-tuning and RLHF-style reinforcement learning",
        "Distillation, compression and quantization; evaluation and tuning",
        "Data collection, cleaning, labeling and knowledge-base building",
        "Work with algorithm and engineering teams from requirements to shipped product",
      ],
    },
    requirements: {
      zh: [
        "计算机、软件工程、人工智能等相关专业硕士及以上学历（博士优先），8 年以上工作经验",
        "至少 3–5 年 AI/ML 研发经验，有代码生成、自动补全等 AI 编程工具项目经验者优先",
        "熟练掌握 PyTorch 或 TensorFlow，有模型压缩、量化、蒸馏实践",
        "理解编译原理与静态/动态程序分析，有带团队交付经验",
      ],
      en: [
        "Master's or above in CS, software engineering, AI or related (PhD preferred); 8+ years of experience",
        "3–5+ years in AI/ML R&D; AI coding-tool experience (code generation, completion, bug detection) preferred",
        "Strong PyTorch or TensorFlow; hands-on compression, quantization and distillation",
        "Understands compilers and static/dynamic program analysis; has led teams to delivery",
      ],
    },
    pluses: {
      zh: ["国际顶会或期刊论文、发明专利", "AI 编程工具开源项目经验或社区影响力"],
      en: ["Papers at top venues or patents", "Open-source AI coding-tool work or community standing"],
    },
  },
  {
    slug: "domain-llm-algorithm-expert",
    category: "llm",
    title: { zh: "AI 算法资深专家（垂域大模型）", en: "Principal AI Algorithm Expert (Domain LLMs)" },
    experience: exp8,
    location: loc("北京 / 西安 / 深圳 / 上海 / 长沙", "Beijing / Xi'an / Shenzhen / Shanghai / Changsha"),
    salary: salaryBands.senior,
    summary: {
      zh: "负责通信垂域大模型的预训练、微调与后训练，以及 PB 级训练数据体系建设。",
      en: "Pre-train, fine-tune and post-train telecom-domain large models, and build a petabyte-scale training-data pipeline.",
    },
    duties: {
      zh: [
        "负责大规模通信大模型的预训练、微调及参数高效优化，熟悉 MoE 架构与 Megatron、DeepSpeed",
        "探索模型压缩、分布式训练与低资源适配",
        "构建数据采集、清洗、评估、消融归因的全流程数据框架",
        "设计面向通信领域的结构化数据处理流程，沉淀高质量知识库",
      ],
      en: [
        "Pre-train, fine-tune and parameter-efficiently optimize large telecom models (MoE, Megatron, DeepSpeed)",
        "Model compression, distributed training and low-resource adaptation",
        "End-to-end data framework: collection, cleaning, evaluation and ablation",
        "Structured-data pipelines and a high-quality knowledge base for telecom",
      ],
    },
    requirements: {
      zh: [
        "计算机、软件工程、人工智能、数学等相关专业硕士及以上学历（博士优先），8 年以上工作经验",
        "2–5 年以上大模型或预训练模型研发经验，有微调与强化学习后训练实践者优先",
        "熟悉 RLHF、推理模型与 Agentic 模型等后训练技术",
        "具备大规模数据治理与数据策略制定能力",
      ],
      en: [
        "Master's or above in CS, software engineering, AI, math or related (PhD preferred); 8+ years",
        "2–5+ years on large or pre-trained models; fine-tuning and RL post-training preferred",
        "Familiar with RLHF and reasoning/agentic post-training",
        "Large-scale data governance and data strategy",
      ],
    },
    pluses: {
      zh: ["主导或深度参与 NLP、RL 开源项目", "顶级期刊或会议论文、相关专利"],
      en: ["Led or contributed to NLP/RL open-source projects", "Top-venue papers or patents"],
    },
  },
  {
    slug: "llm-chip-codesign-expert",
    category: "llm",
    title: { zh: "AI 大模型算法专家（算法与芯片协同）", en: "LLM Algorithm Expert (Algorithm–Chip Co-design)" },
    experience: { zh: "硕士 8 年以上 / 博士 5 年以上", en: "8+ yrs (master's) / 5+ yrs (PhD)" },
    location: NEGOTIABLE,
    salary: salaryBands.senior,
    summary: {
      zh: "负责大模型算法与芯片的协同设计，让模型结构、训练和推理方案与底层硬件深度匹配。",
      en: "Co-design large-model algorithms with chips so that model architecture, training and inference fit the underlying hardware.",
    },
    duties: {
      zh: [
        "研究大模型算法在自研芯片上的适配与优化",
        "参与模型结构与硬件架构的协同设计与评估",
        "推动算法优化成果在产品中落地",
      ],
      en: [
        "Adapt and optimize large-model algorithms for in-house chips",
        "Co-design and evaluate model and hardware architectures",
        "Ship algorithm optimizations into products",
      ],
    },
    requirements: {
      zh: ["计算机相关专业，硕士 8 年以上或博士 5 年以上工作经验（博士优先）", "有大模型算法研发与优化经验", "发表过大模型相关 AI 顶会论文者优先"],
      en: [
        "CS or related; 8+ years with a master's or 5+ years with a PhD (PhD preferred)",
        "Large-model algorithm R&D and optimization experience",
        "Top-venue LLM papers preferred",
      ],
    },
  },

  // ── 具身智能 ──────────────────────────────────────────────────
  {
    slug: "embodied-ai-chief-architect",
    category: "embodied",
    title: { zh: "具身智能首席架构师", en: "Chief Architect, Embodied AI" },
    experience: { zh: "硕士 10 年以上", en: "10+ years (master's)" },
    location: NEGOTIABLE,
    salary: salaryBands.chief,
    summary: {
      zh: "负责无线与算力 AI 前沿技术的洞察与整体竞争力规划，代表企业参与标准组织与产业生态。",
      en: "Lead technology foresight and competitiveness planning for wireless and AI compute, and represent the company in standards bodies and the wider industry.",
    },
    duties: {
      zh: [
        "洞察前沿技术趋势，输出技术趋势判断与行动建议",
        "负责无线及算力前沿技术领域整体技术竞争力规划",
        "推进标准组织、学术论坛等内外部技术交流与合作项目",
        "提升企业在政府与产业生态中的影响力，支撑战略项目",
      ],
      en: [
        "Track frontier technology trends and turn them into recommendations",
        "Own competitiveness planning for frontier wireless and compute technology",
        "Drive standards, academic and partner collaboration",
        "Raise the company's profile with government and industry; support strategic projects",
      ],
    },
    requirements: {
      zh: [
        "人工智能、计算机、电子工程、数学、通信、物理等相关专业",
        "硕士研究生及以上学历，10 年以上工作经验",
        "在行业某领域做出过杰出贡献，有重要影响力",
      ],
      en: [
        "AI, CS, EE, math, telecom, physics or related",
        "Master's or above with 10+ years of experience",
        "Recognized, outstanding contributions in the field",
      ],
    },
  },
  {
    slug: "embodied-ai-algorithm-expert",
    category: "embodied",
    title: { zh: "具身智能高级算法资深专家", en: "Principal Algorithm Expert, Embodied AI" },
    experience: exp8,
    location: NEGOTIABLE,
    salary: salaryBands.senior,
    summary: {
      zh: "负责人形机器人端到端 VLA 模型、多模态感知、强化学习全身控制与 Sim2Real 数据闭环。",
      en: "Build end-to-end VLA models for humanoid robots, multimodal perception, RL whole-body control and the Sim2Real data loop.",
    },
    duties: {
      zh: [
        "设计面向人形机器人双臂操作与全身运动的端到端 VLA 模型，复现并改进 OpenVLA、pi0 等方法",
        "实现视觉、语言、力觉与触觉等多模态融合，提升长时序任务规划与泛化能力",
        "设计强化学习全身运动控制，研究 RL 与 WBC/MPC 融合",
        "基于 Isaac Lab、Mujoco 构建仿真与数据闭环，缩小 Sim2Real 差距",
      ],
      en: [
        "End-to-end VLA models for humanoid bimanual and whole-body tasks; reproduce and improve OpenVLA, pi0, etc.",
        "Fuse vision, language, force and touch; improve long-horizon planning and generalization",
        "RL whole-body control; RL combined with WBC/MPC",
        "Simulation and data loop on Isaac Lab / Mujoco; close the Sim2Real gap",
      ],
    },
    requirements: {
      zh: [
        "计算机、人工智能、机器人、自动化、控制等相关专业硕士及以上学历（博士优先），8 年以上工作经验",
        "至少 3 年 AI 或机器人算法经验，有具身智能、多模态大模型或人形、四足机器人实战经验",
        "熟悉 Transformer、VLM、SFT/LoRA/RL、PPO/SAC 与 WBC/MPC，熟练使用 PyTorch、C++ 与 ROS2",
      ],
      en: [
        "Master's or above in CS, AI, robotics, automation or control (PhD preferred); 8+ years",
        "3+ years in AI/robotics algorithms; hands-on embodied AI, multimodal models or legged/humanoid robots",
        "Transformer, VLM, SFT/LoRA/RL, PPO/SAC, WBC/MPC; PyTorch, C++, ROS2",
      ],
    },
    pluses: {
      zh: ["复现或改进过 pi0.5、GR00T N1、ALOHA", "CVPR、NeurIPS、CoRL、ICRA 等顶会论文"],
      en: ["Reproduced or improved pi0.5, GR00T N1, ALOHA", "Papers at CVPR, NeurIPS, CoRL, ICRA, etc."],
    },
  },

  // ── AI 基础设施与算力 ────────────────────────────────────────
  {
    slug: "llm-application-system-architect",
    category: "infra",
    title: { zh: "AI 大模型应用资深系统架构师", en: "Principal System Architect, LLM Applications" },
    experience: { zh: "硕士 10 年以上 / 博士 8 年以上", en: "10+ yrs (master's) / 8+ yrs (PhD)" },
    location: loc("上海 / 西安", "Shanghai / Xi'an"),
    salary: salaryBands.architect,
    summary: {
      zh: "负责大模型应用系统的顶层设计与交付，包括边缘轻量化、具身智能与群体智能方案，并面向外部市场输出解决方案。",
      en: "Own top-level design and delivery of LLM application systems, including lightweight edge, embodied and swarm-intelligence solutions, and present them to customers.",
    },
    duties: {
      zh: [
        "负责大模型应用系统方案的顶层设计与交付",
        "负责边缘场景大模型轻量化、具身智能与群体智能方案",
        "研究语言、语音与视觉多模态大模型前沿技术",
        "负责算网融合场景的市场沟通与解决方案创新",
      ],
      en: [
        "Top-level design and delivery of LLM application systems",
        "Lightweight edge LLMs, embodied and swarm-intelligence solutions",
        "Research on language, speech and vision multimodal models",
        "Customer engagement and solution design for compute-network convergence",
      ],
    },
    requirements: {
      zh: [
        "硕士 10 年以上或博士 8 年以上工作经验，有带团队交付能力",
        "精通大模型预训练、精调、知识库与提示工程，熟悉英伟达 AI 全栈软件",
        "精通多模态大模型训练与推理，有视频与雷达点云项目经验",
        "近两年主导或参与过 Qwen 或 DeepSeek 的训练、对齐闭环并上线者优先",
      ],
      en: [
        "10+ years with a master's or 8+ with a PhD; proven team leadership",
        "Expert in LLM pre-training, fine-tuning, RAG and prompting; NVIDIA AI stack",
        "Multimodal training and inference; video and radar point-cloud projects",
        "Shipped Qwen or DeepSeek training/alignment in the last two years preferred",
      ],
    },
    pluses: {
      zh: ["机器人、车联网或自动驾驶行业经验"],
      en: ["Robotics, connected-vehicle or autonomous-driving experience"],
    },
  },
  {
    slug: "ai-infra-architect",
    category: "infra",
    title: { zh: "AI-Infra 资深架构师（智能运维、训推优化）", en: "Principal AI Infra Architect (AIOps, Training & Inference)" },
    experience: exp8,
    location: loc("上海 / 西安", "Shanghai / Xi'an"),
    salary: salaryBands.architect,
    summary: {
      zh: "负责大规模智算云的智能运维平台，以及万卡级集群的训练、推理与分布式存储优化。",
      en: "Own the AIOps platform for a large AI cloud, and training, inference and distributed-storage optimization for 10,000-GPU-class clusters.",
    },
    duties: {
      zh: [
        "对大规模云平台做异常检测、根因定位与故障预测，建设 AIOps 平台",
        "定位训练与推理框架性能瓶颈并给出方案",
        "设计低延迟高性能分布式存储，支持冷热数据自动迁移",
        "参与万卡、十万卡集群的设计与优化",
      ],
      en: [
        "Anomaly detection, root-cause analysis and failure prediction for a large cloud; build AIOps",
        "Find and fix training and inference framework bottlenecks",
        "Low-latency distributed storage with hot/cold tiering",
        "Design and optimize 10k–100k GPU clusters",
      ],
    },
    requirements: {
      zh: [
        "计算机、数学、数据科学等相关专业硕士及以上学历，8 年以上工作经验",
        "精通大模型、RAG 与 Agent 工程，有成功的工程化案例",
        "精通 PyTorch、Megatron、DeepSpeed 之一，以及 vLLM 或 SGLang",
        "精通 NVMe-oF、S3、HDFS 等存储协议调优，有智算云或通算云背景者优先",
      ],
      en: [
        "Master's or above in CS, math, data science or related; 8+ years",
        "Expert in LLMs, RAG and agent engineering with shipped results",
        "PyTorch, Megatron or DeepSpeed; vLLM or SGLang",
        "NVMe-oF, S3, HDFS storage tuning; AI or general cloud background preferred",
      ],
    },
  },
  {
    slug: "compute-architect-risc-v",
    category: "infra",
    title: { zh: "大模型算力资深系统架构师（RISC-V）", en: "Principal Compute Architect (RISC-V)" },
    experience: exp8or10,
    location: loc("长沙 / 南京", "Changsha / Nanjing"),
    salary: salaryBands.architect,
    summary: {
      zh: "负责 RISC-V 平台的虚拟化技术研发与性能优化，支撑大模型算力基础设施。",
      en: "Develop and optimize virtualization on RISC-V platforms for large-model compute infrastructure.",
    },
    duties: {
      zh: ["负责 RISC-V 平台虚拟化架构设计与开发", "分析并优化虚拟化系统性能，解决生产环境问题", "推动虚拟化能力在算力产品中落地"],
      en: [
        "Design and build virtualization on RISC-V",
        "Analyze and optimize virtualization performance; fix production issues",
        "Bring virtualization into compute products",
      ],
    },
    requirements: {
      zh: [
        "硕士 8 年以上或本科 10 年以上工作经验",
        "精通 ARM 或 x86 虚拟化（KVM、QEMU、Cloud Hypervisor），熟悉 Linux 内核与 VMM 开发",
        "了解 RISC-V 架构与 RVA23 规范，有 RISC-V 虚拟化经验者优先",
        "具备 OpenStack、Kata Containers、SPDK、RDMA 等相关开发经验",
      ],
      en: [
        "8+ years with a master's or 10+ with a bachelor's",
        "Expert in ARM/x86 virtualization (KVM, QEMU, Cloud Hypervisor); Linux kernel and VMM",
        "RISC-V and RVA23 knowledge; RISC-V virtualization preferred",
        "OpenStack, Kata Containers, SPDK, RDMA experience",
      ],
    },
    pluses: {
      zh: ["RISC-V 开源项目贡献", "熟悉 perf、ftrace、eBPF 等性能分析工具"],
      en: ["RISC-V open-source contributions", "perf, ftrace, eBPF performance tooling"],
    },
  },
  {
    slug: "compute-architect-networking",
    category: "infra",
    title: { zh: "大模型算力资深系统架构师（网络方向）", en: "Principal Compute Architect (Networking)" },
    experience: exp8or10,
    location: NEGOTIABLE,
    salary: salaryBands.architect,
    summary: {
      zh: "负责网卡与 DPU 的研发和算力网络软硬一体方案，覆盖 GPU/DPU 异构网络与 RDMA 等核心技术。",
      en: "Develop NICs and DPUs and hardware–software solutions for AI compute networks, including GPU/DPU heterogeneous networking and RDMA.",
    },
    duties: {
      zh: [
        "负责网卡、DPU 的技术研发与架构设计，以及智能算力网络整体方案交付",
        "负责与其他厂家网卡、DPU、服务器的技术合作",
        "探索智能算力网络新技术并应用到产品",
      ],
      en: [
        "NIC/DPU R&D and architecture; end-to-end AI compute-network delivery",
        "Technical partnerships with other NIC, DPU and server vendors",
        "Bring new compute-network technology into products",
      ],
    },
    requirements: {
      zh: [
        "硕士 8 年以上或本科 10 年以上工作经验",
        "精通 Linux 嵌入式与内核模块开发",
        "熟悉 virtio、DPDK、vDPA、SR-IOV 与 RDMA（IB、RoCE）",
      ],
      en: [
        "8+ years with a master's or 10+ with a bachelor's",
        "Embedded Linux and kernel-module development",
        "virtio, DPDK, vDPA, SR-IOV and RDMA (InfiniBand, RoCE)",
      ],
    },
    pluses: {
      zh: ["网卡、智能网卡或 DPU 驱动开发与产品设计经验", "网络设备厂商研发经验"],
      en: ["NIC, SmartNIC or DPU driver/product experience", "R&D at a networking-equipment vendor"],
    },
  },

  // ── 通信 AI ──────────────────────────────────────────────────
  {
    slug: "ai-ran-system-architect",
    category: "telecom",
    title: { zh: "AI 通信资深系统架构师", en: "Principal System Architect, AI-RAN" },
    experience: { zh: "8 年以上通信/AI 交叉经验", en: "8+ years in telecom × AI" },
    location: NEGOTIABLE,
    salary: salaryBands.architect,
    summary: {
      zh: "负责 5G/6G 基站产品的 AI 算法研究与产品化，牵头推动 AI-RAN 技术升级。",
      en: "Lead AI algorithm research and productization for 5G/6G base stations and drive the AI-RAN roadmap.",
    },
    duties: {
      zh: [
        "牵头面向无线接入网的 AI 模型方案，推动 AI-RAN 技术升级",
        "推动 AI 算法在无线通信领域的创新研究与产品化",
        "规划中长期技术路线，参与行业标准讨论，输出专利与白皮书",
      ],
      en: [
        "Lead AI model design for the radio access network; drive AI-RAN",
        "Research and productize AI for wireless",
        "Set the long-term roadmap; contribute to standards, patents and white papers",
      ],
    },
    requirements: {
      zh: [
        "人工智能、通信工程、计算机等相关专业硕士或博士",
        "8 年以上通信与 AI 交叉领域经验，有运营商或设备商大规模 RAN 项目 AI 落地案例",
        "精通 PyTorch、TensorFlow 与 vLLM、SGLang，具备 TB 级数据处理能力",
        "能用英文流畅参与国际技术研讨",
      ],
      en: [
        "Master's or PhD in AI, telecom engineering, CS or related",
        "8+ years in telecom × AI with large-scale RAN AI deployments at an operator or vendor",
        "PyTorch, TensorFlow, vLLM, SGLang; TB-scale data processing",
        "Fluent English for international technical discussions",
      ],
    },
  },
  {
    slug: "autonomous-network-expert",
    category: "telecom",
    title: { zh: "网络优化自智资深专家", en: "Principal Expert, Autonomous Network Optimization" },
    experience: exp8,
    location: loc("西安 / 上海", "Xi'an / Shanghai"),
    salary: salaryBands.senior,
    summary: {
      zh: "负责无线网优领域自智网络的规划与落地，用大模型与智能体推动网优从专家规则走向大模型驱动。",
      en: "Plan and deliver autonomous networks for radio optimization, moving from expert rules to LLM- and agent-driven optimization.",
    },
    duties: {
      zh: [
        "基于大模型平台构建自检测、自优化、自治愈的智能体架构",
        "主导网优场景的数据治理、提示工程、知识图谱融合与推理优化",
        "开展竞品技术对标，制定演进路线",
      ],
      en: [
        "Agent architectures for self-detecting, self-optimizing and self-healing networks",
        "Data governance, prompting, knowledge-graph fusion and inference for network optimization",
        "Competitive benchmarking and roadmap",
      ],
    },
    requirements: {
      zh: [
        "计算机、通信、人工智能等相关专业硕士及以上学历，8 年以上工作经验",
        "深入理解 4G/5G 无线网络，有丰富网优实战经验",
        "精通机器学习与深度学习，了解自智网络 L0–L5 分级标准",
      ],
      en: [
        "Master's or above in CS, telecom, AI or related; 8+ years",
        "Deep 4G/5G RAN knowledge and hands-on network optimization",
        "ML/DL expertise; familiar with autonomous-network levels L0–L5",
      ],
    },
  },
  {
    slug: "telecom-structured-llm-architect",
    category: "telecom",
    title: { zh: "通信领域结构化大模型资深架构师", en: "Principal Architect, Structured-Data LLMs for Telecom" },
    experience: { zh: "资深（年限面议）", en: "Senior (years negotiable)" },
    location: NEGOTIABLE,
    salary: salaryBands.architect,
    summary: {
      zh: "负责通信结构化数据大模型的预研、方案设计与端到端落地，构建自智网络智能化应用产品。",
      en: "Research, design and deliver large models for structured telecom data, and build autonomous-network products on them.",
    },
    duties: {
      zh: [
        "负责结构化数据大模型的算法预研、方案设计与关键模块开发",
        "构建自智网络智能化应用产品并完成端到端验证",
        "培养领域技术人才，对外发声形成影响力",
      ],
      en: [
        "Algorithm research, design and key modules for structured-data LLMs",
        "Build and validate autonomous-network products end to end",
        "Grow domain talent and represent the team externally",
      ],
    },
    requirements: {
      zh: [
        "计算机、电子信息、通信工程、人工智能等相关专业硕士及以上学历",
        "熟悉通信信令、网络流量、协议栈等结构化数据及其在网优中的应用",
        "有从算法研究到端到端产品落地的完整项目经验",
      ],
      en: [
        "Master's or above in CS, electronics, telecom, AI or related",
        "Knows signaling, traffic and protocol-stack data and their use in network optimization",
        "Taken algorithms from research to shipped product",
      ],
    },
    pluses: {
      zh: ["熟悉自智网络或 SON 框架", "通信行业领军企业或科研机构工作经历"],
      en: ["Autonomous network or SON frameworks", "Experience at a leading telecom company or research institute"],
    },
  },

  // ── 搜广推 ──────────────────────────────────────────────────
  {
    slug: "search-ads-rec-algorithm-expert",
    category: "search",
    title: { zh: "搜广推算法资深专家", en: "Principal Algorithm Expert, Search/Ads/Recommendation" },
    experience: exp8or10,
    location: loc("深圳 / 西安 / 上海", "Shenzhen / Xi'an / Shanghai"),
    salary: salaryBands.senior,
    summary: {
      zh: "负责搜广推商业算法与模型架构演进，以及大模型数据整理与向量化框架设计。",
      en: "Own commercial search/ads/recommendation algorithms and model roadmap, plus data preparation and vectorization for large models.",
    },
    duties: {
      zh: ["负责搜广推商业算法设计与模型架构演进判断", "负责大模型数据整理、数据库与向量化的整体框架设计"],
      en: ["Search/ads/rec algorithm design and model architecture roadmap", "Overall framework for LLM data preparation, databases and vectorization"],
    },
    requirements: {
      zh: [
        "相关专业重点院校本科 10 年以上或研究生 8 年以上工作经验",
        "有头部互联网企业搜广推与数据处理工程经验",
        "对搜广推及背后的数据整理、向量化有深刻理解",
      ],
      en: [
        "10+ years with a bachelor's or 8+ with a graduate degree from a top university",
        "Search/ads/rec and data engineering at a major internet company",
        "Deep understanding of the data and vectorization behind search/ads/rec",
      ],
    },
  },
  {
    slug: "search-ads-rec-software-architect",
    category: "search",
    title: { zh: "搜广推软件资深架构师", en: "Principal Software Architect, Search/Ads/Recommendation" },
    experience: exp8or10,
    location: loc("西安 / 上海", "Xi'an / Shanghai"),
    salary: salaryBands.architect,
    summary: {
      zh: "负责高可用、可扩展的搜广推引擎，并推动算法部署与芯片、硬件的深度融合优化。",
      en: "Build a highly available, scalable search/ads/rec engine and co-optimize algorithm deployment with chips and hardware.",
    },
    duties: {
      zh: [
        "设计实现高可靠、高可用、高扩展的搜广推引擎系统",
        "推动搜广推算法部署与芯片、硬件的深度融合优化，指导芯片前端设计",
        "跨职能沟通，形成横向影响力",
      ],
      en: [
        "Design and build a reliable, available, scalable search/ads/rec engine",
        "Co-optimize algorithm deployment with chips and hardware; guide chip front-end design",
        "Cross-functional influence",
      ],
    },
    requirements: {
      zh: [
        "相关专业重点院校本科 10 年以上或研究生 8 年以上工作经验",
        "有头部互联网企业或大模型公司工作经验",
        "熟悉昇腾或 NVIDIA GPU 的使用与调优，熟悉搜广推技术",
      ],
      en: [
        "10+ years with a bachelor's or 8+ with a graduate degree from a top university",
        "Experience at a major internet or large-model company",
        "Ascend or NVIDIA GPU tuning; search/ads/rec systems",
      ],
    },
  },

  // ── AI 工程与评测 ────────────────────────────────────────────
  {
    slug: "ai-application-dev-expert",
    category: "engineering",
    title: { zh: "AI 应用开发资深专家", en: "Principal AI Application Engineer" },
    experience: exp8,
    location: loc("西安 / 上海", "Xi'an / Shanghai"),
    salary: salaryBands.senior,
    summary: {
      zh: "负责多模态交互产品的核心架构与工程落地，攻克端侧与边缘侧部署，并建设智能体与低代码平台。",
      en: "Own architecture and delivery of multimodal interactive products, solve on-device and edge deployment, and build agent and low-code platforms.",
    },
    duties: {
      zh: [
        "主导语音、视觉、文本多模态融合产品的系统架构与规模化部署",
        "解决模型轻量化、低资源推理与端云协同等工程难题",
        "研发智能体调度、RAG、意图识别与多轮对话等核心组件",
        "设计支持工作流编排与 MCP 协议的低代码工具链",
      ],
      en: [
        "Architecture and scale-out of speech/vision/text multimodal products",
        "Model slimming, low-resource inference and device–cloud collaboration",
        "Agent orchestration, RAG, intent detection and multi-turn dialogue components",
        "Low-code workflow tooling with MCP support",
      ],
    },
    requirements: {
      zh: [
        "计算机或人工智能相关专业硕士及以上学历，8 年以上工作经验",
        "5 年以上后端或全栈开发经验，精通 Python，有分布式系统架构经验",
        "2 年以上 AI/ML 项目落地经验，深入理解 LangChain、LangGraph 等框架",
      ],
      en: [
        "Master's or above in CS or AI; 8+ years",
        "5+ years backend/full-stack; expert Python; distributed-systems architecture",
        "2+ years shipping AI/ML; deep knowledge of LangChain, LangGraph, etc.",
      ],
    },
    pluses: {
      zh: ["开源项目、专利或论文", "边缘或混合云环境下的大模型部署优化经验"],
      en: ["Open-source, patents or papers", "LLM deployment on edge or hybrid cloud"],
    },
  },
  {
    slug: "ai-software-engineering-expert",
    category: "engineering",
    title: { zh: "智能软件开发资深专家（AI 全流程赋能）", en: "Principal Engineer, AI-Driven Software Delivery" },
    experience: { zh: "本科 8 年以上", en: "8+ years (bachelor's)" },
    location: loc("西安 / 北京", "Xi'an / Beijing"),
    salary: salaryBands.senior,
    summary: {
      zh: "用大模型打通从需求、编码、测试到上线的软件交付全流程自动化。",
      en: "Use LLMs to automate the full software delivery cycle, from requirements and coding to testing and release.",
    },
    duties: {
      zh: [
        "用大模型分析需求，自动生成用户故事、验收标准与技术设计文档",
        "深度使用 AI 编程工具完成核心逻辑生成、重构与优化",
        "用大模型自动生成单元、集成与端到端测试，并做缺陷智能定位",
        "将大模型能力集成进 CI/CD，实现从需求到上线的自动化闭环",
      ],
      en: [
        "Use LLMs to turn requirements into user stories, acceptance criteria and design docs",
        "AI-assisted generation, refactoring and optimization of core logic",
        "LLM-generated unit, integration and E2E tests; AI defect localization",
        "LLMs inside CI/CD for an automated path from requirement to release",
      ],
    },
    requirements: {
      zh: [
        "计算机科学、软件工程等相关专业本科及以上学历，8 年以上工作经验",
        "3 年以上全栈开发经验，熟练掌握两种以上主流语言",
        "精通 CI/CD 工具链（Git、Jenkins、Docker、Kubernetes）",
        "深入理解大模型，有丰富的 LLM API 应用经验",
      ],
      en: [
        "Bachelor's or above in CS or software engineering; 8+ years",
        "3+ years full-stack; fluent in two or more mainstream languages",
        "CI/CD expertise (Git, Jenkins, Docker, Kubernetes)",
        "Deep LLM understanding and extensive LLM API work",
      ],
    },
  },
  {
    slug: "aiops-expert",
    category: "engineering",
    title: { zh: "AIOps 资深专家", en: "Principal AIOps Expert" },
    experience: exp8,
    location: loc("西安 / 上海 / 深圳", "Xi'an / Shanghai / Shenzhen"),
    salary: salaryBands.senior,
    summary: {
      zh: "负责以智能体为核心的自主运维体系，实现故障发现、诊断、修复与验证的全流程闭环。",
      en: "Build an agent-centric autonomous operations system that closes the loop on detection, diagnosis, repair and verification.",
    },
    duties: {
      zh: [
        "设计并落地“平台工程 + AgentOps”一体化运维架构",
        "构建智能体的开发、部署、监控、迭代与版本控制机制",
        "设计多智能体协同的“数字运维团队”",
        "探索 AI 在 6G 网络与智能运维场景中的应用",
      ],
      en: [
        "Design and deliver a platform-engineering + AgentOps operations architecture",
        "Agent lifecycle: build, deploy, monitor, iterate and version",
        "Multi-agent “digital operations team”",
        "AI for 6G networks and intelligent operations",
      ],
    },
    requirements: {
      zh: [
        "计算机、通信、人工智能等相关专业硕士及以上学历，8 年以上大型系统架构或智能运维平台建设经验",
        "精通大模型部署、推理优化与 RAG 架构，熟悉 MCP 与 A2A 协议",
        "熟悉 Kubernetes、Docker、Service Mesh 等云原生技术栈",
        "具备日志分析、告警根因分析与拓扑管理等 AIOps 建模能力",
      ],
      en: [
        "Master's or above in CS, telecom, AI or related; 8+ years in large-system architecture or AIOps platforms",
        "LLM deployment, inference optimization and RAG; MCP and A2A",
        "Cloud-native stack: Kubernetes, Docker, service mesh",
        "AIOps modeling: log analysis, alert RCA, topology",
      ],
    },
  },
  {
    slug: "ai-testing-optimization-expert",
    category: "engineering",
    title: { zh: "AI 测试与系统优化架构资深专家", en: "Principal Architect, AI Benchmarking & Optimization" },
    experience: exp8,
    location: loc("上海", "Shanghai"),
    salary: salaryBands.senior,
    summary: {
      zh: "负责从应用、框架到算子的全栈 AI 性能评测体系，并牵头框架与算子级优化。",
      en: "Own full-stack AI performance benchmarking from application to framework to operator, and lead framework- and operator-level optimization.",
    },
    duties: {
      zh: [
        "设计通用推理、大模型推理与训练场景的评测框架和标准",
        "定位框架、算子或硬件层的性能瓶颈，牵头优化",
        "建设集成 CI 的自动化测试与性能分析流水线",
        "与硬件厂商和业务方协作，推动优化方案落地",
      ],
      en: [
        "Benchmark frameworks and standards for inference, LLM inference and training",
        "Find bottlenecks at framework, operator or hardware level and lead fixes",
        "CI-integrated automated testing and performance pipelines",
        "Work with hardware vendors and product teams to ship optimizations",
      ],
    },
    requirements: {
      zh: [
        "计算机、人工智能、软件工程等相关专业硕士及以上学历，8 年以上工作经验",
        "5 年以上 AI 系统开发、性能优化或基准测试经验",
        "精通 Python/C++，熟悉 CUDA 与算子开发优化",
      ],
      en: [
        "Master's or above in CS, AI or software engineering; 8+ years",
        "5+ years in AI systems, performance optimization or benchmarking",
        "Expert Python/C++; CUDA and operator optimization",
      ],
    },
    pluses: {
      zh: ["深度使用过 MLPerf 等基准测试工具，或自研过测试平台"],
      en: ["Deep MLPerf use or a self-built benchmarking platform"],
    },
  },

  // ── 云计算 ──────────────────────────────────────────────────
  {
    slug: "senior-cloud-architect",
    category: "cloud",
    title: { zh: "资深云架构专家", en: "Senior Cloud Architect / Head of Cloud" },
    experience: { zh: "20 年以上", en: "20+ years" },
    location: { zh: "中国大陆（城市面议）", en: "Mainland China (city negotiable)" },
    salary: salaryBands.executive,
    summary: {
      zh: "招募一位在海外有长期云计算从业经历的资深专家，主导企业云平台的整体架构与全球化部署，并组建、带领云平台团队。",
      en: "A senior expert with a long cloud career overseas, to own the company's cloud architecture and global deployment and to build and lead its cloud platform team.",
    },
    duties: {
      zh: [
        "负责企业云平台的整体架构规划与技术路线，包括多云与混合云方案",
        "主导海外区域云基础设施建设与全球化部署",
        "组建并带领云平台与 SRE 团队，建立稳定性、安全与成本治理体系",
        "参与重大客户项目与核心技术方案评审，对接主流云厂商",
      ],
      en: [
        "Own the cloud platform architecture and technical roadmap, including multi-cloud and hybrid-cloud designs",
        "Lead the build-out of cloud infrastructure in overseas regions and global deployment",
        "Build and lead the cloud platform and SRE teams; set up reliability, security and cost governance",
        "Review designs for major customer projects and work with the major cloud providers",
      ],
    },
    requirements: {
      zh: [
        "20 年以上 IT 或云计算行业工作经验，其中 10 年以上云平台或大规模分布式系统经验",
        "有海外留学或海外工作经历，愿意回国或长期在国内工作",
        "曾在海外知名云厂商或互联网企业担任资深技术岗位，如首席架构师、技术总监",
        "深入掌握至少一家主流公有云（AWS、Google Cloud、Azure）的架构与运维体系",
        "中英文均可作为工作语言",
      ],
      en: [
        "20+ years in IT or cloud computing, including 10+ years on cloud platforms or large-scale distributed systems",
        "Studied or worked overseas, and willing to relocate to or work long-term in China",
        "Senior technical roles (e.g. principal architect, engineering director) at a well-known cloud provider or internet company overseas",
        "Deep knowledge of the architecture and operations of at least one major public cloud (AWS, Google Cloud, Azure)",
        "Works fluently in both Chinese and English",
      ],
    },
    pluses: {
      zh: ["有从零搭建云平台或大型基础设施团队的经历", "熟悉 AI 训练与推理的算力基础设施", "了解国内与海外的数据合规要求"],
      en: [
        "Has built a cloud platform or large infrastructure team from scratch",
        "Familiar with compute infrastructure for AI training and inference",
        "Understands data-compliance requirements in China and overseas",
      ],
    },
  },
];

export function applyMailto(locale: Locale, job?: CareerJob) {
  const zh = locale === "zh";
  const subject = job
    ? zh ? `应聘：${job.title.zh} — 姓名` : `Application: ${job.title.en} — Your name`
    : zh ? "简历投递 — 姓名 — 意向方向" : "Résumé — Your name — Area of interest";
  const body = (zh
    ? [
        job ? `应聘岗位：${job.title.zh}` : "意向方向：",
        "姓名：",
        "目前所在城市 / 国家：",
        "行业工作年限：",
        "目前公司与职位：",
        "海外学习 / 工作经历：",
        "联系方式（手机 / 微信 / 邮箱）：",
        "",
        "请附上简历（PDF 或 Word）。",
      ]
    : [
        job ? `Position: ${job.title.en}` : "Areas of interest:",
        "Name:",
        "Current city / country:",
        "Years in the industry:",
        "Current company and title:",
        "Overseas study / work experience:",
        "Phone / WeChat / email:",
        "",
        "Please attach your résumé (PDF or Word).",
      ]
  ).join("\n");
  return `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
