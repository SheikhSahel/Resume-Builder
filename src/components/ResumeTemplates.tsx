import type { ResumeData } from '../types';

interface ResumeTemplateProps {
  data: ResumeData;
}

const formatDate = (dateString: string) => {
  if (!dateString) return '';
  const [year, month] = dateString.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

// Modern Template (Original design with blue accents)
export const ModernTemplate = ({ data }: ResumeTemplateProps) => {
  // Defensive defaults to avoid runtime errors when arrays are undefined
  const anyData: any = data as any;
  anyData.experience = Array.isArray(anyData.experience) ? anyData.experience : [];
  anyData.education = Array.isArray(anyData.education) ? anyData.education : [];
  anyData.skills = Array.isArray(anyData.skills) ? anyData.skills : [];
  anyData.certifications = Array.isArray(anyData.certifications) ? anyData.certifications : [];
  anyData.languages = Array.isArray(anyData.languages) ? anyData.languages : [];
  anyData.projects = Array.isArray(anyData.projects) ? anyData.projects : [];
  anyData.socialLinks = Array.isArray(anyData.socialLinks) ? anyData.socialLinks : [];
  anyData.volunteer = Array.isArray(anyData.volunteer) ? anyData.volunteer : [];
  anyData.awards = Array.isArray(anyData.awards) ? anyData.awards : [];
  anyData.customization = anyData.customization || { visibleSections: {} };
  anyData.customization.visibleSections = anyData.customization.visibleSections || {};
  return (
    <div className="bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-50 p-12 shadow-lg max-w-4xl mx-auto print:shadow-none print:p-0 transition-colors">
      {/* Header */}
      <div className="border-b-2 border-blue-600 pb-6 mb-6">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-50 mb-2">
          {data.personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-300">
          {data.personalInfo.email && (
            <div className="flex items-center">
              <span className="font-medium mr-1">📧</span>
              {data.personalInfo.email}
            </div>
          )}
          {data.personalInfo.phone && (
            <div className="flex items-center">
              <span className="font-medium mr-1">📱</span>
              {data.personalInfo.phone}
            </div>
          )}
          {data.personalInfo.location && (
            <div className="flex items-center">
              <span className="font-medium mr-1">📍</span>
              {data.personalInfo.location}
            </div>
          )}
        </div>
      </div>

      {/* Professional Summary */}
      {data.personalInfo.summary && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-3 uppercase tracking-wide">
            Professional Summary
          </h2>
          <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed">
            {data.personalInfo.summary}
          </p>
        </div>
      )}

      {/* Work Experience */}
      {anyData.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-3 uppercase tracking-wide">
            Work Experience
          </h2>
          <div className="space-y-4">
            {anyData.experience.map((exp: any) => (
              <div key={exp.id} className="mb-4">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    {exp.jobTitle}
                  </h3>
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {formatDate(exp.startDate)} -{' '}
                    {exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                <p className="text-gray-700 dark:text-gray-200 font-medium">{exp.company}</p>
                {exp.description && (
                  <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed mt-2">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {anyData.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-3 uppercase tracking-wide">
            Education
          </h2>
          <div className="space-y-4">
            {anyData.education.map((edu: any) => (
              <div key={edu.id} className="mb-4">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    {edu.degree}
                    {edu.field && ` in ${edu.field}`}
                  </h3>
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {formatDate(edu.graduationDate)}
                  </span>
                </div>
                <p className="text-gray-700 dark:text-gray-200 font-medium">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {anyData.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-3 uppercase tracking-wide">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {anyData.skills.map((skill: any, index: number) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-100 px-3 py-1 rounded text-sm font-medium"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {anyData.certifications.length > 0 && anyData.customization.visibleSections.certifications && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-3 uppercase tracking-wide">
            Certifications
          </h2>
          <div className="space-y-3">
            {anyData.certifications.map((cert: any) => (
              <div key={cert.id}>
                <h3 className="text-gray-900 dark:text-gray-100 font-semibold">{cert.name}</h3>
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-300">
                  <span>{cert.issuer}</span>
                  <span>{formatDate(cert.issueDate)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {anyData.languages.length > 0 && anyData.customization.visibleSections.languages && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-3 uppercase tracking-wide">
            Languages
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {anyData.languages.map((lang: any) => (
              <div key={lang.id} className="flex justify-between items-center">
                <span className="text-gray-900 dark:text-gray-100 font-medium">{lang.name}</span>
                <span className="text-sm text-gray-600 dark:text-gray-400 capitalize">{lang.proficiency}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {anyData.projects.length > 0 && anyData.customization.visibleSections.projects && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-3 uppercase tracking-wide">
            Projects
          </h2>
          <div className="space-y-4">
            {anyData.projects.map((project: any) => (
              <div key={project.id}>
                <h3 className="text-gray-900 dark:text-gray-100 font-semibold">{project.title}</h3>
                {project.description && (
                  <p className="text-gray-700 dark:text-gray-300 text-sm mt-1">{project.description}</p>
                )}
                <div className="flex flex-wrap gap-3 mt-2 text-sm">
                  {project.link && (
                    <a href={project.link} className="text-blue-600 dark:text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">
                      🔗 {project.link}
                    </a>
                  )}
                  {project.technologies && (
                    <span className="text-gray-600 dark:text-gray-400">
                      <strong>Tech:</strong> {project.technologies}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Social Links */}
      {anyData.socialLinks.length > 0 && anyData.customization.visibleSections.socialLinks && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-3 uppercase tracking-wide">
            Connect
          </h2>
          <div className="space-y-2">
            {anyData.socialLinks.map((link: any) => (
              <div key={link.id} className="flex items-center gap-2">
                <span className="text-gray-700 dark:text-gray-300 font-medium capitalize">{link.platform}:</span>
                <a href={link.url} className="text-blue-600 dark:text-blue-400 hover:underline text-sm truncate" target="_blank" rel="noopener noreferrer">
                  {link.url}
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Volunteer Work */}
      {anyData.volunteer.length > 0 && anyData.customization.visibleSections.volunteer && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-3 uppercase tracking-wide">
            Volunteer Experience
          </h2>
          <div className="space-y-4">
            {anyData.volunteer.map((vol: any) => (
              <div key={vol.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-gray-900 dark:text-gray-100 font-semibold">{vol.position}</h3>
                    <p className="text-gray-700 dark:text-gray-300">{vol.organization}</p>
                  </div>
                  <span className="text-gray-600 dark:text-gray-400 text-sm">
                    {formatDate(vol.startDate)} - {vol.currentlyVolunteering ? 'Present' : formatDate(vol.endDate)}
                  </span>
                </div>
                {vol.description && (
                  <p className="text-gray-700 dark:text-gray-300 text-sm mt-2">{vol.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Awards */}
      {anyData.awards.length > 0 && anyData.customization.visibleSections.awards && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-3 uppercase tracking-wide">
            Awards & Honors
          </h2>
          <div className="space-y-3">
            {anyData.awards.map((award: any) => (
              <div key={award.id}>
                <div className="flex justify-between">
                  <h3 className="text-gray-900 dark:text-gray-100 font-semibold">{award.title}</h3>
                  <span className="text-gray-600 dark:text-gray-400 text-sm">{formatDate(award.date)}</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-sm">{award.issuer}</p>
                {award.description && (
                  <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{award.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Classic Template (Traditional black and white design)
export const ClassicTemplate = ({ data }: ResumeTemplateProps) => {
  const anyData: any = data as any;
  anyData.experience = Array.isArray(anyData.experience) ? anyData.experience : [];
  anyData.education = Array.isArray(anyData.education) ? anyData.education : [];
  anyData.skills = Array.isArray(anyData.skills) ? anyData.skills : [];
  anyData.certifications = Array.isArray(anyData.certifications) ? anyData.certifications : [];
  anyData.languages = Array.isArray(anyData.languages) ? anyData.languages : [];
  anyData.projects = Array.isArray(anyData.projects) ? anyData.projects : [];
  anyData.socialLinks = Array.isArray(anyData.socialLinks) ? anyData.socialLinks : [];
  anyData.volunteer = Array.isArray(anyData.volunteer) ? anyData.volunteer : [];
  anyData.awards = Array.isArray(anyData.awards) ? anyData.awards : [];
  anyData.customization = anyData.customization || { visibleSections: {} };
  anyData.customization.visibleSections = anyData.customization.visibleSections || {};
  return (
    <div className="bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-50 p-12 shadow-lg max-w-4xl mx-auto print:shadow-none print:p-0 transition-colors">
      {/* Header */}
      <div className="text-center border-b-4 border-gray-900 pb-6 mb-6">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-50 mb-3 uppercase tracking-wider">
          {data.personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="text-sm text-gray-700 dark:text-gray-300 space-x-3">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>• {data.personalInfo.phone}</span>}
          {data.personalInfo.location && <span>• {data.personalInfo.location}</span>}
        </div>
      </div>

      {/* Professional Summary */}
      {data.personalInfo.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2 border-b-2 border-gray-300 pb-1">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-gray-800 dark:text-gray-200 text-sm leading-relaxed mt-3">
            {data.personalInfo.summary}
          </p>
        </div>
      )}

      {/* Work Experience */}
      {anyData.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2 border-b-2 border-gray-300 pb-1">
            PROFESSIONAL EXPERIENCE
          </h2>
          <div className="space-y-4 mt-3">
            {anyData.experience.map((exp: any) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
                    {exp.jobTitle}
                  </h3>
                  <span className="text-sm text-gray-700 dark:text-gray-300 italic">
                    {formatDate(exp.startDate)} -{' '}
                    {exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                <p className="text-gray-800 dark:text-gray-200 italic">{exp.company}</p>
                {exp.description && (
                  <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed mt-1">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {anyData.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2 border-b-2 border-gray-300 pb-1">
            EDUCATION
          </h2>
          <div className="space-y-3 mt-3">
            {anyData.education.map((edu: any) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
                    {edu.degree}
                    {edu.field && ` in ${edu.field}`}
                  </h3>
                  <span className="text-sm text-gray-700 dark:text-gray-300 italic">
                    {formatDate(edu.graduationDate)}
                  </span>
                </div>
                <p className="text-gray-800 dark:text-gray-200">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {anyData.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2 border-b-2 border-gray-300 pb-1">
            SKILLS
          </h2>
          <p className="text-gray-800 dark:text-gray-200 text-sm mt-3">
            {(anyData.skills as any[]).map((s: any) => s?.name).filter(Boolean).join(' • ')}
          </p>
        </div>
      )}

      {/* Certifications */}
      {anyData.certifications.length > 0 && anyData.customization.visibleSections.certifications && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2 border-b-2 border-gray-300 pb-1">
            CERTIFICATIONS
          </h2>
          <div className="space-y-2 mt-3">
            {anyData.certifications.map((cert: any) => (
              <div key={cert.id} className="flex justify-between">
                <span className="text-gray-900 dark:text-gray-100 font-semibold text-sm">{cert.name}</span>
                <span className="text-gray-700 dark:text-gray-300 text-sm">
                  {cert.issuer} • {formatDate(cert.issueDate)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {anyData.languages.length > 0 && anyData.customization.visibleSections.languages && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2 border-b-2 border-gray-300 pb-1">
            LANGUAGES
          </h2>
          <div className="grid grid-cols-2 gap-2 mt-3">
            {anyData.languages.map((lang: any) => (
              <div key={lang.id} className="text-sm">
                <span className="text-gray-900 dark:text-gray-100 font-semibold">{lang.name}</span>
                <span className="text-gray-600 dark:text-gray-400"> - {lang.proficiency}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {anyData.projects.length > 0 && anyData.customization.visibleSections.projects && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2 border-b-2 border-gray-300 pb-1">
            PROJECTS
          </h2>
          <div className="space-y-3 mt-3">
            {anyData.projects.map((project: any) => (
              <div key={project.id}>
                <h3 className="text-gray-900 dark:text-gray-100 font-semibold text-sm">{project.title}</h3>
                {project.description && <p className="text-gray-700 dark:text-gray-300 text-sm mt-1">{project.description}</p>}
                {project.link && (
                  <a href={project.link} className="text-blue-600 dark:text-blue-400 text-xs hover:underline" target="_blank" rel="noopener noreferrer">
                    {project.link}
                  </a>
                )}
                {project.technologies && <p className="text-gray-600 dark:text-gray-400 text-xs mt-1">Tech: {project.technologies}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Social Links */}
      {anyData.socialLinks.length > 0 && anyData.customization.visibleSections.socialLinks && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2 border-b-2 border-gray-300 pb-1">
            CONNECT
          </h2>
          <div className="space-y-1 mt-3">
            {anyData.socialLinks.map((link: any) => (
              <div key={link.id} className="text-sm">
                <span className="text-gray-700 dark:text-gray-300 font-semibold capitalize">{link.platform}:</span>
                <a href={link.url} className="text-blue-600 dark:text-blue-400 ml-2 hover:underline" target="_blank" rel="noopener noreferrer">
                  {link.url}
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Volunteer Work */}
      {anyData.volunteer.length > 0 && anyData.customization.visibleSections.volunteer && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2 border-b-2 border-gray-300 pb-1">
            VOLUNTEER EXPERIENCE
          </h2>
          <div className="space-y-3 mt-3">
            {anyData.volunteer.map((vol: any) => (
              <div key={vol.id}>
                <div className="flex justify-between">
                  <h3 className="text-gray-900 dark:text-gray-100 font-semibold text-sm">{vol.position}</h3>
                  <span className="text-gray-600 dark:text-gray-400 text-xs">
                    {formatDate(vol.startDate)} - {vol.currentlyVolunteering ? 'Present' : formatDate(vol.endDate)}
                  </span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-sm">{vol.organization}</p>
                {vol.description && <p className="text-gray-700 dark:text-gray-300 text-sm mt-1">{vol.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Awards */}
      {anyData.awards.length > 0 && anyData.customization.visibleSections.awards && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2 border-b-2 border-gray-300 pb-1">
            AWARDS & HONORS
          </h2>
          <div className="space-y-2 mt-3">
            {anyData.awards.map((award: any) => (
              <div key={award.id}>
                <div className="flex justify-between">
                  <span className="text-gray-900 dark:text-gray-100 font-semibold text-sm">{award.title}</span>
                  <span className="text-gray-600 dark:text-gray-400 text-xs">{formatDate(award.date)}</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-sm">{award.issuer}</p>
                {award.description && <p className="text-gray-600 dark:text-gray-400 text-sm">{award.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Minimal Template (Clean and simple design)
export const MinimalTemplate = ({ data }: ResumeTemplateProps) => {
  const anyData: any = data as any;
  anyData.experience = Array.isArray(anyData.experience) ? anyData.experience : [];
  anyData.education = Array.isArray(anyData.education) ? anyData.education : [];
  anyData.skills = Array.isArray(anyData.skills) ? anyData.skills : [];
  anyData.certifications = Array.isArray(anyData.certifications) ? anyData.certifications : [];
  anyData.languages = Array.isArray(anyData.languages) ? anyData.languages : [];
  anyData.projects = Array.isArray(anyData.projects) ? anyData.projects : [];
  anyData.socialLinks = Array.isArray(anyData.socialLinks) ? anyData.socialLinks : [];
  anyData.volunteer = Array.isArray(anyData.volunteer) ? anyData.volunteer : [];
  anyData.awards = Array.isArray(anyData.awards) ? anyData.awards : [];
  anyData.customization = anyData.customization || { visibleSections: {} };
  anyData.customization.visibleSections = anyData.customization.visibleSections || {};
  return (
    <div className="bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-50 p-12 shadow-lg max-w-4xl mx-auto print:shadow-none print:p-0 transition-colors">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-5xl font-light text-gray-900 dark:text-gray-50 mb-2">
          {data.personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="flex gap-4 text-xs text-gray-600 dark:text-gray-300 mt-4">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
          {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
        </div>
      </div>

      {/* Professional Summary */}
      {data.personalInfo.summary && (
        <div className="mb-8">
          <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed">
            {data.personalInfo.summary}
          </p>
        </div>
      )}

      {/* Work Experience */}
      {anyData.experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-widest">
            Experience
          </h2>
          <div className="space-y-6">
            {anyData.experience.map((exp: any) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-base font-medium text-gray-900 dark:text-gray-100">
                    {exp.jobTitle}
                  </h3>
                  <span className="text-xs text-gray-500 dark:text-gray-300">
                    {formatDate(exp.startDate)} - {exp.currentlyWorking ? 'Now' : formatDate(exp.endDate)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{exp.company}</p>
                {exp.description && (
                  <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {anyData.education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-widest">
            Education
          </h2>
          <div className="space-y-4">
            {anyData.education.map((edu: any) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-base font-medium text-gray-900 dark:text-gray-100">
                    {edu.degree}
                    {edu.field && ` in ${edu.field}`}
                  </h3>
                  <span className="text-xs text-gray-500 dark:text-gray-300">
                    {formatDate(edu.graduationDate)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {anyData.skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-widest">
            Skills
          </h2>
          <div className="flex flex-wrap gap-3">
            {(anyData.skills as any[]).map((skill: any, index: number) => (
              <span key={index} className="text-sm text-gray-700 dark:text-gray-200">
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {anyData.certifications.length > 0 && anyData.customization.visibleSections.certifications && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-widest">
            Certifications
          </h2>
          <div className="space-y-2">
            {anyData.certifications.map((cert: any) => (
              <div key={cert.id} className="flex justify-between">
                <span className="text-sm text-gray-900 dark:text-gray-100">{cert.name}</span>
                <span className="text-xs text-gray-500 dark:text-gray-300">
                  {cert.issuer} • {formatDate(cert.issueDate)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {anyData.languages.length > 0 && anyData.customization.visibleSections.languages && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-widest">
            Languages
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {anyData.languages.map((lang: any) => (
              <div key={lang.id} className="text-sm">
                <span className="text-gray-900 dark:text-gray-100 font-medium">{lang.name}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 block">{lang.proficiency}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {anyData.projects.length > 0 && anyData.customization.visibleSections.projects && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-widest">
            Projects
          </h2>
          <div className="space-y-3">
            {anyData.projects.map((project: any) => (
              <div key={project.id}>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">{project.title}</h3>
                {project.description && <p className="text-xs text-gray-700 dark:text-gray-300 mt-1">{project.description}</p>}
                {project.link && <a href={project.link} className="text-xs text-blue-600 dark:text-blue-400 hover:underline block mt-1" target="_blank" rel="noopener noreferrer">{project.link}</a>}
                {project.technologies && <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Technologies: {project.technologies}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Social Links */}
      {anyData.socialLinks.length > 0 && anyData.customization.visibleSections.socialLinks && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-widest">
            Connect
          </h2>
          <div className="space-y-1.5">
            {anyData.socialLinks.map((link: any) => (
              <div key={link.id} className="text-xs">
                <span className="text-gray-700 dark:text-gray-300 capitalize font-medium">{link.platform}:</span>
                <a href={link.url} className="text-blue-600 dark:text-blue-400 ml-2 hover:underline" target="_blank" rel="noopener noreferrer">{link.url}</a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Volunteer Work */}
      {anyData.volunteer.length > 0 && anyData.customization.visibleSections.volunteer && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-widest">
            Volunteer
          </h2>
          <div className="space-y-3">
            {anyData.volunteer.map((vol: any) => (
              <div key={vol.id}>
                <div className="flex justify-between">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">{vol.position}</h3>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{formatDate(vol.startDate)} - {vol.currentlyVolunteering ? 'Present' : formatDate(vol.endDate)}</span>
                </div>
                <p className="text-xs text-gray-700 dark:text-gray-300">{vol.organization}</p>
                {vol.description && <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{vol.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Awards */}
      {anyData.awards.length > 0 && anyData.customization.visibleSections.awards && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-widest">
            Awards & Honors
          </h2>
          <div className="space-y-2">
            {anyData.awards.map((award: any) => (
              <div key={award.id}>
                <div className="flex justify-between">
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{award.title}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{formatDate(award.date)}</span>
                </div>
                <p className="text-xs text-gray-700 dark:text-gray-300">{award.issuer}</p>
                {award.description && <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{award.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Creative Template (Colorful and unique design)
export const CreativeTemplate = ({ data }: ResumeTemplateProps) => {
  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-slate-900 dark:to-slate-800 p-12 shadow-lg max-w-4xl mx-auto print:shadow-none print:p-0 print:bg-white text-gray-900 dark:text-gray-50 transition-colors">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 dark:from-slate-800 dark:to-slate-700 text-white p-6 rounded-lg mb-6 shadow-md">
        <h1 className="text-4xl font-bold mb-2">
          {data.personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap gap-3 text-sm">
          {data.personalInfo.email && <span>✉️ {data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>📞 {data.personalInfo.phone}</span>}
          {data.personalInfo.location && <span>🌍 {data.personalInfo.location}</span>}
        </div>
      </div>

      {/* Professional Summary */}
      {data.personalInfo.summary && (
        <div className="mb-6 bg-white dark:bg-slate-900 p-4 rounded-lg shadow-sm border border-transparent dark:border-slate-800">
          <h2 className="text-lg font-bold text-purple-700 dark:text-purple-200 mb-2 flex items-center">
            <span className="mr-2">💼</span> About Me
          </h2>
          <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed">
            {data.personalInfo.summary}
          </p>
        </div>
      )}

      {/* Work Experience */}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-purple-700 mb-3 flex items-center">
            <span className="mr-2">🚀</span> Work Experience
          </h2>
          <div className="space-y-3">
            {data.experience.map((exp) => (
              <div key={exp.id} className="bg-white dark:bg-slate-900 p-4 rounded-lg shadow-sm border-l-4 border-purple-500 dark:border-purple-300/70">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
                    {exp.jobTitle}
                  </h3>
                  <span className="text-xs text-gray-600 dark:text-gray-200 bg-purple-100 dark:bg-purple-900/50 px-2 py-1 rounded">
                    {formatDate(exp.startDate)} - {exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                <p className="text-purple-700 dark:text-purple-200 font-semibold text-sm">{exp.company}</p>
                {exp.description && (
                  <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed mt-2">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-purple-700 mb-3 flex items-center">
            <span className="mr-2">🎓</span> Education
          </h2>
          <div className="space-y-3">
            {data.education.map((edu) => (
              <div key={edu.id} className="bg-white dark:bg-slate-900 p-4 rounded-lg shadow-sm border-l-4 border-pink-500 dark:border-pink-300/70">
                <div className="flex justify-between items-start">
                  <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
                    {edu.degree}
                    {edu.field && ` in ${edu.field}`}
                  </h3>
                  <span className="text-xs text-gray-600 dark:text-gray-200 bg-pink-100 dark:bg-pink-900/40 px-2 py-1 rounded">
                    {formatDate(edu.graduationDate)}
                  </span>
                </div>
                <p className="text-pink-700 dark:text-pink-200 font-semibold text-sm">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-purple-700 mb-3 flex items-center">
            <span className="mr-2">⚡</span> Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, index) => (
              <span
                key={index}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white dark:from-purple-400 dark:to-pink-400 px-3 py-1 rounded-full text-sm font-medium shadow-sm"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {data.certifications.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-purple-700 mb-3 flex items-center">
            <span className="mr-2">🏆</span> Certifications
          </h2>
          <div className="space-y-2">
            {data.certifications.map((cert) => (
              <div key={cert.id} className="bg-white dark:bg-slate-900 p-3 rounded-lg shadow-sm flex justify-between border border-transparent dark:border-slate-800">
                <span className="text-gray-900 dark:text-gray-100 font-semibold text-sm">{cert.name}</span>
                <span className="text-gray-600 dark:text-gray-300 text-xs">
                  {cert.issuer} • {formatDate(cert.issueDate)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {data.languages.length > 0 && data.customization.visibleSections.languages && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-purple-700 dark:text-purple-200 mb-3 flex items-center">
            <span className="mr-2">🌐</span> Languages
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {data.languages.map((lang) => (
              <div key={lang.id} className="bg-white dark:bg-slate-900 p-3 rounded-lg shadow-sm border border-transparent dark:border-slate-800">
                <span className="font-medium text-gray-900 dark:text-gray-100">{lang.name}</span>
                <span className="text-sm text-gray-600 dark:text-gray-300"> - {lang.proficiency}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && data.customization.visibleSections.projects && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-purple-700 dark:text-purple-200 mb-3 flex items-center">
            <span className="mr-2">🎨</span> Projects
          </h2>
          <div className="space-y-3">
            {data.projects.map((project) => (
              <div key={project.id} className="bg-white dark:bg-slate-900 p-4 rounded-lg shadow-sm border-l-4 border-pink-500 dark:border-pink-300/70">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">{project.title}</h3>
                {project.description && <p className="text-sm mt-1 text-gray-700 dark:text-gray-200">{project.description}</p>}
                {project.link && <a href={project.link} className="text-purple-600 dark:text-purple-300 text-sm hover:underline" target="_blank" rel="noopener noreferrer">{project.link}</a>}
                {project.technologies && <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Tech: {project.technologies}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Social Links */}
      {data.socialLinks.length > 0 && data.customization.visibleSections.socialLinks && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-purple-700 dark:text-purple-200 mb-3 flex items-center">
            <span className="mr-2">🔗</span> Connect
          </h2>
          <div className="space-y-2">
            {data.socialLinks.map((link) => (
              <div key={link.id} className="bg-white dark:bg-slate-900 p-3 rounded-lg shadow-sm text-sm border border-transparent dark:border-slate-800">
                <span className="font-medium capitalize text-gray-900 dark:text-gray-100">{link.platform}:</span>
                <a href={link.url} className="text-purple-600 dark:text-purple-300 ml-2 hover:underline" target="_blank" rel="noopener noreferrer">{link.url}</a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Volunteer Work */}
      {data.volunteer.length > 0 && data.customization.visibleSections.volunteer && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-purple-700 dark:text-purple-200 mb-3 flex items-center">
            <span className="mr-2">❤️</span> Volunteer Experience
          </h2>
          <div className="space-y-3">
            {data.volunteer.map((vol) => (
              <div key={vol.id} className="bg-white dark:bg-slate-900 p-4 rounded-lg shadow-sm border-l-4 border-purple-500 dark:border-purple-300/70">
                <div className="flex justify-between">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">{vol.position}</h3>
                  <span className="text-xs text-gray-600 dark:text-gray-200 bg-purple-100 dark:bg-purple-900/50 px-2 py-1 rounded">{formatDate(vol.startDate)} - {vol.currentlyVolunteering ? 'Present' : formatDate(vol.endDate)}</span>
                </div>
                <p className="text-sm text-purple-700 dark:text-purple-200 font-semibold">{vol.organization}</p>
                {vol.description && <p className="text-sm mt-1 text-gray-700 dark:text-gray-200">{vol.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Awards */}
      {data.awards.length > 0 && data.customization.visibleSections.awards && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-purple-700 dark:text-purple-200 mb-3 flex items-center">
            <span className="mr-2">⭐</span> Awards & Honors
          </h2>
          <div className="space-y-2">
            {data.awards.map((award) => (
              <div key={award.id} className="bg-white dark:bg-slate-900 p-3 rounded-lg shadow-sm border border-transparent dark:border-slate-800">
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-900 dark:text-gray-100">{award.title}</span>
                  <span className="text-xs text-gray-600 dark:text-gray-200 bg-pink-100 dark:bg-pink-900/40 px-2 py-1 rounded">{formatDate(award.date)}</span>
                </div>
                <p className="text-sm text-pink-700 dark:text-pink-200">{award.issuer}</p>
                {award.description && <p className="text-sm text-gray-600 dark:text-gray-300">{award.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Elegant Template (Modern with subtle borders)
export const ElegantTemplate = ({ data }: ResumeTemplateProps) => {
  return (
    <div className="bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-50 p-10 shadow-lg max-w-4xl mx-auto print:shadow-none print:p-0 transition-colors">
      {/* Header */}
      <div className="mb-6 pb-6 border-b border-gray-400">
        <h1 className="text-4xl font-light tracking-tight text-gray-900 dark:text-gray-50 mb-2">
          {data.personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap gap-4 text-xs text-gray-700 dark:text-gray-300">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
          {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
        </div>
      </div>

      {/* Professional Summary */}
      {data.personalInfo.summary && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-900 mb-2 uppercase tracking-widest">
            Professional Summary
          </h2>
          <p className="text-gray-700 dark:text-gray-200 text-xs leading-relaxed border-l-2 border-gray-400 pl-3">
            {data.personalInfo.summary}
          </p>
        </div>
      )}

      {/* Work Experience */}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-900 mb-3 uppercase tracking-widest">
            Work Experience
          </h2>
          <div className="space-y-3">
            {data.experience.map((exp) => (
              <div key={exp.id} className="pb-3 border-b border-gray-300 last:border-b-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {exp.jobTitle}
                  </h3>
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    {formatDate(exp.startDate)} - {exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                <p className="text-gray-700 dark:text-gray-200 font-medium text-xs">{exp.company}</p>
                {exp.description && (
                  <p className="text-gray-700 dark:text-gray-200 text-xs leading-relaxed mt-1">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-900 mb-3 uppercase tracking-widest">
            Education
          </h2>
          <div className="space-y-3">
            {data.education.map((edu) => (
              <div key={edu.id} className="pb-3 border-b border-gray-300 last:border-b-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {edu.degree}
                    {edu.field && ` in ${edu.field}`}
                  </h3>
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    {formatDate(edu.graduationDate)}
                  </span>
                </div>
                <p className="text-gray-700 dark:text-gray-200 text-xs">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-900 mb-3 uppercase tracking-widest">
            Skills
          </h2>
          <div className="grid grid-cols-2 gap-1.5">
            {data.skills.map((skill, index) => (
              <span
                key={index}
                className="text-xs text-gray-700 dark:text-gray-200 before:content-['▸'] before:mr-1"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {data.certifications.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-900 mb-3 uppercase tracking-widest">
            Certifications
          </h2>
          <div className="space-y-1.5">
            {data.certifications.map((cert) => (
              <div key={cert.id} className="flex justify-between text-xs">
                <span className="text-gray-900 dark:text-gray-100 font-medium">{cert.name}</span>
                <span className="text-gray-600 dark:text-gray-400">
                  {cert.issuer} — {formatDate(cert.issueDate)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {data.languages.length > 0 && data.customization.visibleSections.languages && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-900 dark:text-gray-50 mb-3 uppercase tracking-widest">
            Languages
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {data.languages.map((lang) => (
              <div key={lang.id}>
                <span className="font-medium text-gray-900 dark:text-gray-100 text-xs">{lang.name}</span>
                <span className="text-xs text-gray-600 dark:text-gray-400"> - {lang.proficiency}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && data.customization.visibleSections.projects && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-900 dark:text-gray-50 mb-3 uppercase tracking-widest">
            Projects
          </h2>
          <div className="space-y-3">
            {data.projects.map((project) => (
              <div key={project.id} className="pb-3 border-b border-gray-300 last:border-b-0">
                <h3 className="font-semibold text-sm text-gray-900 dark:text-gray-100">{project.title}</h3>
                {project.description && <p className="text-xs mt-1 text-gray-700 dark:text-gray-200">{project.description}</p>}
                {project.link && <a href={project.link} className="text-blue-600 dark:text-blue-400 text-xs hover:underline" target="_blank" rel="noopener noreferrer">{project.link}</a>}
                {project.technologies && <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Tech: {project.technologies}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Social Links */}
      {data.socialLinks.length > 0 && data.customization.visibleSections.socialLinks && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-900 dark:text-gray-50 mb-3 uppercase tracking-widest">
            Connect
          </h2>
          <div className="space-y-2">
            {data.socialLinks.map((link) => (
              <div key={link.id} className="text-xs">
                <span className="font-medium capitalize text-gray-900 dark:text-gray-100">{link.platform}:</span>
                <a href={link.url} className="text-blue-600 dark:text-blue-400 ml-2 hover:underline" target="_blank" rel="noopener noreferrer">{link.url}</a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Volunteer Work */}
      {data.volunteer.length > 0 && data.customization.visibleSections.volunteer && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-900 dark:text-gray-50 mb-3 uppercase tracking-widest">
            Volunteer Experience
          </h2>
          <div className="space-y-3">
            {data.volunteer.map((vol) => (
              <div key={vol.id} className="pb-3 border-b border-gray-300 last:border-b-0">
                <div className="flex justify-between">
                  <h3 className="font-semibold text-sm text-gray-900 dark:text-gray-100">{vol.position}</h3>
                  <span className="text-xs text-gray-600 dark:text-gray-400">{formatDate(vol.startDate)} - {vol.currentlyVolunteering ? 'Present' : formatDate(vol.endDate)}</span>
                </div>
                <p className="text-xs text-gray-700 dark:text-gray-200">{vol.organization}</p>
                {vol.description && <p className="text-xs mt-1 text-gray-700 dark:text-gray-200">{vol.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Awards */}
      {data.awards.length > 0 && data.customization.visibleSections.awards && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-900 dark:text-gray-50 mb-3 uppercase tracking-widest">
            Awards & Honors
          </h2>
          <div className="space-y-2">
            {data.awards.map((award) => (
              <div key={award.id}>
                <div className="flex justify-between">
                  <span className="font-semibold text-xs text-gray-900 dark:text-gray-100">{award.title}</span>
                  <span className="text-xs text-gray-600 dark:text-gray-400">{formatDate(award.date)}</span>
                </div>
                <p className="text-xs text-gray-700 dark:text-gray-200">{award.issuer}</p>
                {award.description && <p className="text-xs text-gray-600 dark:text-gray-400">{award.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Compact Template (Space-efficient design)
export const CompactTemplate = ({ data }: ResumeTemplateProps) => {
  return (
    <div className="bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-50 p-8 shadow-lg max-w-4xl mx-auto print:shadow-none print:p-0 transition-colors text-xs">
      {/* Header */}
      <div className="mb-3">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-1">
          {data.personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap gap-2 text-xs text-gray-600 dark:text-gray-300">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>│ {data.personalInfo.phone}</span>}
          {data.personalInfo.location && <span>│ {data.personalInfo.location}</span>}
        </div>
      </div>

      {/* Professional Summary */}
      {data.personalInfo.summary && (
        <div className="mb-3">
          <p className="text-gray-700 dark:text-gray-200 text-xs leading-relaxed">
            {data.personalInfo.summary}
          </p>
        </div>
      )}

      {/* Work Experience */}
      {data.experience.length > 0 && (
        <div className="mb-3">
          <h2 className="text-xs font-bold text-gray-900 mb-1.5 uppercase tracking-wider">Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-1.5">
              <div className="flex justify-between mb-0">
                <h3 className="text-xs font-bold text-gray-900 dark:text-gray-100">{exp.jobTitle}</h3>
                <span className="text-xs text-gray-600 dark:text-gray-300">{formatDate(exp.startDate)} - {exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}</span>
              </div>
              <p className="text-xs text-gray-700 dark:text-gray-200">{exp.company}</p>
              {exp.description && <p className="text-xs text-gray-700 dark:text-gray-200 leading-tight">{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-3">
          <h2 className="text-xs font-bold text-gray-900 mb-1.5 uppercase tracking-wider">Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-1.5">
              <div className="flex justify-between mb-0">
                <h3 className="text-xs font-bold text-gray-900 dark:text-gray-100">
                  {edu.degree}{edu.field && ` in ${edu.field}`}
                </h3>
                <span className="text-xs text-gray-600 dark:text-gray-300">{formatDate(edu.graduationDate)}</span>
              </div>
              <p className="text-xs text-gray-700 dark:text-gray-200">{edu.institution}</p>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="mb-3">
          <h2 className="text-xs font-bold text-gray-900 mb-1.5 uppercase tracking-wider">Skills</h2>
          <p className="text-xs text-gray-700 dark:text-gray-200">
            {data.skills.join(' • ')}
          </p>
        </div>
      )}

      {/* Certifications */}
      {data.certifications.length > 0 && (
        <div className="mb-3">
          <h2 className="text-xs font-bold text-gray-900 mb-1.5 uppercase tracking-wider">Certifications</h2>
          {data.certifications.map((cert) => (
            <div key={cert.id} className="text-xs mb-0.5">
              <span className="font-semibold text-gray-900 dark:text-gray-100">{cert.name}</span>
              <span className="text-gray-600 dark:text-gray-300"> - {cert.issuer} ({formatDate(cert.issueDate)})</span>
            </div>
          ))}
        </div>
      )}

      {/* Languages */}
      {data.languages.length > 0 && data.customization.visibleSections.languages && (
        <div className="mb-3">
          <h2 className="text-xs font-bold text-gray-900 dark:text-gray-50 mb-1.5 uppercase tracking-wider">Languages</h2>
          <div className="grid grid-cols-2 gap-1">
            {data.languages.map((lang) => (
              <div key={lang.id} className="text-xs">
                <span className="font-medium text-gray-900 dark:text-gray-100">{lang.name}</span>
                <span className="text-gray-600 dark:text-gray-300"> - {lang.proficiency}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && data.customization.visibleSections.projects && (
        <div className="mb-3">
          <h2 className="text-xs font-bold text-gray-900 dark:text-gray-50 mb-1.5 uppercase tracking-wider">Projects</h2>
          <div className="space-y-1.5">
            {data.projects.map((project) => (
              <div key={project.id}>
                <h3 className="font-bold text-xs text-gray-900 dark:text-gray-100">{project.title}</h3>
                {project.description && <p className="text-xs leading-tight text-gray-700 dark:text-gray-200">{project.description}</p>}
                {project.link && <a href={project.link} className="text-blue-600 dark:text-blue-400 text-xs hover:underline" target="_blank" rel="noopener noreferrer">{project.link}</a>}
                {project.technologies && <p className="text-xs text-gray-600 dark:text-gray-400">Tech: {project.technologies}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Social Links */}
      {data.socialLinks.length > 0 && data.customization.visibleSections.socialLinks && (
        <div className="mb-3">
          <h2 className="text-xs font-bold text-gray-900 dark:text-gray-50 mb-1.5 uppercase tracking-wider">Connect</h2>
          <div className="space-y-0.5">
            {data.socialLinks.map((link) => (
              <div key={link.id} className="text-xs">
                <span className="font-medium capitalize text-gray-900 dark:text-gray-100">{link.platform}:</span>
                <a href={link.url} className="text-blue-600 dark:text-blue-400 ml-1 hover:underline" target="_blank" rel="noopener noreferrer">{link.url}</a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Volunteer Work */}
      {data.volunteer.length > 0 && data.customization.visibleSections.volunteer && (
        <div className="mb-3">
          <h2 className="text-xs font-bold text-gray-900 dark:text-gray-50 mb-1.5 uppercase tracking-wider">Volunteer</h2>
          <div className="space-y-1.5">
            {data.volunteer.map((vol) => (
              <div key={vol.id}>
                <div className="flex justify-between mb-0">
                  <h3 className="font-bold text-xs text-gray-900 dark:text-gray-100">{vol.position}</h3>
                  <span className="text-xs text-gray-600 dark:text-gray-300">{formatDate(vol.startDate)} - {vol.currentlyVolunteering ? 'Present' : formatDate(vol.endDate)}</span>
                </div>
                <p className="text-xs text-gray-700 dark:text-gray-200">{vol.organization}</p>
                {vol.description && <p className="text-xs leading-tight text-gray-700 dark:text-gray-200">{vol.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Awards */}
      {data.awards.length > 0 && data.customization.visibleSections.awards && (
        <div className="mb-3">
          <h2 className="text-xs font-bold text-gray-900 dark:text-gray-50 mb-1.5 uppercase tracking-wider">Awards</h2>
          <div className="space-y-1">
            {data.awards.map((award) => (
              <div key={award.id}>
                <div className="flex justify-between">
                  <span className="font-semibold text-xs text-gray-900 dark:text-gray-100">{award.title}</span>
                  <span className="text-xs text-gray-600 dark:text-gray-300">{formatDate(award.date)}</span>
                </div>
                <p className="text-xs text-gray-700 dark:text-gray-200">{award.issuer}</p>
                {award.description && <p className="text-xs text-gray-600 dark:text-gray-400">{award.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Detailed Template (Comprehensive with detailed formatting)
export const DetailedTemplate = ({ data }: ResumeTemplateProps) => {
  return (
    <div className="bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-50 p-10 shadow-lg max-w-4xl mx-auto print:shadow-none print:p-0 transition-colors">
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
              {data.personalInfo.fullName || 'Your Name'}
            </h1>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 text-xs text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 p-3 rounded">
          {data.personalInfo.email && (
            <div><span className="font-semibold text-xs block mb-0.5">Email</span><span className="text-xs">{data.personalInfo.email}</span></div>
          )}
          {data.personalInfo.phone && (
            <div><span className="font-semibold text-xs block mb-0.5">Phone</span><span className="text-xs">{data.personalInfo.phone}</span></div>
          )}
          {data.personalInfo.location && (
            <div><span className="font-semibold text-xs block mb-0.5">Location</span><span className="text-xs">{data.personalInfo.location}</span></div>
          )}
        </div>
      </div>

      {/* Professional Summary */}
      {data.personalInfo.summary && (
        <div className="mb-6 pb-6 border-b-2 border-gray-300">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-2 flex items-center">
            <span className="h-6 w-0.5 bg-gray-900 dark:bg-gray-50 mr-2"></span>
            Professional Summary
          </h2>
          <p className="text-gray-700 dark:text-gray-200 text-xs leading-relaxed">
            {data.personalInfo.summary}
          </p>
        </div>
      )}

      {/* Work Experience */}
      {data.experience.length > 0 && (
        <div className="mb-6 pb-6 border-b-2 border-gray-300">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3 flex items-center">
            <span className="h-6 w-0.5 bg-gray-900 dark:bg-gray-50 mr-2"></span>
            Work Experience
          </h2>
          <div className="space-y-3">
            {data.experience.map((exp) => (
              <div key={exp.id} className="relative">
                <div className="absolute -left-3 top-0.5 w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full border border-white dark:border-slate-900"></div>
                <div className="flex justify-between items-start mb-0.5">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">{exp.jobTitle}</h3>
                    <p className="text-gray-700 dark:text-gray-200 font-semibold text-xs">{exp.company}</p>
                  </div>
                  <span className="text-xs text-gray-600 dark:text-gray-400 font-semibold">
                    {formatDate(exp.startDate)} → {exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                {exp.description && (
                  <p className="text-gray-700 dark:text-gray-200 text-xs leading-relaxed mt-1">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-6 pb-6 border-b-2 border-gray-300">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3 flex items-center">
            <span className="h-6 w-0.5 bg-gray-900 dark:bg-gray-50 mr-2"></span>
            Education
          </h2>
          <div className="space-y-3">
            {data.education.map((edu) => (
              <div key={edu.id} className="relative">
                <div className="absolute -left-3 top-0.5 w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full border border-white dark:border-slate-900"></div>
                <div className="flex justify-between items-start mb-0.5">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">
                      {edu.degree}
                      {edu.field && ` in ${edu.field}`}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-200 font-semibold text-xs">{edu.institution}</p>
                  </div>
                  <span className="text-xs text-gray-600 dark:text-gray-400 font-semibold">
                    {formatDate(edu.graduationDate)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="mb-6 pb-6 border-b-2 border-gray-300">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3 flex items-center">
            <span className="h-6 w-0.5 bg-gray-900 dark:bg-gray-50 mr-2"></span>
            Skills
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {data.skills.map((skill, index) => (
              <div key={index} className="flex items-center">
                <span className="inline-block w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full mr-1.5"></span>
                <span className="text-gray-700 dark:text-gray-200 text-xs">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {data.certifications.length > 0 && (
        <div className="mb-6 pb-6 border-b-2 border-gray-300">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3 flex items-center">
            <span className="h-6 w-0.5 bg-gray-900 dark:bg-gray-50 mr-2"></span>
            Certifications
          </h2>
          <div className="space-y-2">
            {data.certifications.map((cert) => (
              <div key={cert.id} className="relative">
                <div className="absolute -left-3 top-0 w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full border border-white dark:border-slate-900"></div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">{cert.name}</h3>
                    <p className="text-gray-700 dark:text-gray-200 text-xs">{cert.issuer}</p>
                  </div>
                  <span className="text-xs text-gray-600 dark:text-gray-400 font-semibold">
                    {formatDate(cert.issueDate)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {data.languages.length > 0 && data.customization.visibleSections.languages && (
        <div className="mb-6 pb-6 border-b-2 border-gray-300">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3 flex items-center">
            <span className="h-6 w-0.5 bg-gray-900 dark:bg-gray-50 mr-2"></span>
            Languages
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {data.languages.map((lang) => (
              <div key={lang.id} className="relative">
                <div className="absolute -left-3 top-0.5 w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full border border-white dark:border-slate-900"></div>
                <span className="font-medium text-gray-900 dark:text-gray-100 text-sm">{lang.name}</span>
                <span className="text-xs text-gray-600 dark:text-gray-400"> - {lang.proficiency}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && data.customization.visibleSections.projects && (
        <div className="mb-6 pb-6 border-b-2 border-gray-300">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3 flex items-center">
            <span className="h-6 w-0.5 bg-gray-900 dark:bg-gray-50 mr-2"></span>
            Projects
          </h2>
          <div className="space-y-3">
            {data.projects.map((project) => (
              <div key={project.id} className="relative">
                <div className="absolute -left-3 top-0.5 w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full border border-white dark:border-slate-900"></div>
                <h3 className="font-semibold text-sm text-gray-900 dark:text-gray-100">{project.title}</h3>
                {project.description && <p className="text-xs mt-1 text-gray-700 dark:text-gray-200 leading-relaxed">{project.description}</p>}
                {project.link && <a href={project.link} className="text-blue-600 dark:text-blue-400 text-xs hover:underline" target="_blank" rel="noopener noreferrer">{project.link}</a>}
                {project.technologies && <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Tech: {project.technologies}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Social Links */}
      {data.socialLinks.length > 0 && data.customization.visibleSections.socialLinks && (
        <div className="mb-6 pb-6 border-b-2 border-gray-300">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3 flex items-center">
            <span className="h-6 w-0.5 bg-gray-900 dark:bg-gray-50 mr-2"></span>
            Connect
          </h2>
          <div className="space-y-2">
            {data.socialLinks.map((link) => (
              <div key={link.id} className="text-xs relative">
                <div className="absolute -left-3 top-0.5 w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full border border-white dark:border-slate-900"></div>
                <span className="font-medium capitalize text-gray-900 dark:text-gray-100">{link.platform}:</span>
                <a href={link.url} className="text-blue-600 dark:text-blue-400 ml-2 hover:underline" target="_blank" rel="noopener noreferrer">{link.url}</a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Volunteer Work */}
      {data.volunteer.length > 0 && data.customization.visibleSections.volunteer && (
        <div className="mb-6 pb-6 border-b-2 border-gray-300">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3 flex items-center">
            <span className="h-6 w-0.5 bg-gray-900 dark:bg-gray-50 mr-2"></span>
            Volunteer Experience
          </h2>
          <div className="space-y-3">
            {data.volunteer.map((vol) => (
              <div key={vol.id} className="relative">
                <div className="absolute -left-3 top-0.5 w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full border border-white dark:border-slate-900"></div>
                <div className="flex justify-between items-start mb-0.5">
                  <div>
                    <h3 className="font-semibold text-sm text-gray-900 dark:text-gray-100">{vol.position}</h3>
                    <p className="text-gray-700 dark:text-gray-200 font-semibold text-xs">{vol.organization}</p>
                  </div>
                  <span className="text-xs text-gray-600 dark:text-gray-400 font-semibold">{formatDate(vol.startDate)} → {vol.currentlyVolunteering ? 'Present' : formatDate(vol.endDate)}</span>
                </div>
                {vol.description && <p className="text-xs mt-1 text-gray-700 dark:text-gray-200 leading-relaxed">{vol.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Awards */}
      {data.awards.length > 0 && data.customization.visibleSections.awards && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3 flex items-center">
            <span className="h-6 w-0.5 bg-gray-900 dark:bg-gray-50 mr-2"></span>
            Awards & Honors
          </h2>
          <div className="space-y-2">
            {data.awards.map((award) => (
              <div key={award.id} className="relative">
                <div className="absolute -left-3 top-0 w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full border border-white dark:border-slate-900"></div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-semibold text-sm text-gray-900 dark:text-gray-100">{award.title}</span>
                    <p className="text-xs text-gray-700 dark:text-gray-200">{award.issuer}</p>
                  </div>
                  <span className="text-xs text-gray-600 dark:text-gray-400 font-semibold">{formatDate(award.date)}</span>
                </div>
                {award.description && <p className="text-xs text-gray-600 dark:text-gray-400">{award.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Professional Template (Corporate style)
export const ProfessionalTemplate = ({ data }: ResumeTemplateProps) => {
  return (
    <div className="bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-50 shadow-lg max-w-4xl mx-auto print:shadow-none print:p-0 flex transition-colors">
      {/* Sidebar */}
      <div className="w-1/3 bg-gray-800 dark:bg-slate-900 text-white p-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-1">
            {data.personalInfo.fullName || 'Your Name'}
          </h1>
        </div>

        {/* Contact */}
        <div className="mb-6">
          <h2 className="text-sm font-bold mb-3 uppercase tracking-wider text-gray-300">
            Contact
          </h2>
          <div className="space-y-2 text-sm">
            {data.personalInfo.email && (
              <div className="break-words text-gray-100">{data.personalInfo.email}</div>
            )}
            {data.personalInfo.phone && <div className="text-gray-100">{data.personalInfo.phone}</div>}
            {data.personalInfo.location && <div className="text-gray-100">{data.personalInfo.location}</div>}
          </div>
        </div>

        {/* Skills */}
        {data.skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold mb-3 uppercase tracking-wider text-gray-300">
              Skills
            </h2>
            <div className="space-y-1">
              {data.skills.map((skill, index) => (
                <div key={index} className="text-sm">
                  • {skill.name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {data.certifications.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold mb-3 uppercase tracking-wider text-gray-300">
              Certifications
            </h2>
            <div className="space-y-3">
              {data.certifications.map((cert) => (
                <div key={cert.id}>
                  <div className="text-sm font-semibold">{cert.name}</div>
                  <div className="text-xs text-gray-400">{cert.issuer}</div>
                  <div className="text-xs text-gray-400">{formatDate(cert.issueDate)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {data.languages.length > 0 && data.customization.visibleSections.languages && (
          <div className="mb-6">
            <h2 className="text-sm font-bold mb-3 uppercase tracking-wider text-gray-300">
              Languages
            </h2>
            <div className="space-y-1">
              {data.languages.map((lang) => (
                <div key={lang.id} className="text-sm">
                  • <span className="font-medium">{lang.name}</span>
                  <span className="text-xs text-gray-400"> - {lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Social Links */}
        {data.socialLinks.length > 0 && data.customization.visibleSections.socialLinks && (
          <div>
            <h2 className="text-sm font-bold mb-3 uppercase tracking-wider text-gray-300">
              Connect
            </h2>
            <div className="space-y-2">
              {data.socialLinks.map((link) => (
                <div key={link.id} className="text-xs">
                  <div className="font-medium capitalize text-gray-300">{link.platform}</div>
                  <a href={link.url} className="text-blue-400 hover:underline break-words" target="_blank" rel="noopener noreferrer">{link.url}</a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-8">
        {/* Professional Summary */}
        {data.personalInfo.summary && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2 uppercase tracking-wide">
              Profile
            </h2>
            <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed">
              {data.personalInfo.summary}
            </p>
          </div>
        )}

        {/* Work Experience */}
        {data.experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-3 uppercase tracking-wide">
              Experience
            </h2>
            <div className="space-y-4">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
                    {exp.jobTitle}
                  </h3>
                  <div className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                    {exp.company} | {formatDate(exp.startDate)} -{' '}
                    {exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}
                  </div>
                  {exp.description && (
                    <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-3 uppercase tracking-wide">
              Education
            </h2>
            <div className="space-y-3">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
                    {edu.degree}
                    {edu.field && ` in ${edu.field}`}
                  </h3>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    {edu.institution} | {formatDate(edu.graduationDate)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {data.projects.length > 0 && data.customization.visibleSections.projects && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-3 uppercase tracking-wide">
              Projects
            </h2>
            <div className="space-y-3">
              {data.projects.map((project) => (
                <div key={project.id}>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">{project.title}</h3>
                  {project.description && <p className="text-sm mt-1 text-gray-700 dark:text-gray-200">{project.description}</p>}
                  {project.link && <a href={project.link} className="text-blue-600 dark:text-blue-400 text-sm hover:underline" target="_blank" rel="noopener noreferrer">{project.link}</a>}
                  {project.technologies && <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Tech: {project.technologies}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Volunteer Work */}
        {data.volunteer.length > 0 && data.customization.visibleSections.volunteer && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-3 uppercase tracking-wide">
              Volunteer Experience
            </h2>
            <div className="space-y-3">
              {data.volunteer.map((vol) => (
                <div key={vol.id}>
                  <div className="flex justify-between">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">{vol.position}</h3>
                    <span className="text-sm text-gray-600 dark:text-gray-300">{formatDate(vol.startDate)} - {vol.currentlyVolunteering ? 'Present' : formatDate(vol.endDate)}</span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-200">{vol.organization}</p>
                  {vol.description && <p className="text-sm mt-1 text-gray-700 dark:text-gray-200">{vol.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Awards */}
        {data.awards.length > 0 && data.customization.visibleSections.awards && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-3 uppercase tracking-wide">
              Awards & Honors
            </h2>
            <div className="space-y-2">
              {data.awards.map((award) => (
                <div key={award.id}>
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-900 dark:text-gray-100">{award.title}</span>
                    <span className="text-sm text-gray-600 dark:text-gray-300">{formatDate(award.date)}</span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-200">{award.issuer}</p>
                  {award.description && <p className="text-sm text-gray-600 dark:text-gray-300">{award.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
