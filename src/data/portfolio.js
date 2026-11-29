export const CONFIG = {
  brandName: 'KUMAR DIPANKAR SAHOO',
  roleSubtitle: 'CS & AI DEVELOPER',
  wordmark: 'DIPANKAR',
  workCount: '04',
  locationLabel: "B.TECH CS & AI // NST ADYPU '30",
  availabilityLabel: 'SCROLL TO EXPLORE ↓',
  portraitUrl: '/portrait.jpg',
  depthMapUrl: '',
  particleCount: 160000,
};

export const ABOUT = {
  name: 'Kumar Dipankar Sahoo',
  academicStatus:
    'First-year Undergraduate pursuing B.Tech in Computer Science and Engineering (AI & ML) at Newton School of Technology, Ajeenkya DY Patil University (ADYPU), Pune, Maharashtra (Expected Graduation: 2030).',
  bio: 'I am a first-year B.Tech CSE (AI & ML) undergraduate at Newton School of Technology, ADYPU (Batch of 2030), building AI-assisted productivity workspaces, 3D crime-scene simulations, and quantitative alpha models. I have learned HTML, CSS, and Python, am currently learning JavaScript and Go while exploring open-source contribution workflows in Apache Superset, and want to build deep expertise in backend engineering, data structures & algorithms, and applied machine learning.',
};

export const SKILLS_MATRIX = [
  {
    title: 'LANGUAGES',
    tag: 'LANG',
    items: [
      {
        name: 'Python',
        status: 'Comfortable',
        subtitle: 'Scripting & Problem Solving',
        links: [
          { label: 'S-AI-Projects/git-flight-rules', href: 'https://github.com/S-AI-Projects/git-flight-rules' },
        ],
      },
      {
        name: 'HTML5',
        status: 'Familiar',
        subtitle: 'Page Structure & Markup',
        links: [{ label: 'Nirman Repo', href: 'https://github.com/Dipankar0111/Nirman' }],
      },
      {
        name: 'CSS3',
        status: 'Basics',
        subtitle: 'Styling & Basic Layouts',
        links: [{ label: 'Nirman Repo', href: 'https://github.com/Dipankar0111/Nirman' }],
      },
      {
        name: 'Go',
        status: 'Learning',
        subtitle: 'Backend & Systems Programming',
        links: [{ label: 'GitHub Profile', href: 'https://github.com/Dipankar0111' }],
      },
    ],
  },
  {
    title: 'FRONTEND & WEB',
    tag: 'WEB_DEV',
    items: [
      {
        name: 'JavaScript',
        status: 'Learning',
        subtitle: 'Interactive Web & App Logic',
        links: [{ label: 'AIO Repo', href: 'https://github.com/Dipankar0111/AIO' }],
      },
      {
        name: 'React',
        status: 'Learning',
        subtitle: 'Interactive UI Components',
        links: [{ label: 'GitHub Profile', href: 'https://github.com/Dipankar0111' }],
      },
      {
        name: 'Tailwind CSS',
        status: 'Familiar',
        subtitle: 'Utility-First Styling',
        links: [{ label: 'GitHub Profile', href: 'https://github.com/Dipankar0111' }],
      },
      {
        name: 'Vite',
        status: 'Familiar',
        subtitle: 'Project Setup & Bundling',
        links: [{ label: 'GitHub Profile', href: 'https://github.com/Dipankar0111' }],
      },
      {
        name: 'Git & GitHub',
        status: 'Familiar',
        subtitle: 'Version Control & Repositories',
        links: [{ label: 'GitHub Profile', href: 'https://github.com/Dipankar0111' }],
      },
    ],
  },
  {
    title: 'TOOLS & PLATFORMS',
    tag: 'TOOLS',
    items: [
      {
        name: 'Vercel',
        status: 'Familiar',
        subtitle: 'Project Deployment & Hosting',
        links: [{ label: 'AIO Live', href: 'https://aio-five-sand.vercel.app/' }],
      },
      {
        name: 'WorldQuant BRAIN',
        status: 'Active',
        subtitle: 'FASTEXPR & Signal Testing',
        links: [
          {
            label: 'Performance Profile',
            href: 'https://platform.worldquantbrain.com/profile/performance',
          },
        ],
      },
      {
        name: 'Groq API',
        status: 'Exploring',
        subtitle: 'API Integration & Prototyping',
        links: [{ label: 'AIO Repo', href: 'https://github.com/Dipankar0111/AIO' }],
      },
      {
        name: 'n8n',
        status: 'Basics',
        subtitle: 'Workflow Automation',
        links: [{ label: 'GitHub Profile', href: 'https://github.com/Dipankar0111' }],
      },
    ],
  },
  {
    title: 'CORE INTERESTS',
    tag: 'INTERESTS',
    items: [
      {
        name: 'Competitive Programming',
        status: 'Active',
        subtitle: 'Codeforces Practice & Contests',
        links: [{ label: 'Codeforces', href: 'https://codeforces.com/profile/Kumar_Sahoo1' }],
      },
      {
        name: 'Data Structures & Algorithms',
        status: 'Learning',
        subtitle: 'Foundational Problem Solving',
        links: [{ label: 'Codeforces', href: 'https://codeforces.com/profile/Kumar_Sahoo1' }],
      },
      {
        name: 'AI/ML Applications',
        status: 'Exploring',
        subtitle: 'Hackathon Concepts & Prototypes',
        links: [{ label: 'SURAAG AI Repo', href: 'https://github.com/Dipankar0111/SURAAG-SIH' }],
      },
      {
        name: 'Software Development',
        status: 'Learning',
        subtitle: 'Hands-on Project Building & Open Source (Apache Superset)',
        links: [{ label: 'GitHub Profile', href: 'https://github.com/Dipankar0111' }],
      },
    ],
  },
];

