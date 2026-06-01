export interface Developer {
  id: number;
  name: string;
  role: string;
  description: string;
  skills: string[];
  github?: string;
  linkedin?: string;
  email?: string;
  avatarInitials: string;
}