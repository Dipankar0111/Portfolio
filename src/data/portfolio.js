export const CONFIG = {
  brandName: 'KUMAR DIPANKAR SAHOO',
  roleSubtitle: 'AI/ML & SOFTWARE DEVELOPER',
  wordmark: 'DIPANKAR',
  workCount: '04',
  locationLabel: 'PUNE, IN · ADYPU 2030',
  availabilityLabel: 'OPEN FOR AI/ML & SWE INTERNSHIPS',
  // Optional: drop your own portrait + depth map in /public and set paths here
  // e.g. portraitUrl: '/portrait.jpg', depthMapUrl: '/depth.png'
  // Leave empty to use the built-in procedural 100k+ point-cloud portrait bust.
  portraitUrl: '',
  depthMapUrl: '',
  particleCount: 108000,
};

export const ABOUT = {
  name: 'Kumar Dipankar Sahoo',
  academicStatus:
    'First-year Undergraduate student pursuing B.Tech in Computer Science and Engineering (AI & ML specialization) at Newton School of Technology, Ajeenkya DY Patil University (ADYPU), Pune, Maharashtra (Expected Graduation: 2030).',
  summary:
    'I am a first-year B.Tech Computer Science and AI/ML undergraduate at Newton School of Technology, ADYPU (Class of 2030), building full-stack AI tools, 3D web simulations, and quantitative alpha models. My technical focus spans Python, JavaScript, Go, REST APIs, and statistical modeling, alongside active open-source exploration in Apache Superset and Google Summer of Code (GSoC) 2027 preparation. My objective is to secure software engineering and AI/ML internships where I can contribute to production backend systems and applied machine learning workflows.',
};

export const SKILLS = [
  {
    category: 'Languages',
    items: [
      {
        name: 'Python',
        proofs: [
          { label: 'S&AI-Projects PRs', href: '#sai-contributions' },
          {
            label: 'WorldQuant BRAIN Alpha Modeling',
            href: 'https://platform.worldquantbrain.com/profile/performance',
          },
        ],
      },
      {
        name: 'JavaScript',
        proofs: [
          { label: 'AIO', href: 'https://github.com/Dipankar0111/AIO' },
          { label: 'SURAAG AI', href: 'https://github.com/Dipankar0111/SURAAG-SIH' },
          { label: 'Abhyas', href: 'https://github.com/Dipankar0111/Abhyas' },
        ],
      },
      {
        name: 'HTML5 & CSS3',
        proofs: [
          { label: 'Nirman (TWM)', href: 'https://github.com/Dipankar0111/Nirman' },
          { label: 'Abhyas', href: 'https://github.com/Dipankar0111/Abhyas' },
        ],
      },
      {
        name: 'Go',
        note: 'Currently Learning — targeting backend and cloud-native open-source contributions',
        proofs: [],
      },
    ],
  },
  {
    category: 'Frameworks, Libraries & APIs',
    items: [
      {
        name: 'Groq LLM API',
        proofs: [{ label: 'AIO', href: 'https://github.com/Dipankar0111/AIO' }],
      },
      {
        name: 'Three.js / WebGL 3D Rendering',
        proofs: [{ label: 'SURAAG AI', href: 'https://github.com/Dipankar0111/SURAAG-SIH' }],
      },
    ],
  },
  {
    category: 'Developer Tools & Workflows',
    items: [
      {
        name: 'Git & GitHub Pull Request Workflows',
        proofs: [
          { label: 'github.com/Dipankar0111', href: 'https://github.com/Dipankar0111' },
          { label: 'S&AI-Projects PRs', href: '#sai-contributions' },
        ],
      },
      {
        name: 'Linux CLI, Vercel Deployment & Local Open-Source Setup',
        note: 'Apache Superset local development setup & live Vercel deployments',
        proofs: [
          { label: 'SURAAG Live', href: 'https://suraag-sih.vercel.app/' },
          { label: 'AIO Live', href: 'https://aio-five-sand.vercel.app/' },
        ],
      },
    ],
  },
];

