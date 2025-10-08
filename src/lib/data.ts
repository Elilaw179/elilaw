import { Project, SkillCategory } from '@/lib/types';
import { Briefcase, Code, Database, Server, Settings, Palette } from 'lucide-react';

export const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend',
    icon: Palette,
    skills: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 90 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
    ],
  },
  {
    category: 'Backend',
    icon: Server,
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 80 },
      { name: 'REST APIs', level: 90 },
      { name: 'GraphQL', level: 75 },
    ],
  },
  {
    category: 'Databases',
    icon: Database,
    skills: [
      { name: 'PostgreSQL', level: 80 },
      { name: 'MongoDB', level: 85 },
      { name: 'Firebase', level: 90 },
      { name: 'Redis', level: 70 },
    ],
  },
  {
    category: 'DevOps & Tools',
    icon: Settings,
    skills: [
        { name: 'Docker', level: 80 },
        { name: 'Git & GitHub', level: 95 },
        { name: 'Vercel', level: 90 },
        { name: 'CI/CD', level: 75 },
    ],
  },
  {
    category: 'Programming Languages',
    icon: Code,
    skills: [
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Python', level: 75 },
      { name: 'SQL', level: 80 },
    ],
  },
    {
    category: 'Professional',
    icon: Briefcase,
    skills: [
      { name: 'Agile Methodologies', level: 90 },
      { name: 'Problem Solving', level: 95 },
      { name: 'Team Collaboration', level: 95 },
      { name: 'Project Management', level: 85 },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'E-commerce Platform',
    description: 'A full-stack e-commerce solution with features like product catalog, user authentication, shopping cart, and Stripe integration for payments.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Stripe', 'PostgreSQL'],
    imageUrl: '...', // will be fetched from placeholder-images.json
    imageHint: 'web app',
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    id: 'project-2',
    title: 'Task Management App',
    description: 'A collaborative task management tool with real-time updates, drag-and-drop boards, and user notifications, built with Firebase.',
    technologies: ['React', 'Firebase', 'Tailwind CSS', 'Framer Motion'],
    imageUrl: '...',
    imageHint: 'dashboard interface',
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    id: 'project-3',
    title: 'Real-time Chat Application',
    description: 'A responsive real-time chat application using WebSockets, allowing for instant messaging, group chats, and online user status.',
    technologies: ['Node.js', 'Express.js', 'Socket.IO', 'React'],
    imageUrl: '...',
    imageHint: 'chat application',
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    id: 'project-4',
    title: 'Developer Portfolio Template',
    description: 'A sleek, modern, and easily customizable portfolio template for developers, built with Next.js and designed for performance and aesthetics.',
    technologies: ['Next.js', 'Tailwind CSS', 'TypeScript', 'GenAI'],
    imageUrl: '...',
    imageHint: 'portfolio design',
    liveUrl: '#',
    sourceUrl: '#',
  },
];
