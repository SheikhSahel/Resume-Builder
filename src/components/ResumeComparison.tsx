import { useState, useEffect } from 'react';
import { getAllResumes, type SavedResume } from '../multiResumeStorage';
import { ResumePreview } from './ResumePreview';

interface ResumeComparisonProps {
  onClose: () => void;
}

export const ResumeComparison = ({ onClose }: ResumeComparisonProps) => {
  const [resumes, setResumes] = useState<SavedResume[]>([]);
  const [selectedResume1, setSelectedResume1] = useState<SavedResume | null>(null);
  const [selectedResume2, setSelectedResume2] = useState<SavedResume | null>(null);

  useEffect(() => {
    const allResumes = getAllResumes();
    setResumes(allResumes);
    if (allResumes.length >= 2) {
      setSelectedResume1(allResumes[0]);
      setSelectedResume2(allResumes[1]);
    }
  }, []);

  const getDifferences = () => {
    if (!selectedResume1 || !selectedResume2) return [];

    const diffs = [];
    const r1 = selectedResume1.data;
    const r2 = selectedResume2.data;

    // Compare sections
    if (r1.experience.length !== r2.experience.length) {
      diffs.push(`Experience: ${r1.experience.length} vs ${r2.experience.length} entries`);
    }
    if (r1.education.length !== r2.education.length) {
      diffs.push(`Education: ${r1.education.length} vs ${r2.education.length} entries`);
    }
    if (r1.skills.length !== r2.skills.length) {
      diffs.push(`Skills: ${r1.skills.length} vs ${r2.skills.length} skills`);
    }
    if (r1.certifications.length !== r2.certifications.length) {
      diffs.push(`Certifications: ${r1.certifications.length} vs ${r2.certifications.length} entries`);
    }
    if (r1.projects.length !== r2.projects.length) {
      diffs.push(`Projects: ${r1.projects.length} vs ${r2.projects.length} entries`);
    }
    if (r1.selectedTemplate !== r2.selectedTemplate) {
      diffs.push(`Template: ${r1.selectedTemplate} vs ${r2.selectedTemplate}`);
    }
    if (r1.personalInfo.summary !== r2.personalInfo.summary) {
      diffs.push('Different professional summaries');
    }

    return diffs;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-7xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">⚖️ Resume Comparison</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-2xl"
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          {resumes.length < 2 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              You need at least 2 saved resumes to compare. Create more resumes in Resume Manager!
            </div>
          ) : (
            <>
              {/* Selection Dropdowns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                    Resume 1
                  </label>
                  <select
                    value={selectedResume1?.id || ''}
                    onChange={(e) => {
                      const resume = resumes.find((r) => r.id === e.target.value);
                      setSelectedResume1(resume || null);
                    }}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  >
                    {resumes.map((resume) => (
                      <option key={resume.id} value={resume.id}>
                        {resume.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                    Resume 2
                  </label>
                  <select
                    value={selectedResume2?.id || ''}
                    onChange={(e) => {
                      const resume = resumes.find((r) => r.id === e.target.value);
                      setSelectedResume2(resume || null);
                    }}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  >
                    {resumes.map((resume) => (
                      <option key={resume.id} value={resume.id}>
                        {resume.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Key Differences */}
              {selectedResume1 && selectedResume2 && (
                <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <h3 className="font-bold text-blue-800 dark:text-blue-300 mb-3">📊 Key Differences:</h3>
                  {getDifferences().length > 0 ? (
                    <ul className="space-y-1 text-sm text-blue-700 dark:text-blue-400">
                      {getDifferences().map((diff, idx) => (
                        <li key={idx}>• {diff}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-blue-700 dark:text-blue-400">
                      These resumes have identical content (excluding styling).
                    </p>
                  )}
                </div>
              )}

              {/* Side-by-Side Comparison */}
              {selectedResume1 && selectedResume2 && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Resume 1 */}
                  <div className="border-2 border-blue-500 rounded-lg p-4 bg-gray-50 dark:bg-gray-900">
                    <div className="mb-3 flex justify-between items-center">
                      <h3 className="font-bold text-lg text-gray-800 dark:text-white">{selectedResume1.name}</h3>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        <div>Template: {selectedResume1.data.selectedTemplate}</div>
                        <div>Modified: {new Date(selectedResume1.lastModified).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <div className="transform scale-75 origin-top-left w-[133%]">
                      <ResumePreview data={selectedResume1.data} />
                    </div>
                  </div>

                  {/* Resume 2 */}
                  <div className="border-2 border-purple-500 rounded-lg p-4 bg-gray-50 dark:bg-gray-900">
                    <div className="mb-3 flex justify-between items-center">
                      <h3 className="font-bold text-lg text-gray-800 dark:text-white">{selectedResume2.name}</h3>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        <div>Template: {selectedResume2.data.selectedTemplate}</div>
                        <div>Modified: {new Date(selectedResume2.lastModified).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <div className="transform scale-75 origin-top-left w-[133%]">
                      <ResumePreview data={selectedResume2.data} />
                    </div>
                  </div>
                </div>
              )}

              {/* Stats Comparison */}
              {selectedResume1 && selectedResume2 && (
                <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-3">
                  <div className="p-4 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-center">
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Experience</div>
                    <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                      {selectedResume1.data.experience.length}
                    </div>
                    <div className="text-sm text-purple-600 dark:text-purple-400 mt-1">
                      vs {selectedResume2.data.experience.length}
                    </div>
                  </div>
                  <div className="p-4 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-center">
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Education</div>
                    <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                      {selectedResume1.data.education.length}
                    </div>
                    <div className="text-sm text-purple-600 dark:text-purple-400 mt-1">
                      vs {selectedResume2.data.education.length}
                    </div>
                  </div>
                  <div className="p-4 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-center">
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Skills</div>
                    <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                      {selectedResume1.data.skills.length}
                    </div>
                    <div className="text-sm text-purple-600 dark:text-purple-400 mt-1">
                      vs {selectedResume2.data.skills.length}
                    </div>
                  </div>
                  <div className="p-4 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-center">
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Projects</div>
                    <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                      {selectedResume1.data.projects.length}
                    </div>
                    <div className="text-sm text-purple-600 dark:text-purple-400 mt-1">
                      vs {selectedResume2.data.projects.length}
                    </div>
                  </div>
                  <div className="p-4 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-center">
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Certs</div>
                    <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                      {selectedResume1.data.certifications.length}
                    </div>
                    <div className="text-sm text-purple-600 dark:text-purple-400 mt-1">
                      vs {selectedResume2.data.certifications.length}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
