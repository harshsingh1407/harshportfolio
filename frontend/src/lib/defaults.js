import defaultResumePdf from '../assets/Harsh_Resume.pdf';

import weather from '../assets/weather.png';
import quickcart from '../assets/quickcart.png';
import myflix from '../assets/myflix.jpg';
import rockpaperscissor from '../assets/rockpaperscissor.png';
import scenestream from '../assets/scenestream.png';
import tictactoe from '../assets/tictactoe.png';
import utube from '../assets/utube.png';
import interviewedge from '../assets/interviewedge.jpg';
import uber from '../assets/uber.png';
import rentfix from '../assets/rentfix.png';

import htmlcertificate from '../assets/html.jpeg';
import csscertificate from '../assets/css.jpeg';
import javascriptcertificate from '../assets/javascript.png';
import reactcertificate from '../assets/reactcertificate.jpg';
import nodecertificate from '../assets/node.png';

export const DEFAULT_RESUME_URL = defaultResumePdf;

export const DEFAULT_PROJECTS = [
  {
    _id: 'default-rentfix',
    name: 'RentFix',
    subtitle: 'Landlord & Tenant Management System',
    description:
      'A Next.js issue management platform where tenants report room-related maintenance requests and landlords track, prioritize, and resolve issues through a centralized dashboard.',
    tech: ['Next.js', 'Tailwind CSS', 'React'],
    image: rentfix,
    liveLink: 'https://rent-fix.vercel.app/',
    githubLink: 'https://github.com/harshsingh1407/RentFix',
    category: 'Full-Stack',
    featured: true,
    hasBrowserChrome: true,
  },
  {
    _id: 'default-interviewedge',
    name: 'InterviewEdge',
    subtitle: 'AI-Based Interview Preparation Platform',
    description:
      'A full-stack MERN platform featuring user authentication, personalized AI-generated interview questions, concept deep-dives, and progress tracking powered by dynamic APIs.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind CSS'],
    image: interviewedge,
    liveLink: 'https://interviewedge.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/INTERVIEWPREP',
    category: 'Full-Stack',
    featured: true,
    hasBrowserChrome: true,
  },
  {
    _id: 'default-utube',
    name: 'UTube',
    subtitle: 'YouTube Clone',
    description:
      'Responsive video streaming interface with category navigation, search bar, and clean dark viewing layout built in React.',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    image: utube,
    liveLink: 'https://utube14.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/Youtube',
    category: 'React',
    hasBrowserChrome: true,
  },
  {
    _id: 'default-scenestream',
    name: 'SceneStream',
    subtitle: 'Movie Discovery App',
    description:
      'Real-time movie and series search app displaying posters, release years, and media categories with a sleek dark interface.',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    image: scenestream,
    liveLink: 'https://scenestream.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/SceneStream',
    category: 'React',
    hasBrowserChrome: true,
  },
  {
    _id: 'default-quickcart',
    name: 'QuickCart',
    subtitle: 'E-Commerce Storefront',
    description:
      'Online shopping platform with category browsing, featured brand sliders, search, and Firebase-backed authentication flow.',
    tech: ['HTML', 'Bootstrap', 'JavaScript', 'Firebase'],
    image: quickcart,
    liveLink: 'https://quickcart14.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/Quickcart',
    category: 'Web Apps',
    hasBrowserChrome: true,
  },
  {
    _id: 'default-weather',
    name: 'Weather App',
    subtitle: 'Live Weather Forecast',
    description:
      'City-based real-time weather lookup powered by external REST APIs with instant search and clean status display.',
    tech: ['HTML', 'CSS', 'JavaScript', 'REST API'],
    image: weather,
    liveLink: 'https://weatherapp-14.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/weather',
    category: 'Web Apps',
    hasBrowserChrome: true,
  },
  {
    _id: 'default-tictactoe',
    name: 'Tic-Tac-Toe',
    subtitle: 'Interactive Browser Game',
    description:
      'Classic two-player Tic-Tac-Toe game featuring clean win-detection logic and instant restart controls.',
    tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    image: tictactoe,
    liveLink: 'https://tictac14.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/tic-tac-toe',
    category: 'Games',
    hasBrowserChrome: true,
  },
  {
    _id: 'default-rps',
    name: 'Rock-Paper-Scissors',
    subtitle: 'Interactive Browser Game',
    description:
      'Player vs. computer game with live score tracking, randomized rounds, and instant outcome feedback.',
    tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    image: rockpaperscissor,
    liveLink: 'https://rockpaper14.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/rock-paper-scissor',
    category: 'Games',
    hasBrowserChrome: true,
  },
  {
    _id: 'default-myflix',
    name: 'MyFlix',
    subtitle: 'Netflix Landing Clone',
    description:
      'Pixel-focused recreation of the Netflix landing experience with responsive grids and modern typography.',
    tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    image: myflix,
    liveLink: 'https://myflix1407.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/myflix',
    category: 'Clones',
    hasBrowserChrome: true,
  },
  {
    _id: 'default-uber',
    name: 'Uber Clone',
    subtitle: 'Ride-Booking UI Clone',
    description:
      'Responsive clone of Uber’s ride request homepage featuring booking tabs, navigation bar, and clean layouts.',
    tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    image: uber,
    liveLink: 'https://uber14.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/uber',
    category: 'Clones',
    hasBrowserChrome: true,
  },
];

