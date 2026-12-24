export type ResumeLocale = 'en' | 'zh';

export interface RoadmapStop {
  from: string;
  to: string;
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
    headline: 'AI Engineer · Python · Agent Workflows · Multimodal · Retrieval',
    contact: 'feifei.rong2@gmail.com',
    linkedin: 'https://www.linkedin.com/in/feifei-rong/',
    github: 'https://github.com/joanna910225',
    lead: 'An engineering path from embedded software and testing, through Robotics in Bristol and visual retrieval in London, to multimodal and Agent workflow delivery in Shanghai. Python is my strongest language, and I am comfortable owning features end-to-end in small international teams — from early requirements and architecture through implementation, testing, deployment, and launch.',
    focus: [
      {
        index: '01',
        title: 'Node-Based AI Video',
        body: 'Lead early workflow design across scripting, TTS, avatars, B-roll, captions, and composition while shipping the node library and main platform app.'
      },
      {
        index: '02',
        title: 'Cross-Cloud Runtime & Retrieval',
        body: 'Design media-service deployment architectures and run Python retrieval services plus ComfyUI pipelines across RunPod, Replicate, AutoDL, bare metal, AWS, and Alibaba Cloud FC.'
      },
      {
        index: '03',
        title: 'Open-Source Workflow Tooling',
        body: 'Build and maintain Quota Fleet, ComfyUI Housekeeper, and Codex Handoff Skill with Playwright browser E2E tests and GitHub Actions CI.'
      }
    ],
    roadmap: [
      {
        from: '2024.12',
        to: 'Present',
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
        from: '2021.11',
        to: '2025.01',
        place: 'Remote',
        org: 'FADEL',
        role: 'AI Consultant · Part-time / Remote',
        bullets: [
          'Following FADEL’s acquisition of Image Data Systems, maintained Python video-retrieval services and multimedia pipelines and integrated researcher-delivered models into Python application PoCs.',
          'Built and maintained e-commerce image and video crawlers feeding an enterprise media platform, collaborating in English across time zones with R&D colleagues in Beirut and France.'
        ]
      },
      {
        from: '2018.01',
        to: '2021.10',
        place: 'London, UK',
        org: 'Image Data Systems (UK) Ltd',
        role: 'AI Engineer',
        bullets: [
          'Integrated facial recognition, pose estimation, and image clustering into a Python visual-search platform alongside a computer-vision advisor, joining customer discovery for enterprise image and video search.',
          'Built Flask APIs and hand-coded HTML / JavaScript interfaces for vector-backed semantic-search demos, deploying the Python services as Dockerized microservices.'
        ]
      },
      {
        from: '2016',
        to: '2017',
        place: 'Bristol, UK',
        org: 'University of Bristol',
        role: 'MSc, Robotics',
        summary: 'Graduate study in robotics, perception, and intelligent systems — bridging earlier embedded hardware work with visual retrieval engineering in London.'
      },
      {
        from: '2009',
        to: '2016',
        place: 'Earlier Foundation',
        org: 'Embedded Software · Systems Testing · Engineering Degrees',
        role: 'Early Career & Undergraduate / Postgraduate Study',
        bullets: [
          'ChinaSoft International · Software Test Engineer — IoT / networking performance testing and Linux troubleshooting',
          'Zhejiang Yizhou Electronic Technology · Embedded Software Engineer — educational robotics prototyping',
          'University of Southampton · Postgraduate Diploma, Computer Software Engineering (2013 - 2014)',
          'Institute of Technology, Tallaght · BEng, Electrical & Electronics Engineering (2012 - 2013)',
          'Nanjing University of Technology · BEng, Electronic Information Engineering (2009 - 2013)'
        ]
      }
    ] as readonly RoadmapStop[],
    skills: [
      ['AI Coding & Cross-Stack Delivery', 'Claude Code · Codex · task breakdown · context organization · review · debugging · testing · integration · release validation'],
      ['Workflow & Service Integration', 'REST APIs · model APIs · third-party services · workflow nodes · dependency-driven orchestration (DAG) · file and media processing'],
      ['Python & Search', 'Python · Flask · vector retrieval · semantic search · crawlers · FFmpeg'],
      ['Deployment & Runtime', 'Docker / Cog · ComfyUI · Custom Nodes · RunPod · Replicate · AutoDL · AWS · Alibaba Cloud FC / OSS'],
      ['Open-Source & Developer Tooling', 'Quota Fleet · ComfyUI Housekeeper · Codex Handoff Skill · Orca plugins · Playwright browser E2E · GitHub Actions CI · TypeScript'],
      ['Frontend Prototyping', 'Hand-coded HTML / JavaScript interfaces for semantic-search demos']
    ]
  },
  zh: {
    name: '戎菲菲',
    headline: 'AI 工程师 · Python · Agent 工作流 · 多模态 · 检索',
    contact: 'feifei.rong2@gmail.com',
    linkedin: 'https://www.linkedin.com/in/feifei-rong/',
    github: 'https://github.com/joanna910225',
    lead: '一条从嵌入式与软件测试出发，经过布里斯托机器人学与伦敦视觉检索，到上海多模态与 Agent 工作流交付的工程路径。Python 是我最熟练的主语言；习惯在职责边界较宽的小型国际化团队里，从业务需求与前期方案设计一路推进到实现、测试、部署和上线。',
    focus: [
      {
        index: '01',
        title: '节点式 AI 视频管线',
        body: '主导前期工作流拆解（文案、TTS、数字人、B-roll、字幕与合成），全流程参与平台主应用与节点库交付。'
      },
      {
        index: '02',
        title: '跨云运行时与视觉检索',
        body: '负责媒体处理服务部署架构选型，把 Python 向量检索与 ComfyUI 工作流稳定运行在 RunPod、Replicate、AutoDL、裸机、AWS 与阿里云 FC。'
      },
      {
        index: '03',
        title: '开源工作流与开发者工具',
        body: '持续开发维护 Quota Fleet、ComfyUI Housekeeper 与 Codex Handoff Skill，配套 Playwright 浏览器 E2E 测试与 GitHub Actions CI。'
      }
    ],
    roadmap: [
      {
        from: '2024.12',
        to: '至今',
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
        from: '2021.11',
        to: '2025.01',
        place: '远程 · 跨时区',
        org: 'FADEL',
        role: 'AI 项目顾问 · 兼职 / 远程',
        bullets: [
          'FADEL 收购 Image Data Systems 后，继续维护 Python 视频检索服务和多媒体数据管道，并将研究员交付的定制模型接入 Python 应用 PoC。',
          '开发维护电商图片 / 视频采集爬虫并接入企业媒资平台；日常使用英语与贝鲁特及法国研发团队跨时区协作。'
        ]
      },
      {
        from: '2018.01',
        to: '2021.10',
        place: '伦敦',
        org: 'Image Data Systems (UK) Ltd',
        role: 'AI 工程师',
        bullets: [
          '与计算机视觉顾问合作，将人脸识别、姿态估计和图像聚类接入 Python 视觉检索平台，并参与企业客户拜访与需求梳理。',
          '使用 Flask 与手写 HTML / JavaScript 搭建基于向量检索的语义搜索 Demo，将相关 Python 服务以 Docker 微服务方式部署。'
        ]
      },
      {
        from: '2016',
        to: '2017',
        place: '布里斯托',
        org: '布里斯托大学（University of Bristol）',
        role: 'MSc Robotics · 机器人学硕士',
        summary: '系统学习机器人学、感知与智能系统，把早期嵌入式硬件背景连接到此后在伦敦的计算机视觉与检索工程实践。'
      },
      {
        from: '2009',
        to: '2016',
        place: '早期起点与学历',
        org: '嵌入式开发 · 系统测试 · 工程学位',
        role: '早期工作与本科 / 研究生文凭阶段',
        bullets: [
          '中软国际 · 软件测试工程师（IoT / 网络产品性能测试与 Linux 问题定位）',
          '浙江一舟电子科技 · 嵌入式软件工程师（教育机器人原型开发）',
          '南安普顿大学 · Postgraduate Diploma, Computer Software Engineering（2013 - 2014）',
          '塔拉赫理工学院 · BEng Electrical & Electronics Engineering（2012 - 2013）',
          '南京工业大学 · BEng Electronic Information Engineering（2009 - 2013）'
        ]
      }
    ] as readonly RoadmapStop[],
    skills: [
      ['AI Coding 与跨栈交付', 'Claude Code · Codex · 任务拆解 · 上下文组织 · 改动审查 · 调试 · 测试 · 集成与上线验证'],
      ['工作流与服务集成', 'REST API · 模型 API · 第三方服务 · 工作流节点 · 节点式任务编排（DAG）· 文件与媒体处理'],
      ['Python 与检索', 'Python · Flask · 向量检索 · 语义搜索 · 爬虫 · FFmpeg'],
      ['部署与运行', 'Docker / Cog · ComfyUI · Custom Nodes · RunPod · Replicate · AutoDL · AWS · 阿里云 FC / OSS'],
      ['开源与开发者工具', 'Quota Fleet · ComfyUI Housekeeper · Codex Handoff Skill · Orca 插件 · Playwright 浏览器 E2E · GitHub Actions CI · TypeScript'],
      ['前端原型', '手写 HTML / JavaScript 语义搜索 Demo']
    ]
  }
} as const;
