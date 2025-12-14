import type { VolunteerWork } from '../types';
import { useState } from 'react';

interface VolunteerFormProps {
  volunteer?: VolunteerWork[];
  onVolunteerChange: (volunteer: VolunteerWork[]) => void;
}

export const VolunteerForm = ({ volunteer = [], onVolunteerChange }: VolunteerFormProps) => {
  const [newVolunteer, setNewVolunteer] = useState({
    organization: '',
    position: '',
    startDate: '',
    endDate: '',
    currentlyVolunteering: false,
    description: '',
  });

  const addVolunteer = () => {
    if (newVolunteer.organization.trim() && newVolunteer.position.trim()) {
      onVolunteerChange([
        ...volunteer,
        {
          id: Date.now().toString(),
          ...newVolunteer,
        },
      ]);
      setNewVolunteer({
        organization: '',
        position: '',
        startDate: '',
        endDate: '',
        currentlyVolunteering: false,
        description: '',
      });
    }
  };

  const removeVolunteer = (id: string) => {
    onVolunteerChange((volunteer || []).filter((v) => v.id !== id));
  };

  const updateVolunteer = (id: string, field: string, value: string | boolean) => {
    onVolunteerChange(
      (volunteer || []).map((v) =>
        v.id === id ? { ...v, [field]: value } : v
      )
    );
  };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-lg shadow-md dark:shadow-lg/20 transition-colors">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-6">Volunteer Work</h2>

      {(volunteer && volunteer.length > 0) && (
        <div className="space-y-4 mb-6">
          {(volunteer || []).map((vol) => (
            <div
              key={vol.id}
              className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600"
            >
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Organization
                  </label>
                  <input
                    type="text"
                    value={vol.organization}
                    onChange={(e) => updateVolunteer(vol.id, 'organization', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Position
                  </label>
                  <input
                    type="text"
                    value={vol.position}
                    onChange={(e) => updateVolunteer(vol.id, 'position', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Start Date
                  </label>
                  <input
                    type="month"
                    value={vol.startDate}
                    onChange={(e) => updateVolunteer(vol.id, 'startDate', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    End Date
                  </label>
                  <input
                    type="month"
                    disabled={vol.currentlyVolunteering}
                    value={vol.endDate}
                    onChange={(e) => updateVolunteer(vol.id, 'endDate', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50 disabled:opacity-50"
                  />
                </div>
              </div>
              <div className="mb-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={vol.currentlyVolunteering}
                    onChange={(e) => updateVolunteer(vol.id, 'currentlyVolunteering', e.target.checked)}
                    className="w-4 h-4 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Currently volunteering here</span>
                </label>
              </div>
              <div className="mb-3">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Description
                </label>
                <textarea
                  value={vol.description}
                  onChange={(e) => updateVolunteer(vol.id, 'description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50 resize-none"
                  rows={2}
                />
              </div>
              <button
                onClick={() => removeVolunteer(vol.id)}
                className="text-red-600 dark:text-red-400 hover:text-red-700 text-sm font-semibold"
              >
                Remove Volunteer Work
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
                Organization
              </label>
              <input
                type="text"
                value={newVolunteer.organization}
                onChange={(e) => setNewVolunteer({ ...newVolunteer, organization: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                placeholder="Organization name"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                Position
              </label>
              <input
                type="text"
                value={newVolunteer.position}
                onChange={(e) => setNewVolunteer({ ...newVolunteer, position: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                placeholder="Your position"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                Start Date
              </label>
              <input
                type="month"
                value={newVolunteer.startDate}
                onChange={(e) => setNewVolunteer({ ...newVolunteer, startDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                End Date
              </label>
              <input
                type="month"
                disabled={newVolunteer.currentlyVolunteering}
                value={newVolunteer.endDate}
                onChange={(e) => setNewVolunteer({ ...newVolunteer, endDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50 disabled:opacity-50"
              />
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={newVolunteer.currentlyVolunteering}
              onChange={(e) => setNewVolunteer({ ...newVolunteer, currentlyVolunteering: e.target.checked })}
              className="w-4 h-4 cursor-pointer"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">Currently volunteering here</span>
          </label>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Description
            </label>
            <textarea
              value={newVolunteer.description}
              onChange={(e) => setNewVolunteer({ ...newVolunteer, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50 resize-none"
              rows={2}
              placeholder="What did you do?"
            />
          </div>
        </div>
        <button
          onClick={addVolunteer}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors dark:bg-blue-700 dark:hover:bg-blue-600"
        >
          + Add Volunteer Work
        </button>
      </div>
    </div>
  );
};
