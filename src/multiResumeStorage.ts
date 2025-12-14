import type { ResumeData } from './types';

export interface SavedResume {
  id: string;
  name: string;
  data: ResumeData;
  lastModified: number;
  createdAt: number;
}

const STORAGE_KEY = 'saved_resumes';
const ACTIVE_RESUME_KEY = 'active_resume_id';

export const getAllResumes = (): SavedResume[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch {
    return [];
  }
};

export const saveResume = (resume: SavedResume): void => {
  const resumes = getAllResumes();
  const existingIndex = resumes.findIndex((r) => r.id === resume.id);

  if (existingIndex >= 0) {
    resumes[existingIndex] = { ...resume, lastModified: Date.now() };
  } else {
    resumes.push(resume);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes));
};

export const deleteResume = (id: string): void => {
  const resumes = getAllResumes();
  const filtered = resumes.filter((r) => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const getResumeById = (id: string): SavedResume | null => {
  const resumes = getAllResumes();
  return resumes.find((r) => r.id === id) || null;
};

export const duplicateResume = (id: string, newName: string): SavedResume | null => {
  const original = getResumeById(id);
  if (!original) return null;

  const newResume: SavedResume = {
    ...original,
    id: Date.now().toString(),
    name: newName,
    createdAt: Date.now(),
    lastModified: Date.now(),
  };

  saveResume(newResume);
  return newResume;
};

export const getActiveResumeId = (): string | null => {
  return localStorage.getItem(ACTIVE_RESUME_KEY);
};

export const setActiveResumeId = (id: string): void => {
  localStorage.setItem(ACTIVE_RESUME_KEY, id);
};

export const clearActiveResumeId = (): void => {
  localStorage.removeItem(ACTIVE_RESUME_KEY);
};
