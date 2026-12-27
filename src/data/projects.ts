export type Thumbnail = {
  tone: 'sage' | 'sand' | 'rose';
  screenshot?: { src: string; smallSrc: string; height: number; alt: string };
};

type ProjectDetails = {
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
};

export type FeaturedProject = ProjectDetails & {
  group: 'featured';
  category: string;
  thumbnail: Thumbnail;
  context: string;
  highlight: 'recognition' | 'context';
  demo: { url: string; available: boolean };
  resources?: { label: string; url: string }[];
};

export type Project = FeaturedProject | (ProjectDetails & { group: 'exploration' | 'archive' });

export const projects: Project[] = [
  {
    group: 'featured',
    title: 'AI Security SOC',
    category: 'Backend · Security',
    thumbnail: {
      tone: 'sage',
      screenshot: {
        src: '/images/projects/ai-security-soc-1200.webp',
        smallSrc: '/images/projects/ai-security-soc-400.webp',
        height: 550,
        alt: 'AI Security SOC dashboard with a live event log, recent security alerts, threat trends and server health.',
      },
    },
    highlight: 'recognition',
    demo: { url: 'https://ai-security-soc.vercel.app/', available: false },
    context: 'AWS Summer Builder Cohort 2026 · Top Performer',
    description: 'A simulated security operations centre that replays 1,800 synthetic events, checks logs against detection rules and raises alerts.',
    technologies: ['Python', 'FastAPI', 'SQLite', 'React', 'TypeScript'],
    githubUrl: 'https://github.com/shreyabyte/ai-security-soc',
  },
  {
    group: 'featured',
    title: 'Ecotourism Analytics',
    category: 'Data analysis · Geospatial',
    thumbnail: {
      tone: 'sand',
      screenshot: {
        src: '/images/projects/ecotourism-analytics-1200.webp',
        smallSrc: '/images/projects/ecotourism-analytics-400.webp',
        height: 542,
        alt: 'Australian Wildlife Explorer showing species and year filters beside a map of colour-coded sightings across Australia.',
      },
    },
    highlight: 'context',
    demo: { url: 'https://shreyabyte.shinyapps.io/medium_task/', available: true },
    resources: [
      { label: 'Analysis', url: 'https://shreyabyte.github.io/r_ecotourism/tutorial_analysis/' },
      { label: 'Predictions', url: 'https://shreyabyte.github.io/r_ecotourism/prediction_analysis/' },
    ],
    context: 'GSoC 2026 · Contributor Tests',
    description: 'Interactive maps combine wildlife sightings, tourism and weather data to suggest when to spot wildlife and show confidence in each suggestion.',
    technologies: ['R', 'Shiny', 'Quarto', 'Leaflet', 'Plotly'],
    githubUrl: 'https://github.com/shreyabyte/r_ecotourism',
  },
  {
    group: 'featured',
    title: 'Safera Cloud',
    category: 'Full stack · Accessibility',
    thumbnail: {
      tone: 'rose',
      screenshot: {
        src: '/images/projects/safera-cloud-1200.webp',
        smallSrc: '/images/projects/safera-cloud-400.webp',
        height: 578,
        alt: 'Safera Cloud route map showing a burgundy path between two blue pins near Nand Nagri.',
      },
    },
    highlight: 'recognition',
    demo: { url: 'https://safera-jfef.onrender.com/', available: true },
    description: 'A personal safety platform that compares walking routes by risk, encrypts evidence on the device and shares it through expiring links.',
    technologies: ['React', 'TypeScript', 'Express', 'Cloudinary', 'OpenStreetMap'],
    githubUrl: 'https://github.com/shreyabyte/Safera-Cloud',
    context: 'HackDays Runner-up · ₹40K Prize',
  },
  {
    group: 'exploration',
    title: 'Yukti',
    description: 'Checks procurement eligibility, verifies documents against simulated registries and records how bidders are scored.',
    technologies: ['Python', 'FastAPI', 'Pandas', 'React', 'TypeScript'],
    githubUrl: 'https://github.com/shreyabyte/Yukti',
  },
  {
    group: 'exploration',
    title: 'Pitch Perfect',
    description: 'Groups IPL batters by playing style using feature engineering and K-means clustering.',
    technologies: ['Python', 'Pandas', 'Scikit-learn'],
    githubUrl: 'https://github.com/shreyabyte/pitch_perfect',
  },
  {
    group: 'exploration',
    title: 'Autonomous Robot Reasoning',
    description: 'Explores robot decisions under uncertainty through Monte Carlo simulations, Bayesian inference and probability paradoxes.',
    technologies: ['Python', 'Matplotlib', 'Pytest'],
    githubUrl: 'https://github.com/shreyabyte/Autonomous-Robot-Decision-Reasoning',
  },
  {
    group: 'archive',
    title: 'Gesture Music',
    description: 'A virtual piano controlled by hand gestures using computer vision.',
    technologies: [],
    githubUrl: 'https://github.com/shreyabyte/gesture_music',
  },
  {
    group: 'archive',
    title: 'Hackbridge',
    description: 'A hackathon project for HackArena.',
    technologies: [],
    githubUrl: 'https://github.com/shreyabyte/Technominds_Hackbridge',
  },
  {
    group: 'archive',
    title: 'KiranaConnect',
    description: 'A hyperlocal marketplace concept.',
    technologies: [],
    githubUrl: 'https://github.com/shreyabyte/KiranaConnect',
  },
];
