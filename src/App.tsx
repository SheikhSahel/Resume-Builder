import { useState, useEffect } from 'react';
import './App.css';
import { PersonalInfoForm } from './components/PersonalInfoForm';
import { ExperienceForm } from './components/ExperienceForm';
import { EducationForm } from './components/EducationForm';
import { SkillsForm } from './components/SkillsForm';
import { CertificationForm } from './components/CertificationForm';
import { LanguagesForm } from './components/LanguagesForm';
import { ProjectsForm } from './components/ProjectsForm';
import { SocialLinksForm } from './components/SocialLinksForm';
import { VolunteerForm } from './components/VolunteerForm';
import { AwardsForm } from './components/AwardsForm';
import { ResumePreview } from './components/ResumePreview';
import { TemplateSelector } from './components/TemplateSelector';
import { JobAnalyzer } from './components/JobAnalyzer';
import { ResumeManager } from './components/ResumeManager';
import { AISuggestions } from './components/AISuggestions';
import { CoverLetterGenerator } from './components/CoverLetterGenerator';
import { JobTracker } from './components/JobTracker';
import { ResumeComparison } from './components/ResumeComparison';
import { ATSImprovement } from './components/ATSImprovement';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import type { ResumeData, Experience, Education, Certification, Language, Project, SocialLink, VolunteerWork, Award, Skill, TemplateType } from './types';
import { saveToLocalStorage, loadFromLocalStorage, getInitialResumeData } from './storage';
import type { SavedResume } from './multiResumeStorage';
import { getActiveResumeId, setActiveResumeId, saveResume, getResumeById, clearActiveResumeId } from './multiResumeStorage';
import { generatePDF } from './pdfGenerator';
import { generateDOCX } from './docxGenerator';
import { exportToJSON, exportToPlainText, importFromJSON } from './exportUtils';
import { UndoRedoManager } from './undoRedoManager';
import { getResumeStatistics, checkAtsCompliance } from './validationUtils';