export const ROADMAP = [
  {
    stage: 'Learned',
    detail: 'Python (fundamentals, recursion, data structures), HTML5, CSS3, Linux CLI, Git/GitHub workflows.',
  },
  {
    stage: 'Currently Learning',
    detail:
      'JavaScript, Go, REST APIs, database architecture, and open-source contribution workflows in Apache Superset.',
  },
  {
    stage: 'Want to Learn Next',
    detail:
      'Distributed backend systems, production system design, and large-scale open-source engineering for GSoC 2027.',
  },
];

export const SAI_CONTRIBUTIONS = {
  repoName: 'S&AI-Projects',
  repoUrl: '', // Insert exact S&AI-Projects repository URL here
  repoPlaceholder: '[INSERT EXACT S&AI-PROJECTS REPO URL]',
  githubHandle: 'Dipankar0111',
  githubUrl: 'https://github.com/Dipankar0111',
  pullRequests: [
    {
      taskId: '[INSERT TASK ID, e.g., Bigram Model Part 1]',
      prUrl: '',
      prPlaceholder: '[INSERT DIRECT GITHUB PR URL]',
      modifications: '[INSERT SPECIFIC FILES/FUNCTIONS MODIFIED]',
      rationale: '[INSERT TECHNICAL RATIONALE, e.g., tokenization and frequency pair extraction logic]',
    },
    {
      taskId: '[INSERT TASK ID, e.g., Bigram Model Part 2]',
      prUrl: '',
      prPlaceholder: '[INSERT DIRECT GITHUB PR URL]',
      modifications: '[INSERT SPECIFIC FILES/FUNCTIONS MODIFIED]',
      rationale: '[INSERT TECHNICAL RATIONALE, e.g., conditional probability matrix and smoothing]',
    },
    {
      taskId: '[INSERT TASK ID, e.g., Bigram Model Part 3]',
      prUrl: '',
      prPlaceholder: '[INSERT DIRECT GITHUB PR URL]',
      modifications: '[INSERT SPECIFIC FILES/FUNCTIONS MODIFIED]',
      rationale: '[INSERT TECHNICAL RATIONALE, e.g., next-word prediction sampling and edge-case handling]',
    },
  ],
};

