export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string; // Detailed description for modal
  features?: string[]; // List of key features
  tags: string[];
  imageUrl: string;
  link: string;
  github?: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'AI/ML' | 'Data Science' | 'Tools & Platforms' | 'Programming';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isTyping?: boolean;
}

export interface SocialLink {
  platform: string;
  url: string;
  iconName: string;
}