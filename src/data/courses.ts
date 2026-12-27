import { AudioLines, Briefcase, ChartColumn, CodeXml, Globe, Mic, Sparkles, Workflow, type LucideIcon } from 'lucide-react';

/** Proposed adult courses. Fill in duration, level and class times once confirmed. */
export type Audience = 'freelancers' | 'professionals';

export interface Course {
  title: string;
  audience: Audience;
  icon: LucideIcon;
  learn: string[];
  duration?: string;
  level?: string;
  classTimes?: string;
  /** e.g. '৳2,000 / month'. Shown on the course page. */
  price?: string;
}

export const audiences: { id: Audience; label: string; hint: string }[] = [
  { id: 'freelancers', label: 'Freelancers', hint: 'Build skills to win and deliver work' },
  { id: 'professionals', label: 'Working Professionals', hint: 'Upskill alongside your job' },
];

export const courses: Course[] = [
  { audience: 'freelancers', icon: Briefcase, title: 'Computer & Office Skills', learn: ['Documents, spreadsheets and slides', 'Email and online collaboration', 'Safe, organised file handling'] },
  { audience: 'freelancers', icon: CodeXml, title: 'Web Development Basics', learn: ['HTML and CSS', 'JavaScript fundamentals', 'Publishing a simple website'] },
  { audience: 'freelancers', icon: Globe, title: 'Freelancing & Portfolio Building', learn: ['Choosing a service to offer', 'Presenting work in a portfolio', 'Proposals and client communication'] },
  { audience: 'freelancers', icon: Mic, title: 'Spoken English & Client Communication', learn: ['Everyday and workplace English', 'Introducing yourself with confidence', 'Mock client call practice'] },
  { audience: 'professionals', icon: Sparkles, title: 'AI Tools & Prompt Writing for Work', learn: ['Writing clear prompts', 'Checking AI output', 'Privacy and responsible use'] },
  { audience: 'professionals', icon: ChartColumn, title: 'Python & Data Analysis', learn: ['Python fundamentals', 'Cleaning and summarising data', 'Simple charts and reports'] },
  { audience: 'professionals', icon: Workflow, title: 'Automating Routine Tasks', learn: ['Spotting repetitive work', 'Scripts and no-code tools', 'Testing automations safely'] },
  { audience: 'professionals', icon: AudioLines, title: 'Arabic, Japanese or Mandarin Basics', learn: ['Sounds and script', 'Greetings and useful phrases', 'Simple workplace conversations'] },
];
