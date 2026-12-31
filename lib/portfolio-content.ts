export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  evidence: string;
  tech: string[];
  repo?: string;
  liveUrl?: string;
  featured?: boolean;
  demo?: { src: string; poster?: string; label: string };
  postUrl?: string;
  embedUrl?: string;
  image?: { src: string; alt: string };
};
const github = (repo: string) => `https://github.com/hiteshsuthar018/${repo}`;

export const profile = {
  name: 'Hitesh Suthar',
  role: 'Associate Software Developer',
  location: 'Udaipur, India',
  company: 'Kadel Labs',
  email: 'hiteshsuthar1520@gmail.com',
  github: github(''),
  linkedin: 'https://www.linkedin.com/in/hitesh-suthar-09302526b/',
  summary: 'I build full-stack applications and backend systems, with a focus on reliable agentic AI. Currently working on AI orchestration, API integrations and event-driven processing at Kadel Labs.',
};

export const projects: PortfolioProject[] = [
  {
    slug: 'novarch',
    title: 'Novarch',
    category: 'Multi-agent systems',
    year: '2026',
    description: 'A virtual company with nine role-specific AI agents, from market research and strategy to engineering and quality review. A local 3D office makes each agent’s work visible.',
    evidence: 'Strands Graph and Swarm orchestration, PostgreSQL checkpoints, a Redis task queue, MCP-based QA, and explicit human approval for external actions. Local MVP, not a live autonomous business.',
    tech: ['Python', 'Strands Agents', 'Next.js', 'PostgreSQL', 'Redis', 'MCP', 'Three.js'],
    repo: github('Novarch'),
    featured: true,
    postUrl: 'https://www.linkedin.com/posts/hitesh-suthar-09302526b_aiagents-strandsagents-buildinpublic-ugcPost-7543747509488082947-ucAv/',
    embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7543747509488082947?compact=1',
    demo: { src: '/media/novarch-example.mp4', poster: '/media/novarch-example.jpg', label: 'Optional example-product walkthrough, captured from the calculator UI' },
  },
  {
    slug: 'repolens',
    title: 'RepoLens',
    category: 'AI developer tools',
    year: '2026',
    description: 'Read-only codebase Q&A with exact, independently verified file and line citations. Returns insufficient evidence rather than inventing an answer.',
    evidence: 'Bounded retrieval, a shared citation validator, optional Strands/MCP integration and a reproducible offline demo. AI-assisted portfolio project.',
    tech: ['Python', 'FastAPI', 'MCP', 'Strands Agents'],
    repo: github('RepoLens'),
    featured: true,
  },
  {
    slug: 'projectidx',
    title: 'ProjectIDX',
    category: 'Full-stack engineering',
    year: '2025',
    description: 'Collaborative cloud development environment with template-based projects, real-time project and file editing, and an integrated terminal.',
    evidence: 'Socket.IO collaboration and Docker-powered terminals using xterm.js, with separate frontend and backend repositories.',
    tech: ['React', 'Node.js', 'Docker', 'Socket.IO', 'xterm.js'],
    repo: github('ProjectIDX'),
    featured: true,
  },
  {
    slug: 'intentbench',
    title: 'IntentBench for Solana',
    category: 'Agent evaluation',
    year: '2026',
    description: 'An offline benchmark for comparing declared payment intent with unsigned Solana transactions. Explores why runtime validity is not the same as intent agreement.',
    evidence: '24 labeled synthetic cases and local runtime simulation. Narrow research prototype, not a wallet, security audit or trading tool. AI-assisted.',
    tech: ['Python', 'Solana', 'Solders', 'LiteSVM'],
    repo: github('solana-intentbench'),
    featured: true,
  },
  {
    slug: 'finflow',
    title: 'FinFlow',
    category: 'Full-stack application',
    year: '2026',
    description: 'Personal finance dashboard for income, expenses and categories, with optional Gemini-powered spending insights.',
    evidence: 'Responsive prototype with authenticated views, charts, filtering and PostgreSQL persistence.',
    tech: ['Next.js', 'Prisma', 'PostgreSQL', 'Gemini'],
    repo: github('FinFlow'),
  },
  {
    slug: 'video-platform',
    title: 'Video Sharing Platform',
    category: 'Full-stack application',
    year: '2024–2025',
    description: 'Media platform with authentication, video and thumbnail upload, metadata editing, likes, comments and visibility settings.',
    evidence: 'React frontend and Express/MongoDB backend for media and social functionality.',
    tech: ['React', 'Express', 'MongoDB'],
    repo: github('video-sharing-platform'),
  },
  {
    slug: 'freelance-connect',
    title: 'Freelance Connect',
    category: 'Web3 prototype',
    year: '2025',
    description: 'A decentralized freelancing prototype exploring project bidding and milestone-based smart-contract payments.',
    evidence: 'Next.js interface and Solidity contracts; experimental, not audited for real funds.',
    tech: ['Next.js', 'TypeScript', 'Solidity', 'Foundry'],
    repo: github('decentraized-freelance-connect'),
  },
  {
    slug: 'ridge-rush',
    title: 'Ridge Rush',
    category: 'Interactive web',
    year: '2026',
    description: 'Installable offline browser racing game with mobile touch controls, multiple race modes and local progress.',
    evidence: 'Canvas-based gameplay, service worker caching, save export/import and responsive landscape support.',
    tech: ['JavaScript', 'Canvas', 'PWA'],
    repo: github('Ridge-Rush'),
    liveUrl: 'https://ridge-rush-beige.vercel.app',
  },
  {
    slug: 'blender-ai',
    title: 'Blender AI Assistant',
    category: 'Desktop AI experiment',
    year: '2026',
    description: 'Experimental natural-language interface for creating Blender scene objects through a desktop application.',
    evidence: 'Electron, Socket.IO and Blender Python integration. Experimental local-only prototype; safer action validation is under review.',
    tech: ['Electron', 'Node.js', 'Python', 'Gemini'],
    repo: github('blender-ai'),
  },
  {
    slug: 'uptime',
    title: 'UptimeChain',
    category: 'Web3 prototype',
    year: '2026',
    description: 'Website uptime monitoring demo with a testnet-based reward concept for workers.',
    evidence: 'Next.js, PostgreSQL and Solidity prototype; no claim of production readiness or real rewards.',
    tech: ['Next.js', 'PostgreSQL', 'Solidity', 'ethers.js'],
    repo: github('uptime'),
  },
];

