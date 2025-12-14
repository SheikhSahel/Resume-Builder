import type { Language } from '../types';
import { useState } from 'react';

interface LanguagesFormProps {
  languages?: Language[];
  onLanguagesChange: (languages: Language[]) => void;
}

export const LanguagesForm = ({ languages = [], onLanguagesChange }: LanguagesFormProps) => {
  const [newLanguage, setNewLanguage] = useState<{ name: string; proficiency: 'basic' | 'intermediate' | 'fluent' | 'native' }>({ name: '', proficiency: 'intermediate' });

  const addLanguage = () => {
    if (newLanguage.name.trim()) {
      onLanguagesChange([
        ...languages,
        {
          id: Date.now().toString(),
          name: newLanguage.name,
          proficiency: newLanguage.proficiency as 'basic' | 'intermediate' | 'fluent' | 'native',
        },
      ]);
      setNewLanguage({ name: '', proficiency: 'intermediate' });
    }
  };

  const removeLanguage = (id: string) => {
    onLanguagesChange((languages || []).filter((lang) => lang.id !== id));
  };

  const updateLanguage = (id: string, field: string, value: string) => {
    onLanguagesChange(
      (languages || []).map((lang) =>
        lang.id === id ? { ...lang, [field]: value } : lang
      )
    );
  };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-lg shadow-md dark:shadow-lg/20 transition-colors">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-6">Languages</h2>

      {(languages && languages.length > 0) && (
        <div className="space-y-4 mb-6">
          {(languages || []).map((language) => (
            <div
              key={language.id}
              className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600"
            >
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Language
                  </label>
                  <input
                    type="text"
                    value={language.name}
                    onChange={(e) => updateLanguage(language.id, 'name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                    placeholder="e.g., Spanish"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Proficiency
                  </label>
                  <select
                    value={language.proficiency}
                    onChange={(e) =>
                      updateLanguage(language.id, 'proficiency', e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                  >
                    <option value="basic">Basic</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="fluent">Fluent</option>
                    <option value="native">Native</option>
                  </select>
                </div>
              </div>
              <button
                onClick={() => removeLanguage(language.id)}
                className="text-red-600 dark:text-red-400 hover:text-red-700 text-sm font-semibold"
              >
                Remove Language
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Language
            </label>
            <input
              type="text"
              value={newLanguage.name}
              onChange={(e) => setNewLanguage({ ...newLanguage, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
              placeholder="e.g., French"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Proficiency
            </label>
            <select
              value={newLanguage.proficiency}
              onChange={(e) =>
                setNewLanguage({
                  ...newLanguage,
                  proficiency: e.target.value as 'basic' | 'intermediate' | 'fluent' | 'native',
                })
              }
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
            >
              <option value="basic">Basic</option>
              <option value="intermediate">Intermediate</option>
              <option value="fluent">Fluent</option>
              <option value="native">Native</option>
            </select>
          </div>
        </div>
        <button
          onClick={addLanguage}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors dark:bg-blue-700 dark:hover:bg-blue-600"
        >
          + Add Language
        </button>
      </div>
    </div>
  );
};
