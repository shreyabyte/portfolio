import { PersonalDetails, Project, SkillCategory, EducationItem, AchievementItem } from '../types';

export const personalDetails: PersonalDetails = {
  name: 'Shreya Gupta',
  role: 'B.Tech IT Student & Software Developer',
  college: 'Indira Gandhi Delhi Technical University for Women (IGDTUW)',
  location: 'Delhi, India',
  tagline: "You don't know what you don't know",
  bio: 'Passionate about software development, AI, and building practical applications that solve real-world problems. Continuous learner open to engineering internship opportunities.',
  aboutText: "Hi! I'm Shreya Gupta, a B.Tech Information Technology student at Indira Gandhi Delhi Technical University for Women (IGDTUW). I'm passionate about software development, AI, and building practical applications that solve real-world problems. I enjoy learning new technologies, improving my problem-solving skills through DSA, and continuously working on projects that help me grow as a developer.",
  email: 'shreya.gupta2326@gmail.com',
  github: 'https://github.com/shreyabyte',
  linkedin: 'https://www.linkedin.com/in/shreya-gupta--',
  openToInternships: true,
  currentFocus: [
    'Data Structures & Algorithms',
    'Full-Stack Web Development',
    'AI & Machine Learning',
    'DevOps & Cloud Computing',
    'Open Source Contributions'
  ],
  interests: [
    {
      title: 'Software Development',
      iconName: 'Code2',
      description: 'Designing clean, modular web apps and scalable microservices.'
    },
    {
      title: 'Artificial Intelligence',
      iconName: 'Cpu',
      description: 'Integrating LLMs, neural networks, and automated intelligence.'
    },
    {
      title: 'Data Structures & Algorithms',
      iconName: 'Binary',
      description: 'Optimizing time/space complexity and solving algorithmic challenges.'
    },
    {
      title: 'Cloud & DevOps',
      iconName: 'Cloud',
      description: 'Containerization, CI/CD automation, and modern cloud deployment.'
    },
    {
      title: 'Cybersecurity',
      iconName: 'ShieldCheck',
      description: 'Secure coding practices, authentication protocols, and web safety.'
    }
  ],
  quickFacts: [
    { label: 'Location', value: 'Delhi, India', iconName: 'MapPin' },
    { label: 'Education', value: "B.Tech IT @ IGDTUW '29 (25-29)", iconName: 'GraduationCap' },
    { label: 'Status', value: 'Open to Internship Opportunities', iconName: 'Briefcase' },
    { label: 'Mindset', value: 'Always Learning Something New', iconName: 'Compass' }
  ],
  stats: [
    { label: 'DSA Solved', value: '50+', subtext: 'LeetCode & HackerRank' },
    { label: 'Projects Built', value: '10+', subtext: 'Fullstack & AI Applications' },
    { label: 'Open Source PRs', value: '10+', subtext: 'Merged Pull Requests' },
    { label: 'Current CGPA', value: '9.19/10', subtext: 'Academic Distinction' }
  ]
};

