export interface ValidationError {
  field: string;
  message: string;
}

export const validateEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validateUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const validateDateRange = (startDate: string, endDate: string): boolean => {
  if (!startDate || !endDate) return true;
  return new Date(startDate) <= new Date(endDate);
};

export const validatePhone = (phone: string): boolean => {
  const regex = /^[\d\s\-\+\(\)]+$/;
  return regex.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

export const getResumeStatistics = (data: any) => {
  // Defensive defaults to avoid runtime errors when sections are undefined
  const safe = {
    personalInfo: data?.personalInfo ?? {},
    experience: Array.isArray(data?.experience) ? data.experience : [],
    education: Array.isArray(data?.education) ? data.education : [],
    skills: Array.isArray(data?.skills) ? data.skills : [],
    certifications: Array.isArray(data?.certifications) ? data.certifications : [],
    languages: Array.isArray(data?.languages) ? data.languages : [],
    projects: Array.isArray(data?.projects) ? data.projects : [],
    socialLinks: Array.isArray(data?.socialLinks) ? data.socialLinks : [],
    volunteer: Array.isArray(data?.volunteer) ? data.volunteer : [],
    awards: Array.isArray(data?.awards) ? data.awards : [],
  };
  let wordCount = 0;
  let characterCount = 0;
  let sectionCount = 0;

  // Count words and characters
  const texts = [
    safe.personalInfo.fullName,
    safe.personalInfo.email,
    safe.personalInfo.summary,
    ...safe.experience.map((e: any) => `${e.jobTitle ?? ''} ${e.description ?? ''}`),
    ...safe.education.map((e: any) => `${e.degree ?? ''} ${e.field ?? ''}`),
    ...safe.skills.map((s: any) => s.name ?? ''),
    ...safe.certifications.map((c: any) => c.name ?? ''),
    ...safe.languages.map((l: any) => l.name ?? ''),
    ...safe.projects.map((p: any) => `${p.title ?? ''} ${p.description ?? ''}`),
    ...safe.volunteer.map((v: any) => `${v.position ?? ''} ${v.description ?? ''}`),
    ...safe.awards.map((a: any) => `${a.title ?? ''} ${a.description ?? ''}`),
  ];

  texts.forEach((text) => {
    if (text) {
      characterCount += text.length;
      wordCount += text.split(/\s+/).filter((w: string) => w.length > 0).length;
    }
  });

  // Count active sections
  if (safe.personalInfo.summary) sectionCount++;
  if (safe.experience.length > 0) sectionCount++;
  if (safe.education.length > 0) sectionCount++;
  if (safe.skills.length > 0) sectionCount++;
  if (safe.certifications.length > 0) sectionCount++;
  if (safe.languages.length > 0) sectionCount++;
  if (safe.projects.length > 0) sectionCount++;
  if (safe.socialLinks.length > 0) sectionCount++;
  if (safe.volunteer.length > 0) sectionCount++;
  if (safe.awards.length > 0) sectionCount++;

  return {
    wordCount,
    characterCount,
    sectionCount,
    readingTimeMinutes: Math.ceil(wordCount / 200),
  };
};

export const checkAtsCompliance = (data: any) => {
  const safe = {
    personalInfo: data?.personalInfo ?? {},
    experience: Array.isArray(data?.experience) ? data.experience : [],
    skills: Array.isArray(data?.skills) ? data.skills : [],
  };
  const issues: string[] = [];

  if (!safe.personalInfo.fullName) {
    issues.push('Missing full name');
  }
  if (!safe.personalInfo.email) {
    issues.push('Missing email address');
  }
  if (safe.personalInfo.email && !validateEmail(safe.personalInfo.email)) {
    issues.push('Invalid email format');
  }
  if (safe.experience.length === 0) {
    issues.push('No work experience listed');
  }
  if (safe.skills.length === 0) {
    issues.push('No skills listed');
  }

  return {
    isCompliant: issues.length === 0,
    issues,
    score: 100 - issues.length * 20,
  };
};
