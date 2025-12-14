import type { ResumeData } from './types';

const STORAGE_KEY = 'resumeData';

export const saveToLocalStorage = (data: ResumeData) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
};

export const loadFromLocalStorage = (): ResumeData | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return null;
  }
};

export const clearLocalStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear localStorage:', error);
  }
};

export const getInitialResumeData = (): ResumeData => {
  return {
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
    },
    experience: [],
    education: [],
    skills: [],
    certifications: [],
    languages: [],
    projects: [],
    socialLinks: [],
    volunteer: [],
    awards: [],
    selectedTemplate: 'modern',
    customization: {
      accentColor: '#2563eb',
      fontFamily: 'default',
      visibleSections: {
        experience: true,
        education: true,
        skills: true,
        certifications: true,
        languages: false,
        projects: false,
        socialLinks: false,
        volunteer: false,
        awards: false,
      },
    },
  };
};