export const projectsData: Project[] = [
  {
    id: 'safera',
    title: 'Safera',
    shortDescription: 'Personal safety platform featuring safety mapping, safe route generation, accessibility insights, SOS, evidence vault, and legal guidance.',
    fullDescription: 'Safera is a personal safety ecosystem designed to empower users with real-time route safety scoring, emergency SOS triggers, automated evidence vaulting, and integrated legal guidance.',
    category: 'AI / ML',
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'Node.js'],
    githubUrl: 'https://github.com/shreyabyte/Safera',
    liveUrl: '#',
    featured: true,
    stars: 12,
    keyFeatures: [
      'Interactive safe route generation with real-time safety mapping',
      'Accessibility insights and community safety incident reporting',
      'Instant SOS trigger with automated location transmission & evidence vaulting',
      'AI legal guidance chatbot trained on personal safety laws'
    ]
  },
  {
    id: 'ai-security-soc',
    title: 'AI Security SOC',
    shortDescription: 'Security Operations Center with real-time log monitoring, threat detection, server health insights, and interactive analytics.',
    fullDescription: 'An enterprise-grade Security Operations Center (SOC) platform designed to parse server log streams in real-time, flag anomalous behavior, provide interactive threat analytics, and generate automated mitigation reports.',
    category: 'AI / ML',
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'Node.js', 'Express'],
    githubUrl: 'https://github.com/shreyabyte/ai-security-soc',
    liveUrl: '#',
    featured: true,
    stars: 15,
    keyFeatures: [
      'Real-time server log stream analysis & automated anomaly detection',
      'AI threat explanation with risk scoring and mitigation playbooks',
      'Server health monitor dashboard with interactive metric graphs',
      'Exportable security audit logs and incident response reports'
    ]
  },
  {
    id: 'technominds-hackbridge',
    title: 'Technominds Hackbridge',
    shortDescription: 'A teammate tool for hackathons and collaborative teams that summarizes discussions, splits tasks, adapts explanations, and generates docs.',
    fullDescription: 'Hackbridge assists teams during high-pressure hackathons by summarizing key decisions, breaking down tasks into actionable sub-goals, and generating project documentation.',
    category: 'AI / ML',
    technologies: ['TypeScript', 'React', 'Node.js', 'Express', 'Tailwind CSS'],
    githubUrl: 'https://github.com/shreyabyte/Technominds_Hackbridge',
    liveUrl: '#',
    featured: true,
    stars: 18,
    keyFeatures: [
      'Real-time discussion summarization and task auto-assignment',
      'Adaptive explanation generator tailored to individual skill levels',
      'Automated README and pitch deck documentation synthesizer',
      'Collaborative team dashboard with real-time progress tracking'
    ]
  },
  {
    id: 'kiranaconnect',
    title: 'KiranaConnect',
    shortDescription: 'Hyperlocal marketplace connecting customers with nearby kirana stores for price comparison, ordering, delivery tracking, and ratings.',
    fullDescription: 'A community-first hyperlocal e-commerce platform eliminating dark warehouses. Enables local residents to compare item prices across neighborhood Kirana shops, place orders directly, and track live order delivery.',
    category: 'Web Dev',
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'Node.js', 'Express'],
    githubUrl: 'https://github.com/shreyabyte/KiranaConnect',
    liveUrl: '#',
    featured: true,
    stars: 20,
    keyFeatures: [
      'Multi-store price comparison engine for everyday groceries',
      'Direct Kirana merchant order booking & live status tracking',
      'Empowers local neighborhood merchants without warehouse dependency',
      'Integrated rating system and customer feedback analytics'
    ]
  },
  {
    id: 'ipython-pr',
    title: 'IPython (Open Source Contributor)',
    shortDescription: 'Contributed open-source pull request to the official IPython repository.',
    fullDescription: 'Forked and contributed to IPython, the official interactive computing and Python kernel project used by millions of data scientists globally.',
    category: 'Open Source',
    technologies: ['Python', 'Open Source', 'BSD License'],
    githubUrl: 'https://github.com/ipython/ipython',
    liveUrl: '#',
    featured: false,
    stars: 16800,
    keyFeatures: [
      'Open-source pull request submitted to official IPython core repository',
      'Bug fixes and enhanced kernel interaction logging',
      'Collaborated with global IPython maintainers'
    ]
  },
  {
    id: 'dyvix-ui-pr',
    title: 'dyvix-ui (Open Source Contributor)',
    shortDescription: 'Contributed open-source pull request to Dyvix UI, a config-driven animated React component library.',
    fullDescription: 'Contributed component animations and styling improvements to dyvix-ui, a modern config-driven React UI component library.',
    category: 'Open Source',
    technologies: ['TypeScript', 'React', 'CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/younisdev/dyvix-ui',
    liveUrl: '#',
    featured: false,
    stars: 120,
    keyFeatures: [
      'Open-source pull request for custom animated UI primitives',
      'Enhanced component configuration options and responsive styling',
      'Tailwind CSS integration and layout polish'
    ]
  },
  {
    id: 'xaytheon-pr',
    title: 'Xaytheon (Open Source Contributor)',
    shortDescription: 'Contributed open-source pull request to Xaytheon, a comprehensive GitHub analytics and discovery platform.',
    fullDescription: 'Contributed to Xaytheon, an open-source platform designed to help developers track GitHub metrics, discover trending repositories, and analyze ecosystem contributions.',
    category: 'Open Source',
    technologies: ['JavaScript', 'React', 'GitHub API', 'Node.js'],
    githubUrl: 'https://github.com/Saatvik-GT/xaytheon',
    liveUrl: '#',
    featured: false,
    stars: 85,
    keyFeatures: [
      'Open-source pull request for developer activity analytics',
      'Improved contribution tracking and project discovery UI',
      'GitHub REST API data parsing optimizations'
    ]
  },
  {
    id: 'robot-decision-reasoning',
    title: 'Autonomous Robot Decision Reasoning',
    shortDescription: 'Famous probability paradoxes and their robotics decision reasoning applications.',
    fullDescription: 'An algorithmic research implementation modeling classic probability paradoxes (such as Monty Hall, Sleeping Beauty, and Bayesian inference) and applying them to autonomous robot navigation under uncertainty.',
    category: 'Tools',
    technologies: ['Python', 'Robotics', 'Probability Models', 'Algorithms'],
    githubUrl: 'https://github.com/shreyabyte/Autonomous-Robot-Decision-Reasoning',
    liveUrl: '#',
    featured: false,
    stars: 10,
    keyFeatures: [
      'Probabilistic reasoning simulations under environmental noise',
      'Implementation of classic decision paradoxes applied to path selection',
      'Algorithmic decision tree evaluation for robotic sensors'
    ]
  },
  {
    id: 'gesture-music',
    title: 'Gesture Driven Music',
    shortDescription: 'Computer vision web tool that translates hand gestures into real-time musical audio controls.',
    fullDescription: 'An interactive computer vision program using Python and OpenCV to detect hand gestures in real-time and translate finger positions into musical notes and audio frequency triggers.',
    category: 'Tools',
    technologies: ['Python', 'OpenCV', 'Computer Vision', 'Audio Processing'],
    githubUrl: 'https://github.com/shreyabyte/gesture_music',
    liveUrl: '#',
    featured: false,
    stars: 14,
    keyFeatures: [
      'Real-time hand tracking and gesture recognition via camera feed',
      'Instant midi / tone generation mapped to spatial coordinates',
      'Low latency audio feedback loop'
    ]
  },
  {
    id: 'pitch-perfect',
    title: 'Pitch Perfect - Batter Archetype Analysis',
    shortDescription: 'Data science pressure-performance analysis and batter archetype clustering using Jupyter Notebook.',
    fullDescription: 'Sports analytics data science project evaluating batter performance under high-pressure pitch situations. Utilizes Python, Pandas, and data visualization to cluster player archetypes.',
    category: 'Tools',
    technologies: ['Python', 'Jupyter Notebook', 'Pandas', 'Data Science'],
    githubUrl: 'https://github.com/shreyabyte/pitch_perfect',
    liveUrl: '#',
    featured: false,
    stars: 8,
    keyFeatures: [
      'Statistical clustering of batter performance metrics under pressure',
      'In-depth exploratory data analysis with custom charts',
      'Predictive modeling for pitch outcome probabilities'
    ]
  },
  {
    id: 'r-ecotourism',
    title: 'R Ecotourism Portal',
    shortDescription: 'Web portal promoting sustainable ecotourism, eco-resort discovery, and responsible travel initiatives.',
    fullDescription: 'A clean web portal designed to promote sustainable ecotourism destinations, highlighting local eco-friendly accommodations and environmental conservation awareness.',
    category: 'Web Dev',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/shreyabyte/r_ecotourism',
    liveUrl: '#',
    featured: false,
    stars: 6,
    keyFeatures: [
      'Clean eco-friendly visual UI layout',
      'Interactive destination guides and eco-resort highlights',
      'Responsive mobile and desktop experience'
    ]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    skills: [
      { name: 'Python', level: 'Intermediate' },
      { name: 'C++', level: 'Advanced' },
      { name: 'JavaScript (ES6+)', level: 'Advanced' },
      { name: 'TypeScript', level: 'Intermediate' },
      { name: 'HTML5 & CSS3', level: 'Advanced' },
      { name: 'SQL', level: 'Intermediate' }
    ]
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'React.js', level: 'Advanced' },
      { name: 'Tailwind CSS', level: 'Advanced' },
      { name: 'Next.js', level: 'Intermediate' },
      { name: 'Responsive Web Design', level: 'Advanced' },
      { name: 'Redux', level: 'Beginner' },
      { name: 'Framer Motion', level: 'Beginner' }
    ]
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 'Intermediate' },
      { name: 'Express.js', level: 'Intermediate' },
      { name: 'RESTful APIs', level: 'Advanced' },
      { name: 'Server-Side Integration', level: 'Intermediate' },
      { name: 'JWT Authentication', level: 'Beginner' }
    ]
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MongoDB', level: 'Intermediate' },
      { name: 'PostgreSQL', level: 'Intermediate' },
      { name: 'MySQL', level: 'Intermediate' },
      { name: 'Mongoose ORM', level: 'Intermediate' }
    ]
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git & GitHub', level: 'Advanced' },
      { name: 'Docker (Basics)', level: 'Intermediate' },
      { name: 'Linux Command Line', level: 'Intermediate' },
      { name: 'VS Code', level: 'Advanced' },
      { name: 'Vercel / Cloud Run Deployment', level: 'Intermediate' }
    ]
  }
];

