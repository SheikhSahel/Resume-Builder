import { useState } from 'react';
import type { ResumeData } from '../types';

interface JobAnalyzerProps {
  resumeData: ResumeData;
  onClose: () => void;
}

interface AnalysisResult {
  score: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
  keywordDensity: { [key: string]: number };
}

export const JobAnalyzer = ({ resumeData, onClose }: JobAnalyzerProps) => {
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const extractKeywords = (text: string): string[] => {
    // Common words to filter out
    const stopWords = new Set([
      'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i',
      'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
      'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
      'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their',
      'is', 'are', 'was', 'were', 'been', 'being', 'has', 'had', 'having',
      'does', 'did', 'doing', 'can', 'could', 'should', 'would', 'may', 'might',
      'must', 'shall', 'will', 'am', 'our', 'your', 'me', 'him', 'them', 'us',
    ]);

    // Extract words, convert to lowercase, filter stop words and short words
    const words = text
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter((word) => word.length > 3 && !stopWords.has(word));

    // Count frequency and return words that appear at least twice
    const frequency: { [key: string]: number } = {};
    words.forEach((word) => {
      frequency[word] = (frequency[word] || 0) + 1;
    });

    return Object.entries(frequency)
      .filter(([, count]) => count >= 2)
      .sort((a, b) => b[1] - a[1])
      .map(([word]) => word)
      .slice(0, 30);
  };

  const getResumeText = (): string => {
    let text = '';

    // Personal info
    text += `${resumeData.personalInfo.fullName} ${resumeData.personalInfo.summary || ''} `;

    // Experience
    resumeData.experience.forEach((exp) => {
      text += `${exp.jobTitle} ${exp.company} ${exp.description} `;
    });

    // Education
    resumeData.education.forEach((edu) => {
      text += `${edu.degree} ${edu.field} ${edu.institution} `;
    });

    // Skills
    resumeData.skills.forEach((skill) => {
      text += `${skill.name} ${skill.level} `;
    });

    // Languages
    resumeData.languages.forEach((lang) => {
      text += `${lang.name} ${lang.proficiency} `;
    });

    // Projects
    resumeData.projects.forEach((proj) => {
      text += `${proj.title} ${proj.description} ${proj.technologies} `;
    });

    // Certifications
    resumeData.certifications.forEach((cert) => {
      text += `${cert.name} ${cert.issuer} `;
    });

    return text.toLowerCase();
  };

  const analyzeJob = () => {
    if (!jobDescription.trim()) return;

    setIsAnalyzing(true);

    setTimeout(() => {
      const jobKeywords = extractKeywords(jobDescription);
      const resumeText = getResumeText();

      // Find matched and missing keywords
      const matched: string[] = [];
      const missing: string[] = [];

      jobKeywords.forEach((keyword) => {
        if (resumeText.includes(keyword.toLowerCase())) {
          matched.push(keyword);
        } else {
          missing.push(keyword);
        }
      });

      // Calculate keyword density
      const density: { [key: string]: number } = {};
      matched.forEach((keyword) => {
        const count = (resumeText.match(new RegExp(keyword, 'gi')) || []).length;
        density[keyword] = count;
      });

      // Calculate match score
      const score = Math.round((matched.length / jobKeywords.length) * 100);

      // Generate suggestions
      const suggestions: string[] = [];

      if (score < 60) {
        suggestions.push('Consider adding more relevant keywords from the job description');
      }
      if (missing.length > 10) {
        suggestions.push(`You're missing ${missing.length} important keywords. Review the job requirements carefully.`);
      }
      if (score >= 60 && score < 80) {
        suggestions.push('Good match! Consider incorporating a few more key terms to improve your score.');
      }
      if (score >= 80) {
        suggestions.push('Excellent match! Your resume aligns well with this job description.');
      }

      // Check for action verbs
      const actionVerbs = ['led', 'managed', 'developed', 'created', 'improved', 'increased', 'reduced', 'implemented', 'designed', 'built'];
      const hasActionVerbs = actionVerbs.some((verb) => resumeText.includes(verb));
      if (!hasActionVerbs) {
        suggestions.push('Use more action verbs (led, managed, developed, etc.) to strengthen your resume.');
      }

      // Check for quantifiable achievements
      const hasNumbers = /\d+/.test(resumeText);
      if (!hasNumbers) {
        suggestions.push('Add quantifiable achievements (numbers, percentages, metrics) to demonstrate impact.');
      }

      // Suggest missing critical keywords
      if (missing.length > 0) {
        const topMissing = missing.slice(0, 5).join(', ');
        suggestions.push(`Consider adding these keywords: ${topMissing}`);
      }

      setAnalysis({
        score,
        matchedKeywords: matched,
        missingKeywords: missing,
        suggestions,
        keywordDensity: density,
      });

      setIsAnalyzing(false);
    }, 500);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100 dark:bg-green-900/40 dark:text-green-200';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/40 dark:text-yellow-200';
    return 'text-red-600 bg-red-100 dark:bg-red-900/40 dark:text-red-200';
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50">
            🎯 Job Description Analyzer
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-2xl"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Input Section */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Paste Job Description
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the full job description here..."
              className="w-full h-48 px-4 py-3 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-700 dark:text-gray-50 resize-none"
            />
          </div>

          <button
            onClick={analyzeJob}
            disabled={!jobDescription.trim() || isAnalyzing}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            {isAnalyzing ? 'Analyzing...' : '🔍 Analyze Match'}
          </button>

          {/* Analysis Results */}
          {analysis && (
            <div className="space-y-6 mt-6">
              {/* Match Score */}
              <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-50 mb-4">
                  Match Score
                </h3>
                <div className="flex items-center gap-4">
                  <div className={`text-6xl font-bold px-6 py-3 rounded-lg ${getScoreColor(analysis.score)}`}>
                    {analysis.score}%
                  </div>
                  <div className="flex-1">
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-4">
                      <div
                        className={`h-4 rounded-full transition-all ${
                          analysis.score >= 80
                            ? 'bg-green-500'
                            : analysis.score >= 60
                            ? 'bg-yellow-500'
                            : 'bg-red-500'
                        }`}
                        style={{ width: `${analysis.score}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      {analysis.matchedKeywords.length} of {analysis.matchedKeywords.length + analysis.missingKeywords.length} keywords matched
                    </p>
                  </div>
                </div>
              </div>

              {/* Suggestions */}
              <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100 mb-3 flex items-center">
                  <span className="mr-2">💡</span> Suggestions
                </h3>
                <ul className="space-y-2">
                  {analysis.suggestions.map((suggestion, idx) => (
                    <li key={idx} className="text-sm text-blue-800 dark:text-blue-200 flex items-start">
                      <span className="mr-2">•</span>
                      <span>{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Matched Keywords */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-50 mb-3 flex items-center">
                  <span className="mr-2">✅</span> Matched Keywords ({analysis.matchedKeywords.length})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {analysis.matchedKeywords.map((keyword, idx) => (
                    <span
                      key={idx}
                      className="bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {keyword} ({analysis.keywordDensity[keyword] || 0}x)
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Keywords */}
              {analysis.missingKeywords.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-50 mb-3 flex items-center">
                    <span className="mr-2">⚠️</span> Missing Keywords ({analysis.missingKeywords.length})
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {analysis.missingKeywords.map((keyword, idx) => (
                      <span
                        key={idx}
                        className="bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Items */}
              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <h3 className="text-lg font-bold text-yellow-900 dark:text-yellow-100 mb-3 flex items-center">
                  <span className="mr-2">📝</span> Next Steps
                </h3>
                <ol className="space-y-2 list-decimal list-inside">
                  <li className="text-sm text-yellow-800 dark:text-yellow-200">
                    Review missing keywords and determine which ones are relevant to your experience
                  </li>
                  <li className="text-sm text-yellow-800 dark:text-yellow-200">
                    Incorporate relevant keywords naturally into your experience descriptions
                  </li>
                  <li className="text-sm text-yellow-800 dark:text-yellow-200">
                    Add quantifiable achievements that demonstrate these skills
                  </li>
                  <li className="text-sm text-yellow-800 dark:text-yellow-200">
                    Rerun the analysis after making changes to see your improved score
                  </li>
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
