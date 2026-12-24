export type ResumeLocale = 'en' | 'zh';

export interface RoadmapStop {
  period: string;
  current?: boolean;
  place: string;
  org: string;
  role: string;
  summary?: string;
  bullets?: readonly string[];
}

export const resume = {
  en: {
    name: 'Feifei Rong',
    roleLine: 'AI Engineer · Shanghai',
    headline: 'Python · Agent Workflows · Multimodal · Retrieval',
    contact: 'feifei.rong2@gmail.com',
    linkedin: 'https://www.linkedin.com/in/feifei-rong/',
    github: 'https://github.com/joanna910225',
    paragraphs: [
      'My engineering path started in embedded software and systems testing, moved through an MSc in Robotics at the University of Bristol, and spent nearly four years in London building computer-vision and visual-search systems in Python. After continuing as a remote cross-timezone AI consultant, I now work in Shanghai leading early workflow design and full-lifecycle delivery for node-based AI video production.',
      'Python is my strongest language, paired with TypeScript, Claude Code, and Codex for cross-stack implementation, review, testing, and release validation — including productionizing ComfyUI and media services across RunPod, Replicate, AutoDL, bare metal, AWS, and Alibaba Cloud FC. Outside client delivery, I build and maintain open-source developer tools: Quota Fleet, ComfyUI Housekeeper, and Codex Handoff Skill.'
    ],
    roadmap: [
      {
        period: '2024.12 — Present',
        current: true,
        place: 'Shanghai',
        org: 'Dynampix · 河出图（上海）智能科技',
        role: 'AI Engineer',
        bullets: [
          'Participate across the full delivery lifecycle and lead the initial design of a node-based batch AI video workflow connecting scripting, TTS, avatars, B-roll, captions, and video services.',
          'Maintain the workflow-node library and main platform application; use Claude Code and Codex for task breakdown and implementation while owning review, debugging, testing, integration, and release validation.',
          'Own media-service deployment architecture and productionize ComfyUI workflows across RunPod, Replicate, AutoDL, bare-metal hosts, and AWS (Custom Nodes, model assets, Python/CUDA dependencies, container startup, and runtime efficiency).'
        ]
      },
      {
        period: '2021.11 — 2025.01',
        place: 'Remote',
        org: 'FADEL',
        role: 'AI Consultant · Part-time / Remote',
        bullets: [
          'Following FADEL’s acquisition of Image Data Systems, maintained Python video-retrieval services and multimedia pipelines and integrated researcher-delivered models into Python application PoCs.',
          'Built and maintained e-commerce image and video crawlers feeding an enterprise media platform, collaborating in English across time zones with R&D colleagues in Beirut and France.'
        ]
      },
      {
        period: '2018.01 — 2021.10',
        place: 'London, UK',
        org: 'Image Data Systems (UK) Ltd',
        role: 'AI Engineer',
        bullets: [
          'Integrated facial recognition, pose estimation, and image clustering into a Python visual-search platform alongside a computer-vision advisor, joining customer discovery for enterprise image and video search.',
          'Built Flask APIs and hand-coded HTML / JavaScript interfaces for vector-backed semantic-search demos, deploying the Python services as Dockerized microservices.'
        ]
      },
      {
        period: '2016 — 2017',
        place: 'Bristol, UK',
        org: 'University of Bristol',
        role: 'MSc, Robotics',
        summary: 'Graduate study in robotics, perception, and intelligent systems — connecting earlier embedded hardware experience with visual retrieval engineering in London.'
      },
      {
        period: '2009 — 2016',
        place: 'Earlier Foundation',
        org: 'Early Engineering Roles & Degrees',
        role: 'Systems Testing · Embedded Software · BEng & PGDip',
        bullets: [
          'ChinaSoft International · Software Test Engineer — IoT / networking performance testing and Linux troubleshooting',
          'Zhejiang Yizhou Electronic Technology · Embedded Software Engineer — educational robotics prototyping',
          'University of Southampton · Postgraduate Diploma, Computer Software Engineering (2013 – 2014)',
          'Institute of Technology, Tallaght · BEng, Electrical & Electronics Engineering (2012 – 2013) · Nanjing University of Technology · BEng, Electronic Information Engineering (2009 – 2013)'
        ]
      }
    ] as readonly RoadmapStop[],
    skills: [
      ['AI Coding & Delivery', 'Claude Code · Codex · task breakdown · context organization · code review · debugging · testing · integration · release validation'],
      ['Workflow & Integration', 'REST APIs · model APIs · third-party services · workflow nodes · dependency-driven orchestration (DAG) · file and media processing'],
      ['Python, Search & UI', 'Python · Flask · vector retrieval · semantic search · crawlers · FFmpeg · hand-coded HTML / JavaScript search demos'],
      ['Cloud & GPU Runtime', 'Docker / Cog · ComfyUI · Custom Nodes · RunPod · Replicate · AutoDL · AWS · Alibaba Cloud FC / OSS'],
      ['Open-Source Tooling', 'Quota Fleet · ComfyUI Housekeeper · Codex Handoff Skill · Orca plugins · Playwright browser E2E · GitHub Actions CI · TypeScript']
    ]
  },
  zh: {
    name: '戎菲菲',
    roleLine: 'AI 工程师 · 上海',
    headline: 'Python · Agent 工作流 · 多模态 · 检索',
    contact: 'feifei.rong2@gmail.com',
    linkedin: 'https://www.linkedin.com/in/feifei-rong/',
    github: 'https://github.com/joanna910225',
    paragraphs: [
      '我的工程经历从嵌入式软件与系统测试起步，在布里斯托大学完成机器人学硕士（MSc Robotics）后，留在伦敦全职从事计算机视觉与检索平台的工程落地；其后跨时区担任远程 AI 顾问，目前在上海全流程参与节点式 AI 视频工作流交付，并主导前期工作流方案设计。',
      'Python 是我最熟练的主语言，日常结合 TypeScript、Claude Code 与 Codex 推进跨栈交付，负责任务拆解、审查调试、测试验证，以及将媒体服务和 ComfyUI 工作流稳定部署到 RunPod、Replicate、AutoDL、裸机、AWS 与阿里云 FC。业务之外，我持续开发并维护 Quota Fleet、ComfyUI Housekeeper 与 Codex Handoff Skill 等开源工具（配套 Playwright E2E 与 GitHub Actions CI）。'
    ],
    roadmap: [
      {
        period: '2024.12 — 至今',
        current: true,
        place: '上海',
        org: '河出图（上海）智能科技有限公司（Dynampix）',
        role: 'AI 工程师',
        bullets: [
          '全流程参与节点式 AI 视频工作流交付并主导前期方案设计，将文案、TTS、数字人、B-roll、字幕和视频服务拆分为可组合节点。',
          '维护工作流节点库与平台主应用；使用 Claude Code / Codex 做任务拆解、上下文组织与实现，负责审查、调试、测试、集成和上线验证。',
          '负责媒体处理服务部署架构选型，并将同一套 ComfyUI 工作流适配至 RunPod、Replicate、AutoDL、裸机和 AWS，解决平台入口、Custom Nodes、模型资产、Python / CUDA 依赖与容器启动效率问题。'
        ]
      },
      {
        period: '2021.11 — 2025.01',
        place: '远程 · 跨时区',
        org: 'FADEL',
        role: 'AI 项目顾问 · 兼职 / 远程',
        bullets: [
          'FADEL 收购 Image Data Systems 后，继续维护 Python 视频检索服务和多媒体数据管道，并将研究员交付的定制模型接入 Python 应用 PoC。',
          '开发维护电商图片 / 视频采集爬虫并接入企业媒资平台；日常使用英语与贝鲁特及法国研发团队跨时区协作。'
        ]
      },
      {
        period: '2018.01 — 2021.10',
        place: '伦敦',
        org: 'Image Data Systems (UK) Ltd',
        role: 'AI 工程师',
        bullets: [
          '与计算机视觉顾问合作，将人脸识别、姿态估计和图像聚类接入 Python 视觉检索平台，并参与企业客户拜访与需求梳理。',
          '使用 Flask 与手写 HTML / JavaScript 搭建基于向量检索的语义搜索 Demo，将相关 Python 服务以 Docker 微服务方式部署。'
        ]
      },
      {
        period: '2016 — 2017',
        place: '布里斯托',
        org: '布里斯托大学（University of Bristol）',
        role: 'MSc Robotics · 机器人学硕士',
        summary: '系统学习机器人学、感知与智能系统，把早期嵌入式硬件背景衔接至此后在伦敦的计算机视觉与检索工程实践。'
      },
      {
        period: '2009 — 2016',
        place: '早期起点与学历',
        org: '早期工程经历与学位',
        role: '软件测试 · 嵌入式开发 · 本科及研究生文凭',
        bullets: [
          '中软国际 · 软件测试工程师（IoT / 网络产品性能测试与 Linux 问题定位）',
          '浙江一舟电子科技 · 嵌入式软件工程师（教育机器人原型开发）',
          '南安普顿大学 · Postgraduate Diploma, Computer Software Engineering（2013 – 2014）',
          '塔拉赫理工学院 · BEng Electrical & Electronics Engineering（2012 – 2013）｜南京工业大学 · BEng Electronic Information Engineering（2009 – 2013）'
        ]
      }
    ] as readonly RoadmapStop[],
    skills: [
      ['AI Coding 与跨栈交付', 'Claude Code · Codex · 任务拆解 · 上下文组织 · 改动审查 · 调试 · 测试 · 集成与上线验证'],
      ['工作流与服务集成', 'REST API · 模型 API · 第三方服务 · 工作流节点 · 节点式任务编排（DAG）· 文件与媒体处理'],
      ['Python、检索与原型', 'Python · Flask · 向量检索 · 语义搜索 · 爬虫 · FFmpeg · 手写 HTML / JavaScript 语义搜索 Demo'],
      ['多云部署与运行时', 'Docker / Cog · ComfyUI · Custom Nodes · RunPod · Replicate · AutoDL · AWS · 阿里云 FC / OSS'],
      ['开源与开发者工具', 'Quota Fleet · ComfyUI Housekeeper · Codex Handoff Skill · Orca 插件 · Playwright 浏览器 E2E · GitHub Actions CI · TypeScript']
    ]
  }
} as const;
