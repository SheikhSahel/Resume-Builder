import { useState } from 'react';
import type { SavedResume } from '../multiResumeStorage';
import { getAllResumes, deleteResume, duplicateResume, setActiveResumeId } from '../multiResumeStorage';

interface ResumeManagerProps {
  currentResume: SavedResume | null;
  onSelectResume: (resume: SavedResume) => void;
  onCreateNew: () => void;
  onClose: () => void;
}

export const ResumeManager = ({ currentResume, onSelectResume, onCreateNew, onClose }: ResumeManagerProps) => {
  const [resumes, setResumes] = useState<SavedResume[]>(getAllResumes());
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [showDuplicateInput, setShowDuplicateInput] = useState<string | null>(null);
  const [duplicateName, setDuplicateName] = useState('');

  const refreshResumes = () => {
    setResumes(getAllResumes());
  };

  const handleDelete = (id: string) => {
    deleteResume(id);
    refreshResumes();
    setShowDeleteConfirm(null);
    
    // If deleting current resume, don't auto-select
    if (currentResume?.id === id) {
      // User will need to select another or create new
    }
  };

  const handleDuplicate = (id: string) => {
    if (!duplicateName.trim()) return;

    const newResume = duplicateResume(id, duplicateName.trim());
    if (newResume) {
      refreshResumes();
      setActiveResumeId(newResume.id);
      onSelectResume(newResume);
      setShowDuplicateInput(null);
      setDuplicateName('');
    }
  };

  const handleSelect = (resume: SavedResume) => {
    setActiveResumeId(resume.id);
    onSelectResume(resume);
    onClose();
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[85vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">📁 Resume Manager</h2>
            <p className="text-blue-100 text-sm mt-1">Manage multiple resume versions</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 text-2xl"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Create New Button */}
          <button
            onClick={() => {
              onCreateNew();
              onClose();
            }}
            className="w-full bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-lg font-semibold transition mb-6 flex items-center justify-center gap-2"
          >
            <span className="text-2xl">+</span>
            <span>Create New Resume</span>
          </button>

          {/* Resume List */}
          {resumes.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              <p className="text-lg mb-2">No saved resumes yet</p>
              <p className="text-sm">Create your first resume to get started!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {resumes.map((resume) => (
                <div
                  key={resume.id}
                  className={`border rounded-lg p-5 transition-all ${
                    currentResume?.id === resume.id
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-md'
                      : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-50">
                          {resume.name}
                        </h3>
                        {currentResume?.id === resume.id && (
                          <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                            Active
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <p>
                          <strong>Template:</strong> {resume.data.selectedTemplate}
                        </p>
                        <p>
                          <strong>Created:</strong> {formatDate(resume.createdAt)}
                        </p>
                        <p>
                          <strong>Last Modified:</strong> {formatDate(resume.lastModified)}
                        </p>
                        <p>
                          <strong>Sections:</strong> Experience ({resume.data.experience.length}), 
                          Education ({resume.data.education.length}), 
                          Skills ({resume.data.skills.length})
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 ml-4">
                      {currentResume?.id !== resume.id && (
                        <button
                          onClick={() => handleSelect(resume)}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm font-semibold whitespace-nowrap"
                        >
                          Switch To
                        </button>
                      )}
                      
                      <button
                        onClick={() => {
                          setShowDuplicateInput(resume.id);
                          setDuplicateName(`${resume.name} (Copy)`);
                        }}
                        className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded text-sm font-semibold whitespace-nowrap"
                      >
                        Duplicate
                      </button>

                      <button
                        onClick={() => setShowDeleteConfirm(resume.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm font-semibold whitespace-nowrap"
                        disabled={resumes.length === 1}
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  {/* Duplicate Input */}
                  {showDuplicateInput === resume.id && (
                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        New Resume Name
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={duplicateName}
                          onChange={(e) => setDuplicateName(e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-700 dark:text-gray-50"
                          placeholder="Enter name..."
                          autoFocus
                        />
                        <button
                          onClick={() => handleDuplicate(resume.id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold"
                        >
                          Create
                        </button>
                        <button
                          onClick={() => {
                            setShowDuplicateInput(null);
                            setDuplicateName('');
                          }}
                          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Delete Confirmation */}
                  {showDeleteConfirm === resume.id && (
                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 bg-red-50 dark:bg-red-900/20 p-4 rounded">
                      <p className="text-sm text-red-800 dark:text-red-200 mb-3">
                        Are you sure you want to delete "{resume.name}"? This action cannot be undone.
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleDelete(resume.id)}
                          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold text-sm"
                        >
                          Yes, Delete
                        </button>
                        <button
                          onClick={() => setShowDeleteConfirm(null)}
                          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-900">
          <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
            💾 All resumes are saved locally in your browser. Export to JSON for backup.
          </p>
        </div>
      </div>
    </div>
  );
};