export const SAI_CONTRIBUTIONS = {
  repoName: 'S-AI-Projects/git-flight-rules',
  repoUrl: 'https://github.com/S-AI-Projects/git-flight-rules',
  githubHandle: 'Dipankar0111',
  githubUrl: 'https://github.com/Dipankar0111',
  pullRequests: [
    {
      label: 'PR #67',
      issueTag: 'Fixes #37 · Documentation, Tests',
      taskId: 'R12-T037',
      prUrl: 'https://github.com/S-AI-Projects/git-flight-rules/pull/67',
      modifications:
        'Updated README.md under "### I want to remove a file from Git but keep the file" (<a name="remove-from-git"></a>) to clarify preconditions, three-way divergence failure conditions, Data Safety / Staged Content Divergence error behavior, and recovery steps (git add log.txt before git rm --cached log.txt or -f). Added isolated temporary-repo verification in work/R12-T037/check.py plus evidence files (inputs.json, results.json, tool_versions.json, run_check.log).',
      rationale:
        'Prevents accidental data or index confusion when staged index content diverges from HEAD and the working tree, while verifying via automated checks that log.txt is removed from the index (git ls-files --error-unmatch fails, status D  / ??) while keeping its contents intact on disk.',
    },
    {
      label: 'PR #70',
      issueTag: 'Fixes #40 · Documentation, Tests',
      taskId: 'R12-T040',
      prUrl: 'https://github.com/S-AI-Projects/git-flight-rules/pull/70',
      modifications:
        'Updated README.md under "### Delete tag:" (preserving git tag -d <tag_name> and git push <remote> :refs/tags/<tag_name> anchors) with a worked state-prediction exercise across ref, index, worktree, and commit history, sample outputs, and result explanations. Added automated verification in work/R12-T040/check.py using temporary bare remote (file://) repos and saved logs/evidence in work/R12-T040/.',
      rationale:
        'Helps learners reason explicitly about Git state transitions—confirming local and remote tag refs (refs/tags/v1.0.0) are removed while branches, index, working tree, and underlying commit/tree objects remain invariant in isolated local configuration.',
    },
    {
      label: 'PR #69',
      issueTag: 'Fixes #39 · Documentation, Tests',
      taskId: 'R12-T039',
      prUrl: 'https://github.com/S-AI-Projects/git-flight-rules/pull/69',
      modifications:
        'Updated README.md under "### Stash specific files:" with a prerequisite checklist (Git >= 2.13.0 for pathspec support, valid HEAD, tracked target files, --local config, uncommitted changes), branch/diff visibility commands (git branch --show-current, git status -s, git diff --cached, git diff), and single/multi-file git stash push <pathspec>... examples (notes.txt, todo.txt). Added isolated verification in work/R12-T039/check.py and evidence files in work/R12-T039/.',
      rationale:
        'Ensures pathspec stashing is applied only when prerequisites hold and isolates target files (notes.txt or notes.txt + todo.txt) into the stash ref without disturbing unrelated working-tree changes or modifying global ~/.gitconfig.',
    },
  ],
};

