import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Admin } from '../models/Admin.js';
import { Media } from '../models/Media.js';
import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Experience } from '../models/Experience.js';
import { Certificate } from '../models/Certificate.js';
import { Resume } from '../models/Resume.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ASSETS_DIR = path.resolve(__dirname, '../../../frontend/src/assets');

const MIME_MAP = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
};

const loadAsset = async (filename, folder) => {
  const fullPath = path.join(ASSETS_DIR, filename);
  if (!fs.existsSync(fullPath)) {
    console.warn(`Asset not found: ${fullPath}`);
    return null;
  }
  const buffer = fs.readFileSync(fullPath);
  const ext = path.extname(filename).toLowerCase();
  const mimeType = MIME_MAP[ext] || 'application/octet-stream';
  return Media.create({
    originalName: filename,
    mimeType,
    size: buffer.length,
    data: buffer,
    folder,
  });
};

const SEED_PROJECTS = [
  {
    name: 'RentFix',
    subtitle: 'Landlord & Tenant Management System',
    description:
      'A Next.js issue management platform where tenants report room-related maintenance requests and landlords track, prioritize, and resolve issues through a centralized dashboard.',
    tech: ['Next.js', 'Tailwind CSS', 'React'],
    category: 'Full-Stack',
    featured: true,
    liveLink: 'https://rent-fix.vercel.app/',
    githubLink: 'https://github.com/harshsingh1407/RentFix',
    asset: 'rentfix.png',
    hasBrowserChrome: true,
    order: 1,
  },
  {
    name: 'InterviewEdge',
    subtitle: 'AI-Based Interview Preparation Platform',
    description:
      'A full-stack MERN platform featuring user authentication, personalized AI-generated interview questions, concept deep-dives, and progress tracking powered by dynamic APIs.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind CSS'],
    category: 'Full-Stack',
    featured: true,
    liveLink: 'https://interviewedge.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/INTERVIEWPREP',
    asset: 'interviewedge.jpg',
    hasBrowserChrome: true,
    order: 2,
  },
  {
    name: 'UTube',
    subtitle: 'YouTube Clone',
    description:
      'Responsive video streaming interface with category navigation, search bar, and clean dark viewing layout built in React.',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    category: 'React',
    featured: false,
    liveLink: 'https://utube14.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/Youtube',
    asset: 'utube.png',
    hasBrowserChrome: true,
    order: 3,
  },
  {
    name: 'SceneStream',
    subtitle: 'Movie Discovery App',
    description:
      'Real-time movie and series search app displaying posters, release years, and media categories with a sleek dark interface.',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    category: 'React',
    featured: false,
    liveLink: 'https://scenestream.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/SceneStream',
    asset: 'scenestream.png',
    hasBrowserChrome: true,
    order: 4,
  },
  {
    name: 'QuickCart',
    subtitle: 'E-Commerce Storefront',
    description:
      'Online shopping platform with category browsing, featured brand sliders, search, and Firebase-backed authentication flow.',
    tech: ['HTML', 'Bootstrap', 'JavaScript', 'Firebase'],
    category: 'Web Apps',
    featured: false,
    liveLink: 'https://quickcart14.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/Quickcart',
    asset: 'quickcart.png',
    hasBrowserChrome: true,
    order: 5,
  },
  {
    name: 'Weather App',
    subtitle: 'Live Weather Forecast',
    description:
      'City-based real-time weather lookup powered by external REST APIs with instant search and clean status display.',
    tech: ['HTML', 'CSS', 'JavaScript', 'REST API'],
    category: 'Web Apps',
    featured: false,
    liveLink: 'https://weatherapp-14.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/weather',
    asset: 'weather.png',
    hasBrowserChrome: true,
    order: 6,
  },
  {
    name: 'Tic-Tac-Toe',
    subtitle: 'Interactive Browser Game',
    description:
      'Classic two-player Tic-Tac-Toe game featuring clean win-detection logic and instant restart controls.',
    tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    category: 'Games',
    featured: false,
    liveLink: 'https://tictac14.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/tic-tac-toe',
    asset: 'tictactoe.png',
    hasBrowserChrome: true,
    order: 7,
  },
  {
    name: 'Rock-Paper-Scissors',
    subtitle: 'Interactive Browser Game',
    description:
      'Player vs. computer game with live score tracking, randomized rounds, and instant outcome feedback.',
    tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    category: 'Games',
    featured: false,
    liveLink: 'https://rockpaper14.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/rock-paper-scissor',
    asset: 'rockpaperscissor.png',
    hasBrowserChrome: true,
    order: 8,
  },
  {
    name: 'MyFlix',
    subtitle: 'Netflix Landing Clone',
    description:
      'Pixel-focused recreation of the Netflix landing experience with responsive grids and modern typography.',
    tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    category: 'Clones',
    featured: false,
    liveLink: 'https://myflix1407.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/myflix',
    asset: 'myflix.jpg',
    hasBrowserChrome: true,
    order: 9,
  },
  {
    name: 'Uber Clone',
    subtitle: 'Ride-Booking UI Clone',
    description:
      'Responsive clone of Uber’s ride request homepage featuring booking tabs, navigation bar, and clean layouts.',
    tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    category: 'Clones',
    featured: false,
    liveLink: 'https://uber14.netlify.app/',
    githubLink: 'https://github.com/harshsingh1407/uber',
    asset: 'uber.png',
    hasBrowserChrome: true,
    order: 10,
  },
];

