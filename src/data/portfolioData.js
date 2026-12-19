export const PROFILE = {
  fullName: 'Kolla Jaswanth Sai',
  displayName: 'Jaswanth Sai Kolla',
  shortName: 'Jaswanth',
  initials: 'JK',
  location: 'India',
  universityLocation: 'Madurai, India',
  email: 'jaswanthsaikolla@gmail.com',
  phone: '+91 8074960918',
  linkedin: 'https://www.linkedin.com/in/jaswanth-sai-a08275223',
  linkedinDisplay: 'linkedin.com/in/jaswanth-sai-a08275223',
  freelanceAppUrl: 'https://flutter-9a127.web.app/login',
  resumeUrl: '/Jaswanth_Sai_Kolla_Resume.pdf',
  roles: [
    'Associate Software Engineer @ NeuroPi.ai',
    'Full Stack Developer',
    'C# • .NET • Java • React Engineer',
    'SQL & PostgreSQL Architect',
  ],
  tagline:
    'Associate Software Engineer @ NeuroPi.ai. Part-time coder, full-time cricketer — turning coffee into clean C#, .NET, React & PostgreSQL apps.',
  careerObjective:
    'Part-time coder, full-time cricketer — turning coffee into C# & .NET code and bugs into life lessons!',
  photos: {
    hero: '/images/jaswanth-hero.jpg',
    experience: '/images/jaswanth-headshot.jpg',
    portrait: '/images/jaswanth-portrait.jpg',
    outdoor: '/images/jaswanth-outdoor.webp',
  },
  quickStats: [
    { label: 'Current Role', value: 'NeuroPi.ai', detail: 'Associate Software Engineer (June — Present)' },
    { label: 'Freelancing', value: 'Live Web App', detail: 'Active client web application delivery' },
    { label: 'B.Tech CSE', value: '7.63 CGPA', detail: 'Kalasalingam University (2021–2025)' },
    { label: 'Core Stack', value: 'Full Stack', detail: 'C#, .NET, Java, React, SQL, PostgreSQL' },
  ],
  languages: [
    { name: 'English', level: 'Full Professional Proficiency' },
    { name: 'Telugu', level: 'Native / Bilingual Proficiency' },
  ],
  hobbies: ['Memes', 'Movies', 'Sports'],
};

export const SKILL_CATEGORIES = [
  {
    id: 'languages-frontend',
    title: 'Languages, .NET & Frontend',
    subtitle: 'Application logic, frameworks & responsive interfaces',
    accent: 'cyan',
    skills: [
      { name: 'C#', tag: 'Backend & OOP', level: 'Proficient' },
      { name: '.NET', tag: 'Backend Framework', level: 'Proficient' },
      { name: 'Java', tag: 'Enterprise Logic', level: 'Proficient' },
      { name: 'JavaScript', tag: 'ES6+ Web', level: 'Proficient' },
      { name: 'React', tag: 'Modern UI', level: 'Proficient' },
    ],
  },
  {
    id: 'data-api',
    title: 'Databases & APIs',
    subtitle: 'Structured storage & documented contracts',
    accent: 'blue',
    skills: [
      { name: 'SQL', tag: 'Relational Querying', level: 'Certified' },
      { name: 'PostgreSQL', tag: 'Relational DB', level: 'Proficient' },
      { name: 'Swagger / OpenAPI', tag: 'API Documentation', level: 'Proficient' },
    ],
  },
  {
    id: 'tools-workflow',
    title: 'Developer Tooling',
    subtitle: 'Version control, IDE & workflow tools',
    accent: 'violet',
    skills: [
      { name: 'VS Code', tag: 'Primary IDE', level: 'Daily Driver' },
      { name: 'GitHub', tag: 'Source Control', level: 'Workflow' },
      { name: 'Microsoft Excel', tag: 'Data & Reporting', level: 'Proficient' },
    ],
  },
  {
    id: 'soft-skills',
    title: 'Engineering Strengths',
    subtitle: 'Collaboration & analytical mindset',
    accent: 'emerald',
    skills: [
      { name: 'Analytical Thinking', tag: 'Root-Cause Logic', level: 'Core' },
      { name: 'Problem Solving', tag: 'Systemic Approach', level: 'Core' },
      { name: 'Communication', tag: 'Cross-Team Clarity', level: 'Core' },
      { name: 'Teamwork', tag: 'Collaborative Delivery', level: 'Core' },
      { name: 'Decision-Making', tag: 'Pragmatic Trade-offs', level: 'Core' },
    ],
  },
  {
    id: 'deployment',
    title: 'Deployment & Hosting',
    subtitle: 'Shipping live production web apps, DNS & indexing',
    accent: 'cyan',
    skills: [
      { name: 'Firebase Hosting', tag: 'Live Web Apps', level: 'Production' },
      { name: 'Vite & Yarn Builds', tag: 'Static Bundling', level: 'Proficient' },
      { name: 'Git & GitHub', tag: 'Release Workflow', level: 'Active' },
      { name: 'Custom Domains & DNS', tag: 'A / TXT & SSL', level: 'Configured' },
      { name: 'Search Console & SEO', tag: 'Sitemap & Schema', level: 'Configured' },
    ],
  },
];

