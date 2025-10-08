import type { LucideIcon } from "lucide-react";

export type Skill = {
  name: string;
  level: number;
};

export type SkillCategory = {
  category: string;
  icon: LucideIcon;
  skills: Skill[];
};

export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  imageHint: string;
  liveUrl?: string;
  sourceUrl?: string;
};