const SEED_SKILLS = [
  { name: 'HTML5', category: 'Frontend Engineering', iconKey: 'html5', color: '#E34F26', order: 1 },
  { name: 'CSS3', category: 'Frontend Engineering', iconKey: 'css3', color: '#1572B6', order: 2 },
  { name: 'Tailwind CSS', category: 'Frontend Engineering', iconKey: 'tailwind', color: '#38BDF8', order: 3 },
  { name: 'Bootstrap', category: 'Frontend Engineering', iconKey: 'bootstrap', color: '#7952B3', order: 4 },
  { name: 'JavaScript', category: 'Frontend Engineering', iconKey: 'javascript', color: '#F7DF1E', order: 5 },
  { name: 'React.js', category: 'Frontend Engineering', iconKey: 'react', color: '#61DAFB', order: 6 },
  { name: 'Next.js', category: 'Frontend Engineering', iconKey: 'nextjs', color: '#FFFFFF', order: 7 },
  { name: 'Node.js', category: 'Backend & Databases', iconKey: 'nodejs', color: '#5FA04E', order: 8 },
  { name: 'Express.js', category: 'Backend & Databases', iconKey: 'express', color: '#E4E4E7', order: 9 },
  { name: 'MongoDB', category: 'Backend & Databases', iconKey: 'mongodb', color: '#47A248', order: 10 },
  { name: 'Firebase', category: 'Backend & Databases', iconKey: 'firebase', color: '#FFCA28', order: 11 },
  { name: 'Git', category: 'Tools & Workflow', iconKey: 'git', color: '#F05032', order: 12 },
  { name: 'GitHub', category: 'Tools & Workflow', iconKey: 'github', color: '#FFFFFF', order: 13 },
  { name: 'VS Code', category: 'Tools & Workflow', iconKey: 'vscode', color: '#007ACC', order: 14 },
  { name: 'Postman', category: 'Tools & Workflow', iconKey: 'postman', color: '#FF6C37', order: 15 },
];

const SEED_EXPERIENCES = [
  {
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
    order: 1,
  },
  {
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
    order: 2,
  },
];

