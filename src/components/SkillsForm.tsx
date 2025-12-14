import type { Skill } from '../types';
import { useState } from 'react';

interface SkillsFormProps {
  skills?: Skill[];
  onSkillsChange: (skills: Skill[]) => void;
}

export const SkillsForm = ({ skills = [], onSkillsChange }: SkillsFormProps) => {
  const [newSkill, setNewSkill] = useState<{ name: string; level: 'beginner' | 'intermediate' | 'advanced' | 'expert' }>({ name: '', level: 'intermediate' });

  const addSkill = () => {
    if (newSkill.name.trim()) {
      onSkillsChange([
        ...skills,
        {
          id: Date.now().toString(),
          name: newSkill.name,
          level: newSkill.level as 'beginner' | 'intermediate' | 'advanced' | 'expert',
        },
      ]);
      setNewSkill({ name: '', level: 'intermediate' });
    }
  };

  const removeSkill = (id: string) => {
    onSkillsChange((skills || []).filter((skill) => skill.id !== id));
  };



  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-100';
      case 'intermediate':
        return 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-100';
      case 'advanced':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-100';
      case 'expert':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-100';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/40 dark:text-gray-100';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-lg shadow-md dark:shadow-lg/20 transition-colors">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6">Skills</h2>

      {(skills && skills.length > 0) && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">Your Skills</h3>
          <div className="flex flex-wrap gap-3">
            {(skills || []).map((skill) => (
              <div
                key={skill.id}
                className={`${getLevelColor(
                  skill.level
                )} px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium`}
              >
                {skill.name}
                <span className="text-xs opacity-75">({skill.level})</span>
                <button
                  onClick={() => removeSkill(skill.id)}
                  className="hover:opacity-70 font-bold cursor-pointer"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Skill
            </label>
            <input
              type="text"
              value={newSkill.name}
              onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Enter') addSkill();
              }}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
              placeholder="e.g., JavaScript, React"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Proficiency Level
            </label>
            <select
              value={newSkill.level}
              onChange={(e) =>
                setNewSkill({
                  ...newSkill,
                  level: e.target.value as 'beginner' | 'intermediate' | 'advanced' | 'expert',
                })
              }
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="expert">Expert</option>
            </select>
          </div>
        </div>
        <button
          onClick={addSkill}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors dark:bg-blue-700 dark:hover:bg-blue-600"
        >
          + Add Skill
        </button>
      </div>
    </div>
  );
};
