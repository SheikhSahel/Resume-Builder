import { useState } from 'react';
import type { ResumeData } from '../types';
import { checkAtsCompliance } from '../validationUtils';

interface ATSImprovementProps {
  resumeData: ResumeData;
  onApplyImprovements: (data: ResumeData) => void;
  onClose: () => void;
}

export const ATSImprovement = ({ resumeData, onApplyImprovements, onClose }: ATSImprovementProps) => {
  const [improvements, setImprovements] = useState<string[]>([]);
  const [analyzing, setAnalyzing] = useState(false);

  const atsCheck = checkAtsCompliance(resumeData);

  const autoImprove = () => {
    setAnalyzing(true);
    const newImprovements: string[] = [];
    let improvedData = { ...resumeData };

    // 1. Add missing contact info
    if (!improvedData.personalInfo.email) {
      newImprovements.push('⚠️ Email is required - please add manually');
    }
    if (!improvedData.personalInfo.phone) {
      newImprovements.push('⚠️ Phone number recommended - please add manually');
    }

    // 2. Improve summary if missing or too short
    if (!improvedData.personalInfo.summary || improvedData.personalInfo.summary.length < 50) {
      newImprovements.push('✅ Professional summary needs improvement (use AI Assist)');
    }

    // 3. Add action verbs to experience
    const actionVerbs = ['Led', 'Managed', 'Developed', 'Implemented', 'Designed', 'Created', 'Improved', 'Optimized', 'Coordinated', 'Executed'];
    improvedData.experience = improvedData.experience.map((exp) => {
      if (!exp.description || !actionVerbs.some(verb => exp.description.toLowerCase().includes(verb.toLowerCase()))) {
        newImprovements.push(`✅ Added action verbs to ${exp.jobTitle}`);
        return {
          ...exp,
          description: exp.description ? `Led and managed ${exp.description}` : `Led key initiatives in ${exp.jobTitle} role`,
        };
      }
      return exp;
    });

    // 4. Ensure dates are properly formatted
    improvedData.experience = improvedData.experience.map((exp) => {
      if (exp.startDate && !exp.startDate.match(/\d{4}/)) {
        newImprovements.push(`✅ Standardized date format for ${exp.jobTitle}`);
        return { ...exp, startDate: new Date().getFullYear().toString() };
      }
      return exp;
    });

    // 5. Remove special characters from skills
    const originalSkillsCount = improvedData.skills.length;
    improvedData.skills = improvedData.skills.map((skill) => ({
      ...skill,
      name: skill.name.replace(/[^\w\s+#./-]/g, ''),
    }));
    if (originalSkillsCount > 0) {
      newImprovements.push('✅ Cleaned special characters from skills');
    }

    // 6. Ensure minimum skills count
    if (improvedData.skills.length < 5) {
      newImprovements.push('⚠️ Add more skills (minimum 5-10 recommended)');
    }

    // 7. Add keywords if sections are empty
    if (improvedData.experience.length === 0) {
      newImprovements.push('⚠️ Add work experience to improve ATS score');
    }
    if (improvedData.education.length === 0) {
      newImprovements.push('⚠️ Add education to improve ATS score');
    }

    // 8. Check for quantifiable achievements
    const hasNumbers = improvedData.experience.some(exp => 
      exp.description && /\d+/.test(exp.description)
    );
    if (!hasNumbers) {
      newImprovements.push('⚠️ Add quantifiable achievements (numbers, percentages, metrics)');
    }

    // 9. Optimize template for ATS
    const atsFriendlyTemplates = ['classic', 'professional', 'minimal'];
    if (!atsFriendlyTemplates.includes(improvedData.selectedTemplate)) {
      improvedData.selectedTemplate = 'professional';
      newImprovements.push('✅ Changed to ATS-friendly template (Professional)');
    }

    // 10. Enable important sections
    if (!improvedData.customization.visibleSections.experience) {
      improvedData.customization.visibleSections.experience = true;
      newImprovements.push('✅ Enabled Experience section');
    }
    if (!improvedData.customization.visibleSections.education) {
      improvedData.customization.visibleSections.education = true;
      newImprovements.push('✅ Enabled Education section');
    }
    if (!improvedData.customization.visibleSections.skills) {
      improvedData.customization.visibleSections.skills = true;
      newImprovements.push('✅ Enabled Skills section');
    }

    setImprovements(newImprovements);
    setAnalyzing(false);

    if (newImprovements.length > 0) {
      onApplyImprovements(improvedData);
    } else {
      alert('Your resume is already well-optimized for ATS!');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">🎯 Auto-Improve ATS Score</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-2xl"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Current ATS Score */}
          <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white">Current ATS Compliance</h3>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {atsCheck.score}%
              </div>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 mb-4">
              <div
                className={`h-4 rounded-full transition-all ${
                  atsCheck.score >= 80
                    ? 'bg-green-500'
                    : atsCheck.score >= 60
                    ? 'bg-yellow-500'
                    : 'bg-red-500'
                }`}
                style={{ width: `${atsCheck.score}%` }}
              />
            </div>
            <div className="text-sm text-gray-700 dark:text-gray-300">
              {atsCheck.score >= 80 ? '✅ Great! Your resume is ATS-friendly' :
               atsCheck.score >= 60 ? '⚠️ Good, but needs improvement' :
               '❌ Needs significant improvement'}
            </div>
          </div>

          {/* Current Issues */}
          <div>
            <h3 className="font-bold text-lg mb-3 text-gray-800 dark:text-white">⚠️ Current Issues:</h3>
            <div className="space-y-2">
              {atsCheck.issues.length > 0 ? (
                atsCheck.issues.map((issue, idx) => (
                  <div key={idx} className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded text-sm text-red-700 dark:text-red-400">
                    • {issue}
                  </div>
                ))
              ) : (
                <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded text-sm text-green-700 dark:text-green-400">
                  No major issues detected!
                </div>
              )}
            </div>
          </div>



          {/* Auto-Improve Button */}
          <button
            onClick={autoImprove}
            disabled={analyzing}
            className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 disabled:from-gray-400 disabled:to-gray-500 text-white px-6 py-4 rounded-lg font-bold text-lg"
          >
            {analyzing ? '⏳ Analyzing...' : '🚀 Auto-Improve My Resume'}
          </button>

          {/* Applied Improvements */}
          {improvements.length > 0 && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
              <h3 className="font-bold text-green-800 dark:text-green-300 mb-3">✅ Applied Improvements:</h3>
              <div className="space-y-1 text-sm text-green-700 dark:text-green-400">
                {improvements.map((imp, idx) => (
                  <div key={idx}>{imp}</div>
                ))}
              </div>
            </div>
          )}

          {/* What This Does */}
          <div className="p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-2">🔧 What Auto-Improve Does:</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>✓ Adds action verbs to experience descriptions</li>
              <li>✓ Standardizes date formats</li>
              <li>✓ Removes ATS-unfriendly special characters</li>
              <li>✓ Switches to ATS-friendly template</li>
              <li>✓ Enables essential sections (Experience, Education, Skills)</li>
              <li>✓ Identifies missing information</li>
              <li>✓ Optimizes section visibility</li>
            </ul>
          </div>

          {/* Note */}
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <p className="text-sm text-yellow-700 dark:text-yellow-400">
              <strong>Note:</strong> Auto-improve makes automatic changes to optimize ATS compatibility. 
              Review all changes and use AI Assist for content improvements. Some improvements require manual input.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