const SEED_CERTIFICATES = [
  {
    cname: 'Frontend Developer (React)',
    publisher: 'HackerRank',
    badge: 'Role Certification',
    viewLink: 'https://www.hackerrank.com/certificates/iframe/2a160f92a90d',
    asset: 'reactcertificate.jpg',
    order: 1,
  },
  {
    cname: 'Node.js Skill Certification',
    publisher: 'HackerRank',
    badge: 'Skill Verified',
    viewLink: 'https://www.hackerrank.com/certificates/iframe/e8bcfc823cef',
    asset: 'node.png',
    order: 2,
  },
  {
    cname: 'JavaScript Intermediate',
    publisher: 'Cisco Networking Academy',
    badge: 'Verified',
    viewLink:
      'https://www.netacad.com/certificates?issuanceId=ebf5148b-b17b-40de-bf4e-2ff42ebf9f30',
    asset: 'javascript.png',
    order: 3,
  },
  {
    cname: 'HTML Fundamentals',
    publisher: 'Great Learning',
    badge: 'Completed',
    viewLink:
      'https://www.mygreatlearning.com/certificate/YQZTCCAU?referrer_code=GLCT-LWEZTAGA',
    asset: 'html.jpeg',
    order: 4,
  },
  {
    cname: 'CSS Essentials',
    publisher: 'Great Learning',
    badge: 'Completed',
    viewLink:
      'https://www.mygreatlearning.com/certificate/FJNKRZAG?referrer_code=GLCT-LWEZTAGA',
    asset: 'css.jpeg',
    order: 5,
  },
];

const runSeed = async () => {
  await connectDB();

  // 1. Admin user
  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || '';
  if (!adminEmail || !adminPassword) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env before seeding.');
  }

  const passwordHash = await bcrypt.hash(adminPassword, 12);
  await Admin.findOneAndUpdate(
    { email: adminEmail },
    { email: adminEmail, passwordHash, name: 'Harsh Singh', role: 'admin' },
    { upsert: true, new: true }
  );
  console.log(`Admin ready: ${adminEmail}`);

  // 2. Projects
  if ((await Project.countDocuments()) === 0) {
    for (const item of SEED_PROJECTS) {
      const { asset, ...fields } = item;
      const media = await loadAsset(asset, 'projects');
      await Project.create({ ...fields, mediaId: media?._id || null });
    }
    console.log(`Seeded ${SEED_PROJECTS.length} projects.`);
  } else {
    console.log('Projects collection already populated — skipping.');
  }

  // 3. Skills
  if ((await Skill.countDocuments()) === 0) {
    await Skill.insertMany(SEED_SKILLS);
    console.log(`Seeded ${SEED_SKILLS.length} skills.`);
  } else {
    console.log('Skills collection already populated — skipping.');
  }

  // 4. Experience
  if ((await Experience.countDocuments()) === 0) {
    await Experience.insertMany(SEED_EXPERIENCES);
    console.log(`Seeded ${SEED_EXPERIENCES.length} experiences.`);
  } else {
    console.log('Experiences collection already populated — skipping.');
  }

  // 5. Certificates
  if ((await Certificate.countDocuments()) === 0) {
    for (const item of SEED_CERTIFICATES) {
      const { asset, ...fields } = item;
      const media = await loadAsset(asset, 'certificates');
      await Certificate.create({ ...fields, mediaId: media?._id || null });
    }
    console.log(`Seeded ${SEED_CERTIFICATES.length} certificates.`);
  } else {
    console.log('Certificates collection already populated — skipping.');
  }

  // 6. Resume (single active PDF)
  if (!(await Resume.findOne({ key: 'active' }))) {
    const resumePath = path.join(ASSETS_DIR, 'Harsh_Resume.pdf');
    if (fs.existsSync(resumePath)) {
      const fileData = fs.readFileSync(resumePath);
      await Resume.create({
        key: 'active',
        originalName: 'Harsh_Singh_Resume.pdf',
        mimeType: 'application/pdf',
        size: fileData.length,
        fileData,
      });
      console.log('Seeded active resume PDF.');
    }
  } else {
    console.log('Active resume already exists — skipping.');
  }

  await mongoose.disconnect();
  console.log('Seed complete.');
};

runSeed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