export const PROJECTS = [
  {
    index: '01',
    title: 'SURAAG AI',
    subtitle: '3D Crime-Scene Reconstruction & Investigation Platform (Smart India Hackathon)',
    role: 'Debugger & 3D Simulator Developer (Team Syndicate IX)',
    summary:
      'Built an investigative intelligence platform featuring a structured evidence vault and an interactive Three.js 3D crime-scene reconstruction simulator to help investigators visualize and analyze spatial crime scenes.',
    stack: ['Three.js', 'JavaScript', 'HTML5', 'CSS3', 'Vercel'],
    live: 'https://suraag-sih.vercel.app/',
    github: 'https://github.com/Dipankar0111/SURAAG-SIH',
  },
  {
    index: '02',
    title: 'AIO (All-In-One)',
    subtitle: 'Groq-Powered AI Assistant & Daily Scheduler',
    role: 'Creator & Solo Developer',
    summary:
      'Unified productivity workspace where users connect their Groq API key to interact with an AI assistant bot, extract notes via a Snap-to-Notes pipeline, manage a to-do list, write in a notepad, and organize tasks on an integrated calendar.',
    stack: ['JavaScript', 'Groq API', 'HTML5', 'CSS3', 'Vercel'],
    live: 'https://aio-five-sand.vercel.app/',
    github: 'https://github.com/Dipankar0111/AIO',
  },
  {
    index: '03',
    title: 'Abhyas',
    subtitle: 'Consolidated Chapter Notes & Mock Test Platform',
    role: 'Creator & Developer',
    summary:
      'Academic revision hub combining structured chapter-wise study notes with interactive chapter mock tests so students can study concepts and test recall in a single workflow.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    live: 'https://abhyas-gilt.vercel.app/',
    github: 'https://github.com/Dipankar0111/Abhyas',
  },
  {
    index: '04',
    title: 'Nirman',
    subtitle: 'Trip With Me (TWM)',
    role: 'Creator & Solo Developer',
    summary:
      'Foundational travel showcase website ("Trip With Me") engineered from scratch using pure semantic HTML5 and custom CSS3 without external frontend frameworks.',
    stack: ['HTML5', 'CSS3', 'Vercel'],
    live: 'https://nirman-five.vercel.app/',
    github: 'https://github.com/Dipankar0111/Nirman',
  },
];

export const WORLDQUANT_ACHIEVEMENTS = {
  profileUrl: 'https://platform.worldquantbrain.com/profile/performance',
  role: 'WorldQuant BRAIN Quantitative Research Consultant Contributor (2026)',
  summary:
    'Formulating, backtesting, and optimizing statistical alpha signals in FASTEXPR on USA TOP3000 equities in the WorldQuant Consultant Accelerator Program.',
  certificates: [
    {
      level: 'GOLD LEVEL',
      tier: 'GOLD',
      program: 'WorldQuant Challenge®',
      title: 'Certificate of Accomplishment — Gold Level',
      authorizedBy: 'Nitish Maini · Chief Strategy Officer of WorldQuant',
      pdfUrl: '/certificates/worldquant-gold.pdf',
    },
    {
      level: 'SILVER LEVEL',
      tier: 'SILVER',
      program: 'WorldQuant Challenge®',
      title: 'Certificate of Accomplishment — Silver Level',
      authorizedBy: 'Nitish Maini · Chief Strategy Officer of WorldQuant',
      pdfUrl: '/certificates/worldquant-silver.pdf',
    },
    {
      level: 'BRONZE LEVEL',
      tier: 'BRONZE',
      program: 'WorldQuant Challenge®',
      title: 'Certificate of Accomplishment — Bronze Level',
      authorizedBy: 'Nitish Maini · Chief Strategy Officer of WorldQuant',
      pdfUrl: '/certificates/worldquant-bronze.pdf',
    },
  ],
};

