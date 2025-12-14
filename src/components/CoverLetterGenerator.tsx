import { useState } from 'react';
import type { ResumeData } from '../types';

interface CoverLetterGeneratorProps {
  resumeData: ResumeData;
  onClose: () => void;
}

export const CoverLetterGenerator = ({ resumeData, onClose }: CoverLetterGeneratorProps) => {
  const [jobTitle, setJobTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [hiringManager, setHiringManager] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('openai_api_key') || '');

  const generateCoverLetter = async () => {
    if (!apiKey) {
      alert('Please enter your OpenAI API key');
      return;
    }

    if (!jobTitle || !companyName) {
      alert('Please enter job title and company name');
      return;
    }

    setLoading(true);
    localStorage.setItem('openai_api_key', apiKey);

    try {
      const prompt = `Generate a professional cover letter based on the following information:

MY INFORMATION:
Name: ${resumeData.personalInfo.fullName}
Title: Professional
Email: ${resumeData.personalInfo.email}
Phone: ${resumeData.personalInfo.phone}

EXPERIENCE:
${resumeData.experience.map(exp => `- ${exp.jobTitle} at ${exp.company}: ${exp.description}`).join('\n')}

SKILLS:
${resumeData.skills.map(s => s.name).join(', ')}

EDUCATION:
${resumeData.education.map(edu => `- ${edu.degree} in ${edu.field} from ${edu.institution}`).join('\n')}

JOB INFORMATION:
Position: ${jobTitle}
Company: ${companyName}
${hiringManager ? `Hiring Manager: ${hiringManager}` : ''}
${jobDescription ? `Job Description: ${jobDescription}` : ''}

Write a compelling, professional cover letter that:
1. Opens with enthusiasm for the specific role and company
2. Highlights 2-3 most relevant experiences and achievements
3. Shows how my skills match the job requirements
4. Demonstrates knowledge of the company
5. Closes with a call to action
6. Uses professional but warm tone
7. Keep it to 3-4 paragraphs, around 300-400 words

Format the letter properly with salutation, body paragraphs, and closing.`;

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are a professional career advisor and cover letter expert. Generate compelling, ATS-friendly cover letters.',
            },
            {
              role: 'user',
              content: prompt,
            },
          ],
          temperature: 0.7,
          max_tokens: 1000,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate cover letter. Check your API key.');
      }

      const result = await response.json();
      const generatedLetter = result.choices[0]?.message?.content || '';
      setCoverLetter(generatedLetter);
    } catch (error) {
      alert('Error generating cover letter: ' + (error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const copyCoverLetter = () => {
    navigator.clipboard.writeText(coverLetter);
    alert('Cover letter copied to clipboard!');
  };

  const downloadCoverLetter = () => {
    const blob = new Blob([coverLetter], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${companyName}_cover_letter.txt`;
    a.click();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">📝 Cover Letter Generator</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-2xl"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* API Key */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              OpenAI API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-..."
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Job Title */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Job Title *
              </label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g., Senior Software Engineer"
                className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
            </div>

            {/* Company Name */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Company Name *
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g., Google"
                className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
            </div>
          </div>

          {/* Hiring Manager */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Hiring Manager Name (Optional)
            </label>
            <input
              type="text"
              value={hiringManager}
              onChange={(e) => setHiringManager(e.target.value)}
              placeholder="e.g., John Smith"
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            />
          </div>

          {/* Job Description */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Job Description (Optional)
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here for better tailoring..."
              rows={4}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 resize-none"
            />
          </div>

          {/* Generate Button */}
          <button
            onClick={generateCoverLetter}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 disabled:from-gray-400 disabled:to-gray-500 text-white px-6 py-3 rounded-lg font-semibold"
          >
            {loading ? '⏳ Generating...' : '✨ Generate Cover Letter'}
          </button>

          {/* Generated Cover Letter */}
          {coverLetter && (
            <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-lg text-gray-800 dark:text-white">Your Cover Letter</h3>
                <div className="flex gap-2">
                  <button
                    onClick={copyCoverLetter}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded text-sm"
                  >
                    📋 Copy
                  </button>
                  <button
                    onClick={downloadCoverLetter}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded text-sm"
                  >
                    💾 Download
                  </button>
                </div>
              </div>
              <div className="whitespace-pre-wrap text-gray-800 dark:text-gray-200 leading-relaxed">
                {coverLetter}
              </div>
            </div>
          )}

          {/* Tips */}
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">💡 Tips:</h4>
            <ul className="text-sm text-blue-700 dark:text-blue-400 space-y-1">
              <li>• Include the job description for better tailoring</li>
              <li>• Personalize with the hiring manager's name if available</li>
              <li>• Review and edit the generated letter to add your personal touch</li>
              <li>• Generate multiple versions and choose the best one</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