export const educationData: EducationItem[] = [
  {
    id: 'igdtuw-btech',
    institution: 'Indira Gandhi Delhi Technical University for Women (IGDTUW)',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Information Technology (IT)',
    duration: '2025 - 2029 (Expected)',
    location: 'New Delhi, India',
    cgpa: '9.19 / 10.0',
    highlights: [
      'Consistently among top academic performers in IT department',
      'Member of GDG IGDTUW as a mentee under AI/ML and DSA',
      'Received 19 skill badges in Google Cloud Study Jams'
    ],
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Object Oriented Programming (C++)',
      'Web Development'
    ]
  },
  {
    id: 'senior-secondary',
    institution: 'Senior Secondary School Education',
    degree: 'CBSE Class XII (Class 12)',
    field: 'Science Stream (Physics, Chemistry, Mathematics)',
    duration: '2022 - 2024',
    location: 'Delhi, India',
    cgpa: '90%',
    highlights: [
      'Achieved distinction in Mathematics & Science Stream',
      'Consistent academic excellence throughout senior secondary'
    ],
    coursework: ['Physics', 'Chemistry', 'Mathematics']
  },
  {
    id: 'secondary-school',
    institution: 'Secondary School Education',
    degree: 'CBSE Class X (Class 10)',
    field: 'General Science & Mathematics (CBSE Board)',
    duration: '2022',
    location: 'Delhi, India',
    cgpa: '98%',
    highlights: [
      'Scored 98% Aggregate in CBSE Class 10 Board Examinations',
      'School Academic Excellence Award'
    ],
    coursework: ['Mathematics', 'Science', 'English', 'Social Science', 'Information Technology (IT)']
  }
];