export const experience = [
  {
    company: 'Kadel Labs',
    role: 'Associate Software Developer',
    period: 'Sep 2026 – Present',
    location: 'Udaipur, India',
    description: [
      'Develop agentic AI features with Strands Agents, FastAPI, React and MySQL, including tool integrations, conditional execution and guardrails.',
      'Contribute to context engineering, caching and prompt compression.',
      'Implemented and tested Azure Functions dispatcher/coordinator services, queue-based processing, database migrations and event logging.',
    ],
    tech: ['Python', 'FastAPI', 'Strands Agents', 'Azure Functions', 'MySQL'],
  },
  {
    company: 'Kadel Labs',
    role: 'Software Engineer Intern · AI / Full-Stack',
    period: 'Feb 2026 – Sep 2026',
    location: 'Udaipur, India',
    description: [
      'Contributed to a visual agentic AI platform using React, FastAPI and Strands Agents, supporting sequential, graph and multi-agent execution.',
      'Integrated model providers, JWT authentication, Docker and OpenTelemetry.',
    ],
    tech: ['React', 'FastAPI', 'Strands Agents', 'Docker', 'OpenTelemetry'],
  },
  {
    company: 'Bluetick Innovation Pvt Ltd',
    role: 'Software Development Engineer Intern',
    period: 'Jun 2025 – Sep 2025',
    location: 'Bengaluru, India',
    description: ['Built cross-platform Electron applications with React and Canvas; contributed Next.js features and REST APIs in Node.js and Express.'],
    tech: ['Electron', 'React', 'Next.js', 'Node.js'],
  },
  {
    company: 'Stellanova Global Tech Pvt Ltd',
    role: 'MERN Stack Developer Intern',
    period: 'May 2024 – Aug 2024',
    location: 'Udaipur, India',
    description: ['Developed REST APIs and reusable React components; integrated Recoil for shared application state.'],
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
];

export const skills = [
  { title: 'Agentic AI', items: ['Strands Agents SDK', 'MCP', 'LLM tool calling', 'Multi-agent systems', 'Context engineering', 'Guardrails'] },
  { title: 'Backend & data', items: ['Python', 'FastAPI', 'Node.js', 'Express', 'REST APIs', 'SQLAlchemy', 'MySQL', 'PostgreSQL', 'MongoDB'] },
  { title: 'Frontend', items: ['TypeScript', 'React', 'Next.js', 'ReactFlow', 'Tailwind CSS', 'HTML & CSS'] },
  { title: 'Cloud & reliability', items: ['Azure Functions', 'Azure Storage Queues', 'Docker', 'AWS', 'GitHub Actions', 'OpenTelemetry', 'CI/CD'] },
];

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  school: 'Sir Padampat Singhania University, Udaipur',
  period: 'Graduated May 2026',
  certification: '100xDevs · Full-Stack Development, DevOps & Web3',
};

export type PortfolioContent = { profile: typeof profile; projects: PortfolioProject[]; experience: typeof experience; skills: typeof skills; education: typeof education };
export const defaultContent: PortfolioContent = { profile, projects, experience, skills, education };
