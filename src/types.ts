export type TemplateType = 'modern' | 'classic' | 'minimal' | 'creative' | 'professional' | 'elegant' | 'compact' | 'detailed';

export interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    summary: string;
  };
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  certifications: Certification[];
  languages: Language[];
  projects: Project[];
  socialLinks: SocialLink[];
  volunteer: VolunteerWork[];
  awards: Award[];
  selectedTemplate: TemplateType;
  customization: {
    accentColor: string;
    fontFamily: 'default' | 'sans' | 'serif' | 'mono';
    visibleSections: {
      experience: boolean;
      education: boolean;
      skills: boolean;
      certifications: boolean;
      languages: boolean;
      projects: boolean;
      socialLinks: boolean;
      volunteer: boolean;
      awards: boolean;
    };
  };
}

export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  startDate: string;
  endDate: string;
  currentlyWorking: boolean;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  graduationDate: string;
}

export interface Skill {
  id: string;
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
}

export interface Language {
  id: string;
  name: string;
  proficiency: 'basic' | 'intermediate' | 'fluent' | 'native';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  link: string;
  technologies: string;
}

export interface SocialLink {
  id: string;
  platform: 'linkedin' | 'github' | 'portfolio' | 'website' | 'other';
  url: string;
}

export interface VolunteerWork {
  id: string;
  organization: string;
  position: string;
  startDate: string;
  endDate: string;
  currentlyVolunteering: boolean;
  description: string;
}

export interface Award {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
}
