import type { Award } from '../types';
import { useState } from 'react';

interface AwardsFormProps {
  awards?: Award[];
  onAwardsChange: (awards: Award[]) => void;
}

export const AwardsForm = ({ awards = [], onAwardsChange }: AwardsFormProps) => {
  const [newAward, setNewAward] = useState({
    title: '',
    issuer: '',
    date: '',
    description: '',
  });

  const addAward = () => {
    if (newAward.title.trim()) {
      onAwardsChange([
        ...awards,
        {
          id: Date.now().toString(),
          ...newAward,
        },
      ]);
      setNewAward({
        title: '',
        issuer: '',
        date: '',
        description: '',
      });
    }
  };

  const removeAward = (id: string) => {
    onAwardsChange((awards || []).filter((award) => award.id !== id));
  };

  const updateAward = (id: string, field: string, value: string) => {
    onAwardsChange(
      (awards || []).map((award) =>
        award.id === id ? { ...award, [field]: value } : award
      )
    );
  };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-lg shadow-md dark:shadow-lg/20 transition-colors">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-6">Awards & Honors</h2>

      {(awards && awards.length > 0) && (
        <div className="space-y-4 mb-6">
          {(awards || []).map((award) => (
            <div
              key={award.id}
              className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600"
            >
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Award Title
                  </label>
                  <input
                    type="text"
                    value={award.title}
                    onChange={(e) => updateAward(award.id, 'title', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Issuer
                  </label>
                  <input
                    type="text"
                    value={award.issuer}
                    onChange={(e) => updateAward(award.id, 'issuer', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                  />
                </div>
              </div>
              <div className="mb-3">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Date
                </label>
                <input
                  type="month"
                  value={award.date}
                  onChange={(e) => updateAward(award.id, 'date', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                />
              </div>
              <div className="mb-3">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Description
                </label>
                <textarea
                  value={award.description}
                  onChange={(e) => updateAward(award.id, 'description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50 resize-none"
                  rows={2}
                />
              </div>
              <button
                onClick={() => removeAward(award.id)}
                className="text-red-600 dark:text-red-400 hover:text-red-700 text-sm font-semibold"
              >
                Remove Award
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg">
        <div className="space-y-3 mb-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                Award Title
              </label>
              <input
                type="text"
                value={newAward.title}
                onChange={(e) => setNewAward({ ...newAward, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                placeholder="Award name"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                Issuer
              </label>
              <input
                type="text"
                value={newAward.issuer}
                onChange={(e) => setNewAward({ ...newAward, issuer: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                placeholder="Organization"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Date
            </label>
            <input
              type="month"
              value={newAward.date}
              onChange={(e) => setNewAward({ ...newAward, date: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Description
            </label>
            <textarea
              value={newAward.description}
              onChange={(e) => setNewAward({ ...newAward, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50 resize-none"
              rows={2}
              placeholder="Award description"
            />
          </div>
        </div>
        <button
          onClick={addAward}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors dark:bg-blue-700 dark:hover:bg-blue-600"
        >
          + Add Award
        </button>
      </div>
    </div>
  );
};
