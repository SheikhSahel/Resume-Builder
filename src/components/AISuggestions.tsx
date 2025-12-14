import { useState } from 'react';
import type { ResumeData } from '../types';

interface AISuggestionsProps {
  resumeData: ResumeData;
  onApplySuggestion: (section: string, content: string) => void;
  onClose: () => void;
}

type SuggestionType = 'summary' | 'experience' | 'skills' | 'improvement';

interface Suggestion {
  type: SuggestionType;
  title: string;
  content: string;
  applyTo?: string;
}

export const AISuggestions = ({ resumeData, onApplySuggestion, onClose }: AISuggestionsProps) => {
  const [apiKey, setApiKey] = useState(localStorage.getItem('openai_api_key') || '');
  const [suggestionType, setSuggestionType] = useState<SuggestionType>('summary');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [customPrompt] = useState('');

  const saveApiKey = () => {
    localStorage.setItem('openai_api_key', apiKey);
    alert('API Key saved securely in your browser!');
  };

  const generateSuggestions = async () => {
    if (!apiKey.trim()) {
      setError('Please enter your OpenAI API key');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setSuggestions([]);

    try {
      const prompt = buildPrompt(suggestionType);
      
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
              content: 'You are a professional resume writing expert. Provide clear, concise, and impactful suggestions that will help the candidate stand out.',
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
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to generate suggestions');
      }

      const data = await response.json();
      const aiResponse = data.choices[0]?.message?.content || '';

      parseSuggestions(aiResponse, suggestionType);
    } catch (err: any) {
      setError(err.message || 'Failed to generate suggestions');
    } finally {
      setIsGenerating(false);
    }
  };

  const buildPrompt = (type: SuggestionType): string => {
    const resumeContext = `
Resume Data:
Name: ${resumeData.personalInfo.fullName}
Current Summary: ${resumeData.personalInfo.summary || 'None'}
Experience: ${resumeData.experience.length} positions
Education: ${resumeData.education.length} entries
Skills: ${resumeData.skills.map(s => s.name).join(', ')}
`;

    switch (type) {
      case 'summary':
        return `${resumeContext}\n\nGenerate 3 different professional summary options for this resume. Each should be 2-3 sentences, highlighting key strengths. Format as:
1. [Summary text]
2. [Summary text]
3. [Summary text]`;

      case 'experience':
        const firstJob = resumeData.experience[0];
        if (!firstJob) {
          return 'No experience data available.';
        }
        return `${resumeContext}\n\nImprove this job description:
Title: ${firstJob.jobTitle}
Company: ${firstJob.company}
Current Description: ${firstJob.description || 'None'}

Generate 3-5 bullet points using action verbs, quantifiable achievements, and impact. Format as:
• [Bullet point]
• [Bullet point]
• [Bullet point]`;

      case 'skills':
        return `${resumeContext}\n\nBased on this resume, suggest 5-10 additional relevant skills the candidate might have or should consider adding. Focus on in-demand technical and soft skills. Format as a comma-separated list.`;

      case 'improvement':
        return `${resumeContext}\n\nAnalyze this resume and provide 5 specific improvement suggestions. Focus on:
1. Content gaps
2. Keyword optimization
3. Formatting issues
4. Missing sections
5. Overall impact

Format as:
1. [Suggestion]
2. [Suggestion]
etc.`;

      default:
        return customPrompt || 'Please provide resume improvement suggestions.';
    }
  };

  const parseSuggestions = (aiResponse: string, type: SuggestionType) => {
    const lines = aiResponse.split('\n').filter((line) => line.trim());
    const newSuggestions: Suggestion[] = [];

    if (type === 'summary') {
      lines.forEach((line, idx) => {
        const cleaned = line.replace(/^\d+\.\s*/, '').trim();
        if (cleaned) {
          newSuggestions.push({
            type: 'summary',
            title: `Summary Option ${idx + 1}`,
            content: cleaned,
            applyTo: 'personalInfo.summary',
          });
        }
      });
    } else if (type === 'experience') {
      const bulletPoints = lines
        .filter((line) => line.includes('•') || line.match(/^\d+\./))
        .map((line) => line.replace(/^[•\-\d\.\s]+/, '').trim());
      
      if (bulletPoints.length > 0) {
        newSuggestions.push({
          type: 'experience',
          title: 'Improved Job Description',
          content: bulletPoints.join('\n• '),
          applyTo: 'experience',
        });
      }
    } else if (type === 'skills') {
      const skills = aiResponse
        .split(/[,\n]/)
        .map((s) => s.trim())
        .filter((s) => s.length > 0 && s.length < 50);
      
      newSuggestions.push({
        type: 'skills',
        title: 'Suggested Skills',
        content: skills.join(', '),
        applyTo: 'skills',
      });
    } else {
      lines.forEach((line, idx) => {
        const cleaned = line.replace(/^\d+\.\s*/, '').trim();
        if (cleaned && cleaned.length > 10) {
          newSuggestions.push({
            type: 'improvement',
            title: `Improvement ${idx + 1}`,
            content: cleaned,
          });
        }
      });
    }

    setSuggestions(newSuggestions);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 flex justify-between items-center z-10">
          <div>
            <h2 className="text-2xl font-bold">🤖 AI Content Suggestions</h2>
            <p className="text-purple-100 text-sm mt-1">Powered by OpenAI GPT-4</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 text-2xl"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* API Key Section */}
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 p-4 rounded-lg">
            <h3 className="font-bold text-yellow-900 dark:text-yellow-100 mb-2 flex items-center">
              <span className="mr-2">🔑</span> OpenAI API Key
            </h3>
            <p className="text-sm text-yellow-800 dark:text-yellow-200 mb-3">
              Enter your OpenAI API key to generate AI-powered content suggestions. Your key is stored securely in your browser.
            </p>
            <div className="flex gap-2">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-..."
                className="flex-1 px-3 py-2 border border-yellow-300 dark:border-yellow-700 rounded-lg dark:bg-gray-700 dark:text-gray-50 text-sm"
              />
              <button
                onClick={saveApiKey}
                className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg font-semibold text-sm"
              >
                Save Key
              </button>
            </div>
            <p className="text-xs text-yellow-700 dark:text-yellow-300 mt-2">
              Get your API key from <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="underline">OpenAI Platform</a>
            </p>
          </div>

          {/* Suggestion Type Selector */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              What would you like help with?
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <button
                onClick={() => setSuggestionType('summary')}
                className={`p-4 rounded-lg border-2 transition ${
                  suggestionType === 'summary'
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'
                }`}
              >
                <div className="text-2xl mb-1">📝</div>
                <div className="text-sm font-semibold">Professional Summary</div>
              </button>

              <button
                onClick={() => setSuggestionType('experience')}
                className={`p-4 rounded-lg border-2 transition ${
                  suggestionType === 'experience'
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'
                }`}
              >
                <div className="text-2xl mb-1">💼</div>
                <div className="text-sm font-semibold">Experience Bullets</div>
              </button>

              <button
                onClick={() => setSuggestionType('skills')}
                className={`p-4 rounded-lg border-2 transition ${
                  suggestionType === 'skills'
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'
                }`}
              >
                <div className="text-2xl mb-1">⚡</div>
                <div className="text-sm font-semibold">Skill Suggestions</div>
              </button>

              <button
                onClick={() => setSuggestionType('improvement')}
                className={`p-4 rounded-lg border-2 transition ${
                  suggestionType === 'improvement'
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'
                }`}
              >
                <div className="text-2xl mb-1">🎯</div>
                <div className="text-sm font-semibold">Improvements</div>
              </button>
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={generateSuggestions}
            disabled={!apiKey.trim() || isGenerating}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-400 text-white px-6 py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <span className="animate-spin">⏳</span>
                Generating...
              </>
            ) : (
              <>
                <span>✨</span>
                Generate AI Suggestions
              </>
            )}
          </button>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 rounded-lg">
              <p className="text-red-800 dark:text-red-200 text-sm">
                <strong>Error:</strong> {error}
              </p>
            </div>
          )}

          {/* Suggestions Display */}
          {suggestions.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-50">
                AI-Generated Suggestions
              </h3>
              {suggestions.map((suggestion, idx) => (
                <div
                  key={idx}
                  className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 p-4 rounded-lg"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-50">
                      {suggestion.title}
                    </h4>
                    {suggestion.applyTo && (
                      <button
                        onClick={() => onApplySuggestion(suggestion.applyTo!, suggestion.content)}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-semibold"
                      >
                        Apply
                      </button>
                    )}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-sm whitespace-pre-wrap">
                    {suggestion.content}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Info Box */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
              💡 Tips for Best Results
            </h4>
            <ul className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
              <li>• Make sure your resume has relevant data filled in</li>
              <li>• Try different suggestion types to explore various improvements</li>
              <li>• Review and customize AI suggestions before applying</li>
              <li>• Use multiple generations to get diverse options</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
