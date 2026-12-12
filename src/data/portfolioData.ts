export type ProjectCategory = 'All' | 'Full-Stack' | 'AI & Media' | 'Frontend';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  cover: string;
  link: string;
  tech: string[];
  summary: string;
  highlights: string[];
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend & Data' | 'Tooling';
  summary: string;
  projectIds: string[];
}

export const PROFILE = {
  name: 'Kedir Nasir',
  firstName: 'Kedir',
  lastName: 'Nasir',
  role: 'Full-Stack Developer',
  location: 'Addis Ababa, Ethiopia',
  availability: 'Available for Work',
  headlineTop: 'DESIGNING THE',
  headlineBottom: 'DIGITAL EXPERIENCE.',
  intro:
    "I'm Kedir Nasir — a developer passionate about building beautiful, intelligent, and high-performance digital experiences.",
  bio: 'A developer from Addis Ababa, Ethiopia. I love writing neat, fast code and staying updated with the newest tech tools. This helps me specialize in React, Next.js, and Full Stack development.',
  email: 'kedir.nasir.mohammed@gmail.com',
  github: 'https://github.com/kedir21',
  linkedin: 'https://www.linkedin.com/in/kedir-nasir/',
  telegram: 'https://t.me/kna21',
  cvUrl: '/cv.pdf',
  portraitUrl: '/assets/aistudio/WhatsApp_Image_2025-12-21_at_11.17.33_PM_ad508f06.jpeg',
  fallbackPortraitUrl: '/p.jpg',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'amazon-clone',
    index: '01',
    title: 'Amazon Clone',
    subtitle: 'Full-Stack E-Commerce Store',
    category: 'Full-Stack',
    cover: '/amazonClone.png',
    link: 'https://clone-6d4b4.firebaseapp.com/',
    tech: ['React', 'Firebase', 'Stripe', 'JavaScript'],
    summary:
      'Built an Amazon e-commerce store clone using React with a complete shopping cart flow, user authentication, and functional online payment processing via Stripe across front and back end.',
    highlights: [
      'Stripe online payment processing and checkout workflow',
      'Firebase user authentication and order persistence',
      'Dynamic cart state and responsive storefront layout',
    ],
  },
  {
    id: 'ai-summarizer',
    index: '02',
    title: 'AI Summarizer',
    subtitle: 'OpenAI Text & Article Summarizer',
    category: 'AI & Media',
    cover: '/openAiSummerizer.png',
    link: 'https://lighthearted-peony-04f64f.netlify.app/',
    tech: ['React', 'Bootstrap', 'OpenAI', 'Vite'],
    summary:
      'Developed an AI summarization tool using the OpenAI API, enabling users to automatically summarize long texts and web articles in a quick and efficient manner.',
    highlights: [
      'Automated article extraction powered by OpenAI API',
      'Fast React + Vite client architecture with clean summary history',
      'Responsive interface designed for effortless reading',
    ],
  },
  {
    id: 'zoom-clone',
    index: '03',
    title: 'Zoom Clone',
    subtitle: 'Real-Time Video Conferencing',
    category: 'Full-Stack',
    cover: '/zoomclone.png',
    link: 'https://zoom-clone-next.vercel.app/',
    tech: ['React', 'Next.js', 'TypeScript'],
    summary:
      'Built a Zoom replica featuring an online video streaming service where two or more users can connect online to meet face-to-face in real time.',
    highlights: [
      'Multi-user online video meeting rooms built with Next.js & TypeScript',
      'Live face-to-face audio/video streaming controls',
      'Responsive room sharing and meeting interface',
    ],
  },
  {
    id: 'evangadi-forum',
    index: '04',
    title: 'Evangadi Forum',
    subtitle: 'Full-Stack Q&A Community',
    category: 'Full-Stack',
    cover: '/evangadiForum.png',
    link: 'https://forum-frontend-7wi.pages.dev/login',
    tech: ['React', 'Node.js', 'MySQL'],
    summary:
      'Full-stack developer Q&A forum application built with a React frontend, Node.js backend API, and relational MySQL database for user authentication, questions, and answers.',
    highlights: [
      'Full-stack React, Node.js, and MySQL relational data flow',
      'Protected user login and registration workflow',
      'Structured question threads and community answers',
    ],
  },
  {
    id: 'apple-clone',
    index: '05',
    title: 'Apple Clone',
    subtitle: 'Multi-Page Brand Recreation',
    category: 'Frontend',
    cover: '/appleClone.png',
    link: 'https://644be8cc5394690053711363--coruscating-choux-8db943.netlify.app/',
    tech: ['React', 'Bootstrap', 'JavaScript'],
    summary:
      "Recreated Apple's website using modular React components for pages and sections with full functional routing, integrating Apple's YouTube channel and latest news via REST API.",
    highlights: [
      'Modular React component architecture with full routing',
      'Live YouTube channel and news integration via REST API',
      'Responsive multi-section product showcase',
    ],
  },
  {
    id: 'netflix-clone',
    index: '06',
    title: 'Netflix Clone',
    subtitle: 'Movies & TV Streaming Service',
    category: 'AI & Media',
    cover: '/netflixClone.jpg',
    link: 'https://netflixcloneapp-82223.firebaseapp.com/',
    tech: ['React', 'TMDB', 'YouTube'],
    summary:
      'Built a Netflix-style online movies and TV shows streaming service interface consuming TMDB movie data with interactive trailer playback via YouTube.',
    highlights: [
      'Live movie and TV catalog integration via TMDB API',
      'Embedded YouTube trailer playback on title selection',
      'Hosted on Firebase with smooth genre carousel browsing',
    ],
  },
  {
    id: 'instagram-clone',
    index: '07',
    title: 'Instagram Clone',
    subtitle: 'Social Web Application',
    category: 'Frontend',
    cover: '/instagramClone.png',
    link: 'https://insta-clone-nextjs.vercel.app/',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    summary:
      'Developed a functional Instagram clone showcasing modern web application development and UI/UX design with responsive layouts and interactive user feeds.',
    highlights: [
      'Responsive social feed layout built with React and Tailwind CSS',
      'Interactive UI components for seamless user experience',
      'Clean modern styling across mobile and desktop viewports',
    ],
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    summary: 'Component-driven UI engineering powering all seven production applications.',
    projectIds: [
      'amazon-clone',
      'ai-summarizer',
      'zoom-clone',
      'evangadi-forum',
      'apple-clone',
      'netflix-clone',
      'instagram-clone',
    ],
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend',
    summary: 'Full-stack React framework for routing, fast page transitions, and Vercel deployments.',
    projectIds: ['zoom-clone', 'instagram-clone'],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    summary: 'Utility-first styling architecture for crisp, responsive layouts and clean design systems.',
    projectIds: ['instagram-clone'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    summary: 'Modern ES6+ application logic, asynchronous API handling, and DOM interactivity.',
    projectIds: ['amazon-clone', 'apple-clone', 'instagram-clone'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend & Data',
    summary: 'Server-side JavaScript runtime powering REST APIs, authentication, and video services.',
    projectIds: ['evangadi-forum', 'zoom-clone'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Backend & Data',
    summary: 'Relational SQL database schemas for structured user accounts, threads, and persistence.',
    projectIds: ['evangadi-forum'],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Backend & Data',
    summary: 'Document-oriented NoSQL data modeling for flexible full-stack web applications.',
    projectIds: [],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Backend & Data',
    summary: 'Postgres backend-as-a-service for rapid authentication, storage, and real-time data.',
    projectIds: [],
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tooling',
    summary: 'Version control, branching workflows, and continuous deployment via GitHub.',
    projectIds: [
      'amazon-clone',
      'ai-summarizer',
      'zoom-clone',
      'evangadi-forum',
      'apple-clone',
      'netflix-clone',
      'instagram-clone',
    ],
  },
];
