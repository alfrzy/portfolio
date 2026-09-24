export interface Profile {
  name: string;
  email: string;
  phone: string;
  location: string;
  field: string;
  university: string;
  program: string;
  yearEntry: number;
  yearGraduation: number;
  gpa: number;
  predicate: string;
  about: string;
  socialLinks: {
    github: string;
    linkedin: string;
    instagram: string;
  };
}

export interface Skill {
  languages: string[];
  frontend: string[];
  backend: string[];
  database: string[];
  tools: string[];
  softSkills: {
    teamwork: number;
    problemSolving: number;
    communication: number;
    fastLearning: number;
    adaptability: number;
  };
}

export interface WorkExperience {
  companyName: string;
  role: string;
  period: string;
  description: string;
}

export interface Education {
  relevantCourses: string[];
  workExperience: WorkExperience[];
}

export interface Project {
  id: number;
  name: string;
  description: string;
  techStack: string[];
  github: string;
  icon: string;
  gradient: string;
}

export interface PortfolioData {
  name: string;
  email: string;
  phone: string;
  location: string;
  field: string;
  university: string;
  program: string;
  yearEntry: number;
  yearGraduation: number;
  gpa: number;
  predicate: string;
  about: string;
  socialLinks: {
    github: string;
    linkedin: string;
    instagram: string;
  };
  skills: Skill;
  education: Education;
  projects: Project[];
}
