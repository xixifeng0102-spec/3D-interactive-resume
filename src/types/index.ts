export type NodeType = 'education' | 'experience' | 'project' | 'skill';
export type SkillCategory = 'language' | 'framework' | 'database' | 'tool' | 'cloud' | 'devops' | 'technology';
export type ConnectionType = 'uses' | 'learned' | 'related' | 'deployed_on';

export interface ResumeNode {
  id: string;
  type: NodeType;
  position: { x: number; y: number; z: number };
  importance: number;
  // Education
  school?: string;
  degree?: string;
  gpa?: string;
  coursework?: string[];
  // Experience
  company?: string;
  role?: string;
  type_tag?: string;
  // Project
  name?: string;
  description?: string;
  // Skill
  category?: SkillCategory;
  proficiency?: number;
  subskills?: string[];
  // Common
  duration?: string;
  location?: string;
  highlights?: string[];
  technologies?: string[];
}

export interface Connection {
  from: string;
  to: string;
  strength: number;
  type: ConnectionType;
}

export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
}

export interface ResumeData {
  personal: PersonalInfo;
  nodes: ResumeNode[];
  connections: Connection[];
}