export const DEFAULT_SKILLS = [
  { _id: 'sk-1', name: 'HTML5', category: 'Frontend Engineering', iconKey: 'html5', color: '#E34F26' },
  { _id: 'sk-2', name: 'CSS3', category: 'Frontend Engineering', iconKey: 'css3', color: '#1572B6' },
  { _id: 'sk-3', name: 'Tailwind CSS', category: 'Frontend Engineering', iconKey: 'tailwind', color: '#38BDF8' },
  { _id: 'sk-4', name: 'Bootstrap', category: 'Frontend Engineering', iconKey: 'bootstrap', color: '#7952B3' },
  { _id: 'sk-5', name: 'JavaScript', category: 'Frontend Engineering', iconKey: 'javascript', color: '#F7DF1E' },
  { _id: 'sk-6', name: 'React.js', category: 'Frontend Engineering', iconKey: 'react', color: '#61DAFB' },
  { _id: 'sk-7', name: 'Next.js', category: 'Frontend Engineering', iconKey: 'nextjs', color: '#FFFFFF' },
  { _id: 'sk-8', name: 'Node.js', category: 'Backend & Databases', iconKey: 'nodejs', color: '#5FA04E' },
  { _id: 'sk-9', name: 'Express.js', category: 'Backend & Databases', iconKey: 'express', color: '#E4E4E7' },
  { _id: 'sk-10', name: 'MongoDB', category: 'Backend & Databases', iconKey: 'mongodb', color: '#47A248' },
  { _id: 'sk-11', name: 'Firebase', category: 'Backend & Databases', iconKey: 'firebase', color: '#FFCA28' },
  { _id: 'sk-12', name: 'Git', category: 'Tools & Workflow', iconKey: 'git', color: '#F05032' },
  { _id: 'sk-13', name: 'GitHub', category: 'Tools & Workflow', iconKey: 'github', color: '#FFFFFF' },
  { _id: 'sk-14', name: 'VS Code', category: 'Tools & Workflow', iconKey: 'vscode', color: '#007ACC' },
  { _id: 'sk-15', name: 'Postman', category: 'Tools & Workflow', iconKey: 'postman', color: '#FF6C37' },
];

export const DEFAULT_EXPERIENCES = [
  {
    _id: 'exp-1',
    role: 'Frontend Developer (OJT)',
    company: 'Frelo',
    period: 'Feb 2026 – Present',
    type: 'Trainee · On-the-Job',
    active: true,
    points: [
      'Developing responsive and user-friendly web interfaces using modern frontend technologies.',
      'Implementing UI designs with attention to detail, fixing bugs, and improving overall website performance.',
    ],
    tags: ['React.js', 'Tailwind CSS', 'UI Implementation', 'Performance'],
  },
  {
    _id: 'exp-2',
    role: 'Full Stack Developer Intern',
    company: 'Vidya Setu',
    period: 'Dec 2025 – Present',
    type: 'Internship',
    active: true,
    points: [
      'Contributing to the development and maintenance of responsive full-stack web applications.',
      'Gaining hands-on experience in frontend & backend development, REST API integration, and database management.',
      'Collaborating with the engineering team to ship new features and enhance application performance.',
    ],
    tags: ['MERN Stack', 'API Integration', 'Database Management', 'Collaboration'],
  },
];

export const DEFAULT_CERTIFICATES = [
  {
    _id: 'cert-1',
    cname: 'Frontend Developer (React)',
    image: reactcertificate,
    publisher: 'HackerRank',
    badge: 'Role Certification',
    viewLink: 'https://www.hackerrank.com/certificates/iframe/2a160f92a90d',
  },
  {
    _id: 'cert-2',
    cname: 'Node.js Skill Certification',
    image: nodecertificate,
    publisher: 'HackerRank',
    badge: 'Skill Verified',
    viewLink: 'https://www.hackerrank.com/certificates/iframe/e8bcfc823cef',
  },
  {
    _id: 'cert-3',
    cname: 'JavaScript Intermediate',
    image: javascriptcertificate,
    publisher: 'Cisco Networking Academy',
    badge: 'Verified',
    viewLink:
      'https://www.netacad.com/certificates?issuanceId=ebf5148b-b17b-40de-bf4e-2ff42ebf9f30',
  },
  {
    _id: 'cert-4',
    cname: 'HTML Fundamentals',
    image: htmlcertificate,
    publisher: 'Great Learning',
    badge: 'Completed',
    viewLink:
      'https://www.mygreatlearning.com/certificate/YQZTCCAU?referrer_code=GLCT-LWEZTAGA',
  },
  {
    _id: 'cert-5',
    cname: 'CSS Essentials',
    image: csscertificate,
    publisher: 'Great Learning',
    badge: 'Completed',
    viewLink:
      'https://www.mygreatlearning.com/certificate/FJNKRZAG?referrer_code=GLCT-LWEZTAGA',
  },
];