export const ACHIEVEMENTS = [
  {
    title: 'Vanguard Hackathon — 3rd Place Winner (Campus-Wide)',
    badge: '3RD PLACE // PODIUM',
    meta: 'Newton School of Technology, ADYPU • 2026',
    role: 'Debugger & 3D Simulator Developer — Team Syndicate IX',
    links: [
      { label: 'Winners Banner', href: '/achievements/vanguard-winners.jpg' },
      { label: 'SURAAG AI Repo', href: 'https://github.com/Dipankar0111/SURAAG-SIH' },
    ],
    description:
      'Secured 3rd Place across the entire Newton School of Technology campus with Team Syndicate IX in the Vanguard hackathon, competing against campus-wide engineering teams with SURAAG AI.',
  },
  {
    title: 'WorldQuant BRAIN Quantitative Research Consultant Contributor (2026)',
    badge: 'ACTIVE',
    sourceLabel: 'WorldQuant BRAIN Proof',
    sourceUrl: 'https://platform.worldquantbrain.com/profile/performance',
    description:
      'Formulating and testing statistical alpha signals in FASTEXPR on USA TOP3000 equities.',
  },
  {
    title: 'Smart India Hackathon (SIH) 2026 — Team Syndicate IX',
    badge: 'VERIFIED',
    sourceLabel: 'SURAAG AI Proof',
    sourceUrl: 'https://github.com/Dipankar0111/SURAAG-SIH',
    description: 'Built SURAAG AI 3D crime-scene simulator and served as team debugger.',
  },
  {
    title: 'Codeforces Competitive Programmer (2026)',
    badge: 'RANKED',
    sourceLabel: 'Codeforces Proof',
    sourceUrl: 'https://codeforces.com/profile/Kumar_Sahoo1',
    description: 'Solving algorithmic and data-structure problems.',
  },
  {
    title: 'VESTRA: The Last Market — Earth 2080 (October 23, 2026)',
    badge: 'COMPLETED',
    sourceLabel: 'View Certificate PDF',
    sourceUrl: '/certificates/vestra-certificate.pdf',
    description:
      'Represented Team Null Dynasty in the live financial trading simulation organized by SharkSphere (Entrepreneurship Cell of NST Pune).',
  },
  {
    title: 'Project Archon — NST Software Development Club (2026)',
    badge: 'VERIFIED',
    sourceLabel: 'View Certificate PDF',
    sourceUrl: '/certificates/archon.pdf',
    description:
      'Completed the month-long learning and development fellowship organized by NST-SDC (Issued 06/09/2026).',
  },
];

export const SOCIETIES = [
  {
    name: 'NST - SDC (Software Development Club)',
    badge: 'MEMBER',
    description: 'Active developer club member at Newton School of Technology, ADYPU.',
  },
  {
    name: 'Orators Club',
    badge: 'MEMBER',
    description: 'Active member of the Orators Club at Newton School of Technology, ADYPU.',
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
    institution: 'Newton School of Technology, Ajeenkya DY Patil University (ADYPU), Pune, Maharashtra',
    period: 'Expected Graduation: 2030',
  },
  {
    degree: 'Class 11 & 12 (Higher Secondary)',
    institution: 'Rajdhani Higher Secondary School, Baramunda, Bhubaneswar, Odisha',
    period: 'Higher Secondary',
  },
  {
    degree: 'Class 10 (Secondary)',
    institution: 'Govt. Nodal High School, Phase-2, Sailashree Vihar, Bhubaneswar, Odisha',
    period: 'Ranked in Top 10 of class',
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