export const EXPERIENCE_ITEMS = [
  {
    id: 'neuropi-ase',
    role: 'Associate Software Engineer',
    company: 'NeuroPi.ai',
    period: 'June — Present',
    badge: 'Current Role',
    summary:
      'Working as an Associate Software Engineer at NeuroPi.ai, contributing to full-stack software engineering, frontend/backend feature delivery, database integrations, and API workflows.',
    highlights: [
      'Joined NeuroPi.ai in June as an Associate Software Engineer and actively contributing through the present.',
      'Developing and maintaining scalable application modules, clean UI components, and backend API integrations.',
      'Collaborating with engineering teammates to troubleshoot issues, optimize queries, and ship reliable production code.',
    ],
    techStack: ['Full Stack Engineering', 'C# / .NET', 'React / JS', 'SQL / PostgreSQL', 'Swagger APIs'],
    accent: 'violet',
  },
  {
    id: 'freelance-fullstack',
    role: 'Freelance Full Stack Developer',
    company: 'Independent Client Project',
    period: 'Freelancing',
    badge: 'Live Production App',
    liveUrl: 'https://flutter-9a127.web.app/login',
    summary:
      'Designing, developing, and deploying a live web application portal with authentication flows, responsive user interfaces, structured API integration, and production hosting.',
    highlights: [
      'Built and deployed the live login & client application portal hosted at flutter-9a127.web.app/login.',
      'Engineered responsive UI views, form validation, and seamless user authentication workflows.',
      'Collaborated directly on requirements, iterative UI polish, and end-to-end delivery.',
    ],
    techStack: ['Full Stack Web', 'Authentication UI', 'REST APIs', 'Firebase Hosting'],
    accent: 'cyan',
  },
];

export const PROJECTS = [
  {
    id: 'freelance-web-portal',
    title: 'Freelance Web Application Portal',
    category: 'Live Freelance Production Project',
    period: 'Freelance Delivery',
    accent: 'cyan',
    image: '/images/project-freelance.jpg',
    liveUrl: 'https://flutter-9a127.web.app/login',
    summary:
      'Live client-facing web application featuring a dedicated authentication portal, responsive layout architecture, and clean full-stack workflow integration.',
    highlights: [
      'Designed and delivered a live production authentication & web application experience.',
      'Structured clean component architecture, input validation, and responsive cross-device layout.',
      'Deployed live on cloud hosting with continuous iterative improvements from client feedback.',
    ],
    techStack: ['React / Web UI', 'Authentication', 'REST APIs', 'SQL / PostgreSQL', 'Cloud Hosting'],
    metrics: [
      { label: 'Status', value: 'Live in Production' },
      { label: 'Type', value: 'Freelance Client App' },
      { label: 'Entry Point', value: '/login Portal' },
    ],
    architectureNodes: ['Client Browser', 'Auth & Login Gate', 'Application Core UI', 'Backend & Database'],
  },
  {
    id: 'cosmetic-recommendation',
    title: 'Cosmetic Product Recommendation System',
    category: 'Personalization & Recommendation Engine',
    period: 'Academic Engineering Project',
    accent: 'violet',
    image: '/images/project-cosmetic.jpg',
    summary:
      'Smart recommendation system matching consumers with suitable cosmetic products based on skin type, concerns, and ingredient/attribute similarity scoring.',
    highlights: [
      'Matched appropriate cosmetic products to users using skin type, concerns, and personal preferences.',
      'Computed similarity scores between user preference vectors and product attributes for tailored ranking.',
      'Tested, evaluated, and refined scoring accuracy to improve personalized product recommendations.',
    ],
    techStack: ['Similarity Scoring', 'Data Modeling', 'SQL', 'Attribute Matching', 'Evaluation'],
    metrics: [
      { label: 'Approach', value: 'Similarity Matching' },
      { label: 'Inputs', value: 'Skin Type & Goals' },
      { label: 'Output', value: 'Ranked Matches' },
    ],
    architectureNodes: ['User Skin Profile', 'Attribute Mapping', 'Similarity Engine', 'Ranked Products'],
  },
  {
    id: 'music-recommendation',
    title: 'Music Recommendation System',
    category: 'Personalized Playlist & Track Matching',
    period: 'Recommendation Project',
    accent: 'blue',
    image: '/images/project-music.jpg',
    summary:
      'Personalized music discovery engine that recommends tracks and playlists by matching listener mood, genre affinity, and audio feature similarity.',
    highlights: [
      'Built preference-based track matching using mood, artist affinity, and genre similarity attributes.',
      'Structured clean filtering and ranking logic to surface relevant next-track recommendations.',
      'Designed a sleek listener-friendly workflow focused on fast discovery and seamless playback curation.',
    ],
    techStack: ['Similarity Logic', 'React / JS', 'SQL / PostgreSQL', 'REST APIs', 'Ranking Engine'],
    metrics: [
      { label: 'Domain', value: 'Music Discovery' },
      { label: 'Matching', value: 'Mood & Genre' },
      { label: 'Output', value: 'Curated Playlists' },
    ],
    architectureNodes: ['Listener Profile', 'Mood & Genre Tags', 'Similarity Scorer', 'Curated Playlist'],
  },
];