export const PROJECTS = [
  {
    index: '01',
    title: 'SURAAG AI',
    subtitle: 'Investigative & 3D Crime-Scene Reconstruction Platform (Smart India Hackathon Project)',
    problem:
      'Forensic and investigative teams struggle to organize fragmented digital evidence and reconstruct spatial crime scenes accurately from static 2D records.',
    architecture:
      'Built an integrated digital investigation platform combining a structured evidence vault with an interactive browser-based 3D crime-scene reconstruction simulator for spatial analysis and walkthroughs.',
    stack: ['JavaScript', 'Three.js', 'HTML5', 'CSS3'],
    role: 'Developed the Three.js 3D crime-scene reconstruction simulator and served as Debugger for Team Syndicate IX.',
    github: 'https://github.com/Dipankar0111/SURAAG-SIH',
    live: 'https://suraag-sih.vercel.app/',
  },
  {
    index: '02',
    title: 'AIO (All-In-One)',
    subtitle: 'Groq-Powered AI Productivity & Scheduler Workspace',
    problem:
      'Students and developers constantly switch between separate apps for AI assistance, note-taking, task tracking, and daily scheduling, losing context across workflows.',
    architecture:
      'Created a unified browser productivity suite powered by user-supplied Groq API keys, integrating an AI assistant bot, a "Snap-to-Notes" extractor pipeline, a persistent notepad, a to-do task manager, and an automated daily calendar scheduler.',
    stack: ['JavaScript', 'Groq LLM API', 'HTML5', 'CSS3', 'Vercel'],
    role: 'Solo developer — architected the Groq API integration, Snap-to-Notes extraction flow, and unified calendar/to-do/notepad state synchronization.',
    github: 'https://github.com/Dipankar0111/AIO',
    live: 'https://aio-five-sand.vercel.app/',
  },
  {
    index: '03',
    title: 'Abhyas',
    subtitle: 'Academic Notes & Chapter-Wise Mock Test Hub',
    problem:
      'Students preparing for semester exams lack a centralized platform that pairs consolidated chapter notes directly with self-assessment practice tests.',
    architecture:
      'Built a structured study portal organizing combined chapter-wise notes alongside interactive chapter mock tests for streamlined exam revision.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    role: 'Structured and uploaded consolidated chapter notes and built the chapter-wise mock test study interface.',
    github: 'https://github.com/Dipankar0111/Abhyas',
    live: 'https://abhyas-gilt.vercel.app/',
  },
  {
    index: '04',
    title: 'Nirman (Trip With Me — TWM)',
    subtitle: 'Travel Discovery Web Experience',
    problem:
      'Needed a clean, accessible web showcase to present curated travel itineraries and destination guides without heavy frontend dependencies.',
    architecture:
      'Designed and built a pure semantic HTML5 and custom CSS3 travel website ("Trip With Me") focusing on responsive layout structure and visual storytelling.',
    stack: ['HTML5', 'CSS3 (Zero external frameworks)'],
    role: 'Solo creator — designed and coded the complete static architecture from scratch as my foundational web development project.',
    github: 'https://github.com/Dipankar0111/Nirman',
    live: 'https://nirman-five.vercel.app/',
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
    institution: 'Newton School of Technology, Ajeenkya DY Patil University (ADYPU), Pune, Maharashtra',
    period: '2026 – 2030 (Expected Graduation: 2030)',
  },
  {
    degree: 'Higher Secondary (Class 11 & 12, Science)',
    institution: 'Rajdhani Higher Secondary School, Baramunda, Bhubaneswar, Odisha',
    period: 'Graduated 2025',
  },
  {
    degree: 'Secondary School (Class 10)',
    institution: 'Govt. Nodal High School, Phase-2, Sailashree Vihar, Bhubaneswar, Odisha',
    period: 'Completed 2023 (Ranked in Top 10 of class)',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'WorldQuant BRAIN Quantitative Research Consultant Contributor (2026)',
    detail:
      'Formulating and backtesting statistical alpha signals on USA TOP3000 equities in the WorldQuant Consultant Accelerator Program.',
    verificationUrl: 'https://platform.worldquantbrain.com/profile/performance',
    verificationLabel: 'WorldQuant Profile',
  },
  {
    title: 'Project Archon — NST Software Development Club (NST-SDC) (2026)',
    detail: 'Completed the month-long software development and engineering fellowship program.',
    verificationUrl: '',
    verificationLabel: '[LINK ATTACHED ARCHON CERTIFICATE PDF]',
  },
  {
    title: 'VESTRA: The Last Market — Earth 2080 (October 23, 2026)',
    detail:
      'Competed in the live corporate trading and negotiation strategy simulation at Newton School of Technology, ADYPU.',
    verificationUrl: '',
    verificationLabel: '[LINK ATTACHED VESTRA CERTIFICATE/PROOF]',
  },
  {
    title: 'Smart India Hackathon (SIH) 2026 — Team Syndicate IX',
    detail: 'Built SURAAG AI and served as team debugger.',
    verificationUrl: 'https://github.com/Dipankar0111/SURAAG-SIH',
    verificationLabel: 'GitHub Repository',
  },
  {
    title: 'Competitive Programming on Codeforces (Active)',
    detail: 'Solving algorithmic and data-structure challenges.',
    verificationUrl: 'https://codeforces.com/profile/Kumar_Sahoo1',
    verificationLabel: 'Codeforces Profile',
  },
];

export const CONTACT = [
  {
    label: 'Personal Email',
    value: 'sahookumar657@gmail.com',
    href: 'mailto:sahookumar657@gmail.com',
  },
  {
    label: 'College Email',
    value: 'e26b07f0549@adypu.edu.in',
    href: 'mailto:e26b07f0549@adypu.edu.in',
  },
  {
    label: 'GitHub',
    value: 'github.com/Dipankar0111',
    href: 'https://github.com/Dipankar0111',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/kumar-dipankar-sahoo-6805a6422',
    href: 'https://www.linkedin.com/in/kumar-dipankar-sahoo-6805a6422',
  },
  {
    label: 'Codeforces',
    value: 'codeforces.com/profile/Kumar_Sahoo1',
    href: 'https://codeforces.com/profile/Kumar_Sahoo1',
  },
  {
    label: 'WorldQuant BRAIN',
    value: 'platform.worldquantbrain.com/profile/performance',
    href: 'https://platform.worldquantbrain.com/profile/performance',
  },
];
