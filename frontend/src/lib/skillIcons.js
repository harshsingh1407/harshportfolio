import {
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiBootstrap,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiFirebase,
  SiPython,
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
  SiFigma,
  SiVercel,
  SiNetlify,
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import { Code2 } from 'lucide-react';

export const SKILL_ICON_MAP = {
  html5: { label: 'HTML5', icon: SiHtml5, defaultColor: '#E34F26' },
  css3: { label: 'CSS3', icon: SiCss3, defaultColor: '#1572B6' },
  tailwind: { label: 'Tailwind CSS', icon: SiTailwindcss, defaultColor: '#38BDF8' },
  bootstrap: { label: 'Bootstrap', icon: SiBootstrap, defaultColor: '#7952B3' },
  javascript: { label: 'JavaScript', icon: SiJavascript, defaultColor: '#F7DF1E' },
  typescript: { label: 'TypeScript', icon: SiTypescript, defaultColor: '#3178C6' },
  react: { label: 'React', icon: SiReact, defaultColor: '#61DAFB' },
  nextjs: { label: 'Next.js', icon: SiNextdotjs, defaultColor: '#FFFFFF' },
  redux: { label: 'Redux', icon: SiRedux, defaultColor: '#764ABC' },
  vite: { label: 'Vite', icon: SiVite, defaultColor: '#646CFF' },
  nodejs: { label: 'Node.js', icon: SiNodedotjs, defaultColor: '#5FA04E' },
  express: { label: 'Express', icon: SiExpress, defaultColor: '#E4E4E7' },
  mongodb: { label: 'MongoDB', icon: SiMongodb, defaultColor: '#47A248' },
  postgresql: { label: 'PostgreSQL', icon: SiPostgresql, defaultColor: '#4169E1' },
  mysql: { label: 'MySQL', icon: SiMysql, defaultColor: '#4479A1' },
  firebase: { label: 'Firebase', icon: SiFirebase, defaultColor: '#FFCA28' },
  python: { label: 'Python', icon: SiPython, defaultColor: '#3776AB' },
  docker: { label: 'Docker', icon: SiDocker, defaultColor: '#2496ED' },
  git: { label: 'Git', icon: SiGit, defaultColor: '#F05032' },
  github: { label: 'GitHub', icon: SiGithub, defaultColor: '#FFFFFF' },
  vscode: { label: 'VS Code', icon: VscCode, defaultColor: '#007ACC' },
  postman: { label: 'Postman', icon: SiPostman, defaultColor: '#FF6C37' },
  figma: { label: 'Figma', icon: SiFigma, defaultColor: '#F24E1E' },
  vercel: { label: 'Vercel', icon: SiVercel, defaultColor: '#FFFFFF' },
  netlify: { label: 'Netlify', icon: SiNetlify, defaultColor: '#00C7B7' },
  code: { label: 'Generic Code', icon: Code2, defaultColor: '#38BDF8' },
};

export const SKILL_ICON_OPTIONS = Object.entries(SKILL_ICON_MAP).map(([key, val]) => ({
  key,
  label: val.label,
  defaultColor: val.defaultColor,
}));

export const getSkillIcon = (iconKey) => {
  return (SKILL_ICON_MAP[iconKey] || SKILL_ICON_MAP.code).icon;
};