export const INTEREST_ITEMS = [
  {
    id: 'memes',
    title: 'Memes',
    subtitle: 'Debugging Fuel & Tech Humor',
    badge: 'Daily Sanity',
    image: '/images/interest-memes.jpg',
    description:
      'Because every 2-hour bug hunt deserves a top-tier developer meme once the build finally goes green.',
    accent: 'cyan',
  },
  {
    id: 'movies',
    title: 'Movies',
    subtitle: 'Big Fan of Jr. NTR • Cinema & Thrillers',
    badge: 'Jr. NTR Fan',
    image: '/images/interest-movies.jpg',
    description:
      'Big fan of Jr. NTR! Always up for gripping action, sci-fi worlds, and powerhouse storytelling on the big screen.',
    accent: 'violet',
  },
  {
    id: 'sports',
    title: 'Sports',
    subtitle: 'Cricket Finals Winner & Team Play',
    badge: 'Field Energy',
    image: '/images/interest-sports.jpg',
    description:
      'College cricket tournament champion — bringing clutch focus, discipline, and team spirit from the pitch to engineering.',
    accent: 'emerald',
  },
];

export const EDUCATION_AND_MILESTONES = [
  {
    id: 'btech-cse',
    type: 'Education',
    date: '2021 — 2025',
    title: 'Bachelor of Technology in Computer Science',
    organization: 'Kalasalingam University, Madurai',
    badge: 'CGPA: 7.63',
    description:
      'Completed undergraduate engineering in Computer Science with strong foundations in software development, object-oriented programming (C#, Java), web engineering (React, JavaScript), and relational databases (SQL, PostgreSQL).',
    accent: 'cyan',
  },
  {
    id: 'e-automate',
    type: 'Achievement',
    date: '1st Place Winner',
    title: 'E-Automate Design Competition',
    organization: 'Technical Innovation Award',
    badge: 'First Place',
    description:
      'Awarded First Place in the E-Automate Design Competition, recognized for technical creativity, innovative system design, and practical problem-solving.',
    accent: 'violet',
  },
  {
    id: 'cert-sql',
    type: 'Certification',
    date: 'Infosys SpringBoard',
    title: 'Basics of SQL',
    organization: 'Infosys SpringBoard',
    badge: 'Verified Credential',
    description:
      'Completed industry certification covering relational database design, structured queries, joins, and data retrieval using SQL.',
    accent: 'blue',
  },
  {
    id: 'cert-cambridge',
    type: 'Certification',
    date: 'Cambridge Assessment',
    title: 'British English Certification (ESOL International)',
    organization: 'Cambridge English — A2 Level',
    badge: 'Score: 136',
    description:
      'Earned the Cambridge English ESOL International Certificate validating structured communication and professional English comprehension.',
    accent: 'cyan',
  },
  {
    id: 'cricket-nss',
    type: 'Leadership & Community',
    date: 'Campus & Community',
    title: 'College Cricket Champion & NSS Volunteer',
    organization: 'Teamwork, Discipline & Service',
    badge: 'Finals Winner • NSS',
    description:
      'Won the college cricket tournament finals through teamwork and competitive discipline, and contributed to community service initiatives as an active NSS special camp volunteer.',
    accent: 'emerald',
  },
];