export const achievementsData: AchievementItem[] = [
  {
    id: 'ach-1',
    title: '50+ Algorithmic Problems Solved (LeetCode & HackerRank)',
    organization: 'LeetCode & HackerRank',
    date: '2024 - Present',
    type: 'Coding',
    description: 'Solved over 50+ problem solving challenges across Arrays, Strings, Trees, Graphs, and Dynamic Programming in C++ and Python.',
    badge: '50+ Solved'
  },
  {
    id: 'ach-2',
    title: 'Open Source Contributor (IPython, Dyvix UI, Xaytheon)',
    organization: 'GitHub & Open Source Communities',
    date: '2024 - Present',
    type: 'Award',
    description: 'Submitted 10+ open-source pull requests across high-profile repositories including IPython kernel core, Dyvix UI, and Xaytheon.',
    badge: '10+ Merged PRs'
  },
  {
    id: 'ach-3',
    title: '2nd Position - Ignite Room HackArena',
    organization: 'Ignite Room HackArena',
    date: '2025',
    type: 'Hackathon',
    description: 'Secured 2nd position in Ignite Room HackArena with the Technominds Hackbridge project, an AI collaborator platform.',
    badge: '2nd Place'
  },
  {
    id: 'ach-4',
    title: 'Finalist - Prompt Wars by GDG (Innerve Fest)',
    organization: 'GDG IGDTUW / Innerve Fest',
    date: '2025',
    type: 'Competition',
    description: 'Qualified for the finals in Prompt Wars organized by GDG IGDTUW during Innerve Fest IGDTUW.',
    badge: 'Finalist'
  }
];
