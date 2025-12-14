import type { ResumeData } from './types';
import type { Experience, Education, Skill, Language, Project, Certification, VolunteerWork, Award } from './types';

export const exportToJSON = (data: ResumeData, filename: string = 'resume.json') => {
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};

export const exportToPlainText = (data: ResumeData, filename: string = 'resume.txt') => {
  let text = '';

  // Header
  text += `${data.personalInfo.fullName}\n`;
  text += `${data.personalInfo.email} | ${data.personalInfo.phone} | ${data.personalInfo.location}\n\n`;

  // Professional Summary
  if (data.personalInfo.summary) {
    text += `PROFESSIONAL SUMMARY\n`;
    text += `${data.personalInfo.summary}\n\n`;
  }

  // Experience
  if (data.experience.length > 0) {
    text += `WORK EXPERIENCE\n`;
    data.experience.forEach((exp: Experience) => {
      text += `${exp.jobTitle} at ${exp.company}\n`;
      text += `${exp.startDate} - ${exp.currentlyWorking ? 'Present' : exp.endDate}\n`;
      if (exp.description) text += `${exp.description}\n`;
      text += '\n';
    });
  }

  // Education
  if (data.education.length > 0) {
    text += `EDUCATION\n`;
    data.education.forEach((edu: Education) => {
      text += `${edu.degree}${edu.field ? ` in ${edu.field}` : ''}\n`;
      text += `${edu.institution} - ${edu.graduationDate}\n\n`;
    });
  }

  // Skills
  if (data.skills.length > 0) {
    text += `SKILLS\n`;
    data.skills.forEach((skill: Skill) => {
      text += `• ${skill.name} (${skill.level})\n`;
    });
    text += '\n';
  }

  // Languages
  if (data.languages.length > 0) {
    text += `LANGUAGES\n`;
    data.languages.forEach((lang: Language) => {
      text += `• ${lang.name} (${lang.proficiency})\n`;
    });
    text += '\n';
  }

  // Projects
  if (data.projects.length > 0) {
    text += `PROJECTS\n`;
    data.projects.forEach((proj: Project) => {
      text += `${proj.title}\n`;
      if (proj.description) text += `${proj.description}\n`;
      if (proj.link) text += `Link: ${proj.link}\n`;
      if (proj.technologies) text += `Technologies: ${proj.technologies}\n`;
      text += '\n';
    });
  }

  // Certifications
  if (data.certifications.length > 0) {
    text += `CERTIFICATIONS\n`;
    data.certifications.forEach((cert: Certification) => {
      text += `${cert.name} - ${cert.issuer} (${cert.issueDate})\n`;
    });
    text += '\n';
  }

  // Volunteer
  if (data.volunteer.length > 0) {
    text += `VOLUNTEER WORK\n`;
    data.volunteer.forEach((vol: VolunteerWork) => {
      text += `${vol.position} at ${vol.organization}\n`;
      text += `${vol.startDate} - ${vol.currentlyVolunteering ? 'Present' : vol.endDate}\n`;
      if (vol.description) text += `${vol.description}\n`;
      text += '\n';
    });
  }

  // Awards
  if (data.awards.length > 0) {
    text += `AWARDS & HONORS\n`;
    data.awards.forEach((award: Award) => {
      text += `${award.title} - ${award.issuer} (${award.date})\n`;
      if (award.description) text += `${award.description}\n`;
    });
  }

  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};

export const importFromJSON = (file: File): Promise<ResumeData | null> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        resolve(data);
      } catch {
        resolve(null);
      }
    };
    reader.readAsText(file);
  });
};