function App() {
  const [resumeData, setResumeData] = useState<ResumeData>(getInitialResumeData());
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [showStatistics, setShowStatistics] = useState(false);
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [showCustomization, setShowCustomization] = useState(false);
  const [showJobAnalyzer, setShowJobAnalyzer] = useState(false);
  const [showResumeManager, setShowResumeManager] = useState(false);
  const [showAISuggestions, setShowAISuggestions] = useState(false);
  const [showCoverLetter, setShowCoverLetter] = useState(false);
  const [showJobTracker, setShowJobTracker] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [showATSImprovement, setShowATSImprovement] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [currentResume, setCurrentResume] = useState<SavedResume | null>(null);
  const [resumeName, setResumeName] = useState('My Resume');
  const [undoRedoManager, setUndoRedoManager] = useState<UndoRedoManager | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    // Force light theme as a safe default to avoid black screen
    return 'light';
  });

  // Keep HTML in sync with selected theme
  useEffect(() => {
    // Persist theme choice; dark styles will apply via the wrapper div's class
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Load data from localStorage on mount
  useEffect(() => {
    // Check if there's an active resume in multi-resume mode
    const activeResumeId = getActiveResumeId();
    if (activeResumeId) {
      const savedResume = getResumeById(activeResumeId);
      if (savedResume) {
        setResumeData(savedResume.data);
        setCurrentResume(savedResume);
        setResumeName(savedResume.name);
        setUndoRedoManager(new UndoRedoManager(savedResume.data));
        setLoading(false);
        return;
      }
    }

    // Fallback to single-resume mode
    const savedData = loadFromLocalStorage();
    if (savedData) {
      setResumeData(savedData);
      setUndoRedoManager(new UndoRedoManager(savedData));
    } else {
      setUndoRedoManager(new UndoRedoManager(resumeData));
    }
    setLoading(false);
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (!loading) {
      // If in multi-resume mode, save to the specific resume
      if (currentResume) {
        const updatedResume: SavedResume = {
          ...currentResume,
          data: resumeData,
          name: resumeName,
          lastModified: Date.now(),
        };
        saveResume(updatedResume);
        setCurrentResume(updatedResume);
      } else {
        // Fallback to single-resume mode
        saveToLocalStorage(resumeData);
      }
    }
  }, [resumeData, resumeName, loading]);

  // Add to undo history
  const addToHistory = (newData: ResumeData) => {
    if (undoRedoManager) {
      undoRedoManager.push(newData);
    }
  };

  const handleUndo = () => {
    if (undoRedoManager?.canUndo()) {
      const previousState = undoRedoManager.undo();
      if (previousState) {
        setResumeData(previousState);
      }
    }
  };

  const handleRedo = () => {
    if (undoRedoManager?.canRedo()) {
      const nextState = undoRedoManager.redo();
      if (nextState) {
        setResumeData(nextState);
      }
    }
  };

  const updateResumeData = (newData: ResumeData) => {
    setResumeData(newData);
    addToHistory(newData);
  };

  const handlePersonalInfoChange = (field: keyof ResumeData['personalInfo'], value: string) => {
    const newData = {
      ...resumeData,
      personalInfo: { ...resumeData.personalInfo, [field]: value },
    };
    updateResumeData(newData);
  };

  const handleAddExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      jobTitle: '',
      company: '',
      startDate: '',
      endDate: '',
      currentlyWorking: false,
      description: '',
    };
    const newData = {
      ...resumeData,
      experience: [...resumeData.experience, newExperience],
    };
    updateResumeData(newData);
  };

  const handleUpdateExperience = (id: string, field: keyof Experience, value: string | boolean) => {
    const newData = {
      ...resumeData,
      experience: resumeData.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    };
    updateResumeData(newData);
  };

  const handleDeleteExperience = (id: string) => {
    const newData = {
      ...resumeData,
      experience: resumeData.experience.filter((exp) => exp.id !== id),
    };
    updateResumeData(newData);
  };

  const handleAddEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      field: '',
      graduationDate: '',
    };
    const newData = {
      ...resumeData,
      education: [...resumeData.education, newEducation],
    };
    updateResumeData(newData);
  };

  const handleUpdateEducation = (id: string, field: keyof Education, value: string) => {
    const newData = {
      ...resumeData,
      education: resumeData.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    };
    updateResumeData(newData);
  };

  const handleDeleteEducation = (id: string) => {
    const newData = {
      ...resumeData,
      education: resumeData.education.filter((edu) => edu.id !== id),
    };
    updateResumeData(newData);
  };

  const handleSkillsChange = (skills: Skill[]) => {
    const newData = { ...resumeData, skills };
    updateResumeData(newData);
  };

  const handleAddCertification = () => {
    const newCertification: Certification = {
      id: Date.now().toString(),
      name: '',
      issuer: '',
      issueDate: '',
    };
    const newData = {
      ...resumeData,
      certifications: [...resumeData.certifications, newCertification],
    };
    updateResumeData(newData);
  };

  const handleUpdateCertification = (id: string, field: keyof Certification, value: string) => {
    const newData = {
      ...resumeData,
      certifications: resumeData.certifications.map((cert) =>
        cert.id === id ? { ...cert, [field]: value } : cert
      ),
    };
    updateResumeData(newData);
  };

  const handleDeleteCertification = (id: string) => {
    const newData = {
      ...resumeData,
      certifications: resumeData.certifications.filter((cert) => cert.id !== id),
    };
    updateResumeData(newData);
  };

  const handleLanguagesChange = (languages: Language[]) => {
    const newData = { ...resumeData, languages };
    updateResumeData(newData);
  };

  const handleProjectsChange = (projects: Project[]) => {
    const newData = { ...resumeData, projects };
    updateResumeData(newData);
  };

  const handleSocialLinksChange = (socialLinks: SocialLink[]) => {
    const newData = { ...resumeData, socialLinks };
    updateResumeData(newData);
  };

  const handleVolunteerChange = (volunteer: VolunteerWork[]) => {
    const newData = { ...resumeData, volunteer };
    updateResumeData(newData);
  };

  const handleAwardsChange = (awards: Award[]) => {
    const newData = { ...resumeData, awards };
    updateResumeData(newData);
  };

  const handleTemplateChange = (template: TemplateType) => {
    const newData = { ...resumeData, selectedTemplate: template };
    updateResumeData(newData);
  };

  const handleCustomizationChange = (key: string, value: any) => {
    const newData = {
      ...resumeData,
      customization: { ...resumeData.customization, [key]: value },
    };
    updateResumeData(newData);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleGeneratePDF = async () => {
    setGenerating(true);
    try {
      await generatePDF(resumeData, 'resume-preview');
    } catch (error) {
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const handleGenerateDOCX = async () => {
    setGenerating(true);
    try {
      await generateDOCX(resumeData, `${resumeData.personalInfo.fullName || 'resume'}.docx`);
    } catch (error) {
      alert('Failed to generate DOCX. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const handleExportJSON = () => {
    exportToJSON(resumeData, `${resumeData.personalInfo.fullName || 'resume'}.json`);
  };

  const handleExportPlainText = () => {
    exportToPlainText(resumeData, `${resumeData.personalInfo.fullName || 'resume'}.txt`);
  };

  const handleImportJSON = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const importedData = await importFromJSON(file);
      if (importedData) {
        updateResumeData(importedData);
        alert('Resume imported successfully!');
      } else {
        alert('Failed to import resume. Please ensure the file is valid JSON.');
      }
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      const initialData = getInitialResumeData();
      setResumeData(initialData);
      setUndoRedoManager(new UndoRedoManager(initialData));
      localStorage.removeItem('resumeData');
    }
  };

  const handleSelectResume = (resume: SavedResume) => {
    setResumeData(resume.data);
    setCurrentResume(resume);
    setResumeName(resume.name);
    setUndoRedoManager(new UndoRedoManager(resume.data));
    setActiveResumeId(resume.id);
  };

  const handleCreateNewResume = () => {
    const initialData = getInitialResumeData();
    const newResume: SavedResume = {
      id: Date.now().toString(),
      name: 'New Resume',
      data: initialData,
      createdAt: Date.now(),
      lastModified: Date.now(),
    };
    saveResume(newResume);
    handleSelectResume(newResume);
  };

  const handleSaveCurrentResume = () => {
    if (!currentResume) {
      // Create a new saved resume from current data
      const newResume: SavedResume = {
        id: Date.now().toString(),
        name: resumeName || 'My Resume',
        data: resumeData,
        createdAt: Date.now(),
        lastModified: Date.now(),
      };
      saveResume(newResume);
      setCurrentResume(newResume);
      setActiveResumeId(newResume.id);
      alert('Resume saved successfully!');
    }
  };

  const handleApplyAISuggestion = (section: string, content: string) => {
    if (section === 'personalInfo.summary') {
      const newData = {
        ...resumeData,
        personalInfo: { ...resumeData.personalInfo, summary: content },
      };
      updateResumeData(newData);
      alert('Summary applied successfully!');
    } else if (section === 'experience' && resumeData.experience.length > 0) {
      const newData = {
        ...resumeData,
        experience: resumeData.experience.map((exp, idx) =>
          idx === 0 ? { ...exp, description: content } : exp
        ),
      };
      updateResumeData(newData);
      alert('Experience description applied successfully!');
    } else if (section === 'skills') {
      const skillNames = content.split(',').map((s) => s.trim()).filter((s) => s);
      const newSkills = skillNames.map((name) => ({
        id: Date.now().toString() + Math.random(),
        name,
        level: 'intermediate' as const,
      }));
      const newData = {
        ...resumeData,
        skills: [...resumeData.skills, ...newSkills],
      };
      updateResumeData(newData);
      alert(`Added ${skillNames.length} new skills!`);
    }
    setShowAISuggestions(false);
  };

  const handleApplyATSImprovements = (improvedData: ResumeData) => {
    updateResumeData(improvedData);
    alert('ATS improvements applied successfully!');
  };

  const stats = getResumeStatistics(resumeData);
  const atsCheck = checkAtsCompliance(resumeData);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
        <div className="text-xl text-gray-600 dark:text-gray-200">Loading...</div>
      </div>
    );
  }

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-gray-50 transition-colors duration-300">
        {/* Header */}
        <header className="bg-blue-600 text-white shadow-lg dark:bg-gradient-to-r dark:from-slate-900 dark:to-slate-800">
          <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold">Interactive Resume Builder</h1>
              <p className="text-blue-100 mt-2 dark:text-slate-200">
                {currentResume ? `Editing: ${resumeName}` : 'Create a professional resume in minutes'}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowResumeManager(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/40 bg-white/20 text-white backdrop-blur shadow-sm hover:bg-white/30"
              >
                📁 Resumes
              </button>
              <button
                onClick={() => setShowPrintPreview(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/40 bg-white/20 text-white backdrop-blur shadow-sm hover:bg-white/30"
              >
                🖨️ Print Preview
              </button>
              <button
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/40 bg-white/20 text-white backdrop-blur shadow-sm hover:bg-white/30"
                title="Toggle theme"
              >
                {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Action Buttons */}
          <div className="mb-8 overflow-x-auto">
            <div className="flex gap-2 justify-center pb-2 min-w-max px-4">
              <button
                onClick={handleGeneratePDF}
                disabled={generating}
                className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                {generating ? 'Generating...' : '📥 PDF'}
              </button>
              <button
                onClick={handleGenerateDOCX}
                disabled={generating}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                📄 DOCX
              </button>
              <button
                onClick={() => setShowPrintPreview(true)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                🖨️ Print
              </button>
              <button
                onClick={handleExportJSON}
                className="bg-purple-500 hover:bg-purple-600 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                💾 JSON
              </button>
              <button
                onClick={handleExportPlainText}
                className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                📋 Text
              </button>
              <label className="bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm cursor-pointer whitespace-nowrap">
                📂 Import
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportJSON}
                  className="hidden"
                />
              </label>
              <button
                onClick={() => setShowStatistics(true)}
                className="bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                📊 Stats
              </button>
              <button
                onClick={() => setShowCustomization(true)}
                className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                🎨 Customize
              </button>
              <button
                onClick={() => setShowJobAnalyzer(true)}
                className="bg-teal-500 hover:bg-teal-600 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                🎯 Job Match
              </button>
              <button
                onClick={() => setShowAISuggestions(true)}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                🤖 AI
              </button>
              <button
                onClick={() => setShowCoverLetter(true)}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                ✉️ Cover
              </button>
              <button
                onClick={() => setShowJobTracker(true)}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                💼 Jobs
              </button>
              <button
                onClick={() => setShowComparison(true)}
                className="bg-violet-500 hover:bg-violet-600 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                ⚖️ Compare
              </button>
              <button
                onClick={() => setShowATSImprovement(true)}
                className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                🎯 ATS+
              </button>
              <button
                onClick={() => setShowAnalytics(true)}
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                📊 Analytics
              </button>
              <button
                onClick={handleUndo}
                disabled={!undoRedoManager?.canUndo()}
                className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                ↶ Undo
              </button>
              <button
                onClick={handleRedo}
                disabled={!undoRedoManager?.canRedo()}
                className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                ↷ Redo
              </button>
              <button
                onClick={handleClearAll}
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-1.5 rounded-lg font-semibold transition text-sm whitespace-nowrap"
              >
                🗑️ Clear
              </button>
            </div>
          </div>

          {/* Statistics Panel */}
          {showStatistics && (
            <div className="mb-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-lg shadow-md">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">Resume Statistics</h3>
                <button
                  onClick={() => setShowStatistics(false)}
                  className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  ✕
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{stats.wordCount}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Words</div>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{stats.characterCount}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Characters</div>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{stats.sectionCount}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Sections</div>
                </div>
                <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">{stats.readingTimeMinutes} min</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Reading Time</div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <h4 className="font-semibold mb-2">ATS Compliance</h4>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        atsCheck.score >= 80
                          ? 'bg-green-500'
                          : atsCheck.score >= 60
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${atsCheck.score}%` }}
                    ></div>
                  </div>
                  <span className="font-bold">{atsCheck.score}%</span>
                </div>
                {atsCheck.issues.length > 0 && (
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded text-sm">
                    {atsCheck.issues.map((issue, idx) => (
                      <div key={idx} className="text-yellow-800 dark:text-yellow-200">
                        • {issue}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Customization Panel */}
          {showCustomization && (
            <div className="mb-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-lg shadow-md">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">Customize Resume</h3>
                <button
                  onClick={() => setShowCustomization(false)}
                  className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  ✕
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Accent Color
                  </label>
                  <input
                    type="color"
                    value={resumeData.customization.accentColor}
                    onChange={(e) => handleCustomizationChange('accentColor', e.target.value)}
                    className="w-16 h-10 rounded cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Font Family
                  </label>
                  <select
                    value={resumeData.customization.fontFamily}
                    onChange={(e) =>
                      handleCustomizationChange('fontFamily', e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                  >
                    <option value="default">Default (Tailwind)</option>
                    <option value="sans">Sans Serif</option>
                    <option value="serif">Serif</option>
                    <option value="mono">Monospace</option>
                  </select>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h4 className="font-semibold mb-3">Section Visibility</h4>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(resumeData.customization.visibleSections).map(([section, visible]) => (
                    <label key={section} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={visible}
                        onChange={(e) =>
                          handleCustomizationChange('visibleSections', {
                            ...resumeData.customization.visibleSections,
                            [section]: e.target.checked,
                          })
                        }
                        className="w-4 h-4 cursor-pointer"
                      />
                      <span className="text-sm capitalize">{section.replace(/([A-Z])/g, ' $1')}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form Section */}
            <div className="space-y-6 h-fit sticky top-8 lg:top-0 lg:overflow-y-auto lg:max-h-screen">
              <TemplateSelector
                selectedTemplate={resumeData.selectedTemplate}
                onSelectTemplate={handleTemplateChange}
              />
              <PersonalInfoForm
                data={resumeData.personalInfo}
                onChange={handlePersonalInfoChange}
              />
              <ExperienceForm
                experiences={resumeData.experience}
                onAdd={handleAddExperience}
                onUpdate={handleUpdateExperience}
                onDelete={handleDeleteExperience}
              />
              <EducationForm
                education={resumeData.education}
                onAdd={handleAddEducation}
                onUpdate={handleUpdateEducation}
                onDelete={handleDeleteEducation}
              />
              <SkillsForm
                skills={resumeData.skills}
                onSkillsChange={handleSkillsChange}
              />
              <CertificationForm
                certifications={resumeData.certifications}
                onAdd={handleAddCertification}
                onUpdate={handleUpdateCertification}
                onDelete={handleDeleteCertification}
              />
              <LanguagesForm
                languages={resumeData.languages}
                onLanguagesChange={handleLanguagesChange}
              />
              <ProjectsForm
                projects={resumeData.projects}
                onProjectsChange={handleProjectsChange}
              />
              <SocialLinksForm
                socialLinks={resumeData.socialLinks}
                onSocialLinksChange={handleSocialLinksChange}
              />
              <VolunteerForm
                volunteer={resumeData.volunteer}
                onVolunteerChange={handleVolunteerChange}
              />
              <AwardsForm
                awards={resumeData.awards}
                onAwardsChange={handleAwardsChange}
              />
            </div>

            {/* Preview Section */}
            <div className="sticky top-8">
              <ResumePreview data={resumeData} />
            </div>
          </div>
        </div>
      </div>

      {/* Job Analyzer Modal */}
      {showJobAnalyzer && (
        <JobAnalyzer
          resumeData={resumeData}
          onClose={() => setShowJobAnalyzer(false)}
        />
      )}

      {/* Resume Manager Modal */}
      {showResumeManager && (
        <ResumeManager
          currentResume={currentResume}
          onSelectResume={handleSelectResume}
          onCreateNew={handleCreateNewResume}
          onClose={() => setShowResumeManager(false)}
        />
      )}

      {/* AI Suggestions Modal */}
      {showAISuggestions && (
        <AISuggestions
          resumeData={resumeData}
          onApplySuggestion={handleApplyAISuggestion}
          onClose={() => setShowAISuggestions(false)}
        />
      )}

      {/* Cover Letter Generator Modal */}
      {showCoverLetter && (
        <CoverLetterGenerator
          resumeData={resumeData}
          onClose={() => setShowCoverLetter(false)}
        />
      )}

      {/* Job Tracker Modal */}
      {showJobTracker && (
        <JobTracker
          onClose={() => setShowJobTracker(false)}
        />
      )}

      {/* Resume Comparison Modal */}
      {showComparison && (
        <ResumeComparison
          onClose={() => setShowComparison(false)}
        />
      )}

      {/* ATS Improvement Modal */}
      {showATSImprovement && (
        <ATSImprovement
          resumeData={resumeData}
          onApplyImprovements={handleApplyATSImprovements}
          onClose={() => setShowATSImprovement(false)}
        />
      )}

      {/* Analytics Dashboard Modal */}
      {showAnalytics && (
        <AnalyticsDashboard
          onClose={() => setShowAnalytics(false)}
        />
      )}

      {/* Print Preview Modal */}
      {showPrintPreview && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700 sticky top-0 bg-white dark:bg-gray-800">
              <h3 className="text-lg font-bold">Print Preview</h3>
              <button
                onClick={() => setShowPrintPreview(false)}
                className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-2xl"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-lg border-4 border-gray-300 dark:border-gray-700 print:shadow-none print:border-0 print:p-0 print:bg-white">
                <ResumePreview data={resumeData} />
              </div>
              <div className="mt-6 flex justify-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"
                >
                  🖨️ Print
                </button>
                <button
                  onClick={() => setShowPrintPreview(false)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;