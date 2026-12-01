import {
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  Globe2,
  Monitor,
  Network,
  ServerCog,
  type LucideIcon,
} from 'lucide-react';

export interface NavLink {
  id: string;
  label: string;
}

export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export interface TimelineEntry {
  title: string;
  organization: string;
  period: string;
  details: string[];
  tag?: string;
}

export interface EducationModule {
  name: string;
  icon: LucideIcon;
}

export interface EducationDetails {
  degree: string;
  institution: string;
  duration: string;
  modules: EducationModule[];
  finalYearProject: {
    title: string;
    description: string;
  };
}

export const navLinks: NavLink[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const highlights = [
  {
    title: 'Computer Science',
    description: 'A solid foundation in algorithms, data structures and software engineering principles.',
  },
  {
    title: 'Problem Solving',
    description: 'I break complex challenges into clear steps and build practical solutions that work.',
  },
  {
    title: 'Software Development',
    description: 'From interface design to backend logic, I care about code that is readable and maintainable.',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend & Mobile',
    icon: Monitor,
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'React Native'],
  },
  {
    title: 'Backend & Data',
    icon: Database,
    skills: ['Python', 'Django', 'PostgreSQL'],
  },
  {
    title: 'Tools & Collaboration',
    icon: GitBranch,
    skills: ['Git', 'GitHub'],
  },
];

export const education: EducationDetails = {
  degree: 'Bachelor of Science in Computer Science',
  institution: 'State University of Zanzibar (SUZA)',
  duration: '2023 – 2026',
  modules: [
    { name: 'Software Engineering', icon: Code2 },
    { name: 'Database Management Systems', icon: Database },
    { name: 'Web Development', icon: Globe2 },
    { name: 'Computer Networks', icon: Network },
    { name: 'Data Structures and Algorithms', icon: ServerCog },
    { name: 'Artificial Intelligence', icon: BrainCircuit },
  ],
  finalYearProject: {
    title: 'Laboratory Information Management System (LIMS)',
    description:
      'Developed a Laboratory Information Management System (LIMS) designed to improve laboratory operations through sample registration, sample testing, results management, and permit management. The system also includes functionality for monitoring expiry dates of laboratory chemicals and other relevant items, helping users identify expired materials and manage laboratory resources more effectively.',
  },
};

export const experience: TimelineEntry[] = [
  {
    title: 'Know Your Religion – Web Development Project',
    organization: 'State University of Zanzibar (SUZA)',
    period: '2024',
    tag: 'Academic Project',
    details: [
      'Participated in developing a web-based project focused on providing educational information about religions and helping users learn about and understand different religious beliefs.',
    ],
  },
  {
    title: 'Research Permit Management System',
    organization: 'Zanzibar Fisheries and Marine Resources Research Institute (ZAFIRI)',
    period: '2025',
    tag: 'Project Experience',
    details: [
      'Participated in developing a digital system designed to simplify research permit issuance and improve permit application and management processes.',
    ],
  },
];
