import { useState, useEffect } from 'react';
import type { JobApplication } from '../jobApplicationStorage';
import { getAllJobApplications, saveJobApplication, deleteJobApplication, getApplicationStats } from '../jobApplicationStorage';
import { getAllResumes } from '../multiResumeStorage';

interface JobTrackerProps {
  onClose: () => void;
}

export const JobTracker = ({ onClose }: JobTrackerProps) => {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingApp, setEditingApp] = useState<JobApplication | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  
  const [formData, setFormData] = useState<Partial<JobApplication>>({
    jobTitle: '',
    company: '',
    location: '',
    jobUrl: '',
    status: 'applied',
    appliedDate: new Date().toISOString().split('T')[0],
    resumeUsed: '',
    coverLetter: false,
    salary: '',
    notes: '',
    followUpDate: '',
    contacts: [],
    interviews: [],
  });

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = () => {
    setApplications(getAllJobApplications());
  };

  const stats = getApplicationStats();

  const handleSave = () => {
    if (!formData.jobTitle || !formData.company) {
      alert('Please fill in job title and company');
      return;
    }

    const application: JobApplication = {
      id: editingApp?.id || Date.now().toString(),
      jobTitle: formData.jobTitle || '',
      company: formData.company || '',
      location: formData.location || '',
      jobUrl: formData.jobUrl || '',
      status: formData.status as any || 'applied',
      appliedDate: formData.appliedDate || new Date().toISOString().split('T')[0],
      resumeUsed: formData.resumeUsed || '',
      coverLetter: formData.coverLetter || false,
      salary: formData.salary || '',
      notes: formData.notes || '',
      followUpDate: formData.followUpDate || '',
      contacts: formData.contacts || [],
      interviews: formData.interviews || [],
    };

    saveJobApplication(application);
    loadApplications();
    resetForm();
  };

  const handleEdit = (app: JobApplication) => {
    setEditingApp(app);
    setFormData(app);
    setShowAddForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this application?')) {
      deleteJobApplication(id);
      loadApplications();
    }
  };

  const resetForm = () => {
    setFormData({
      jobTitle: '',
      company: '',
      location: '',
      jobUrl: '',
      status: 'applied',
      appliedDate: new Date().toISOString().split('T')[0],
      resumeUsed: '',
      coverLetter: false,
      salary: '',
      notes: '',
      followUpDate: '',
      contacts: [],
      interviews: [],
    });
    setEditingApp(null);
    setShowAddForm(false);
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      applied: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
      interviewing: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
      offered: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
      rejected: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
      accepted: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
      withdrawn: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    };
    return colors[status] || colors.applied;
  };

  const filteredApps = filterStatus === 'all' 
    ? applications 
    : applications.filter(app => app.status === filterStatus);

  const savedResumes = getAllResumes();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">📊 Job Application Tracker</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-2xl"
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          {/* Stats Dashboard */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-800 dark:text-white">{stats.total}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Total</div>
            </div>
            <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-blue-800 dark:text-blue-300">{stats.applied}</div>
              <div className="text-xs text-blue-600 dark:text-blue-400">Applied</div>
            </div>
            <div className="bg-yellow-100 dark:bg-yellow-900/30 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-yellow-800 dark:text-yellow-300">{stats.interviewing}</div>
              <div className="text-xs text-yellow-600 dark:text-yellow-400">Interviewing</div>
            </div>
            <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-green-800 dark:text-green-300">{stats.offered}</div>
              <div className="text-xs text-green-600 dark:text-green-400">Offered</div>
            </div>
            <div className="bg-purple-100 dark:bg-purple-900/30 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-purple-800 dark:text-purple-300">{stats.accepted}</div>
              <div className="text-xs text-purple-600 dark:text-purple-400">Accepted</div>
            </div>
            <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-red-800 dark:text-red-300">{stats.rejected}</div>
              <div className="text-xs text-red-600 dark:text-red-400">Rejected</div>
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-800 dark:text-white">{stats.withdrawn}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Withdrawn</div>
            </div>
          </div>

          {/* Filter and Add Button */}
          <div className="flex flex-wrap gap-3 mb-6">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            >
              <option value="all">All Applications</option>
              <option value="applied">Applied</option>
              <option value="interviewing">Interviewing</option>
              <option value="offered">Offered</option>
              <option value="rejected">Rejected</option>
              <option value="accepted">Accepted</option>
              <option value="withdrawn">Withdrawn</option>
            </select>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold"
            >
              ➕ Add Application
            </button>
          </div>

          {/* Add/Edit Form */}
          {showAddForm && (
            <div className="mb-6 p-6 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-lg font-bold mb-4 text-gray-800 dark:text-white">
                {editingApp ? 'Edit Application' : 'New Application'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Job Title *"
                  value={formData.jobTitle}
                  onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                  className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
                <input
                  type="text"
                  placeholder="Company *"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
                <input
                  type="text"
                  placeholder="Location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
                <input
                  type="url"
                  placeholder="Job URL"
                  value={formData.jobUrl}
                  onChange={(e) => setFormData({ ...formData, jobUrl: e.target.value })}
                  className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                >
                  <option value="applied">Applied</option>
                  <option value="interviewing">Interviewing</option>
                  <option value="offered">Offered</option>
                  <option value="rejected">Rejected</option>
                  <option value="accepted">Accepted</option>
                  <option value="withdrawn">Withdrawn</option>
                </select>
                <input
                  type="date"
                  value={formData.appliedDate}
                  onChange={(e) => setFormData({ ...formData, appliedDate: e.target.value })}
                  className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
                <select
                  value={formData.resumeUsed}
                  onChange={(e) => setFormData({ ...formData, resumeUsed: e.target.value })}
                  className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                >
                  <option value="">Select Resume Used</option>
                  {savedResumes.map((resume) => (
                    <option key={resume.id} value={resume.name}>{resume.name}</option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Salary Range"
                  value={formData.salary}
                  onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                  className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
                <label className="flex items-center gap-2 p-2 text-gray-700 dark:text-gray-300">
                  <input
                    type="checkbox"
                    checked={formData.coverLetter}
                    onChange={(e) => setFormData({ ...formData, coverLetter: e.target.checked })}
                  />
                  Cover Letter Sent
                </label>
                <input
                  type="date"
                  placeholder="Follow-up Date"
                  value={formData.followUpDate}
                  onChange={(e) => setFormData({ ...formData, followUpDate: e.target.value })}
                  className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>
              <textarea
                placeholder="Notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={3}
                className="w-full mt-4 p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
              <div className="flex gap-2 mt-4">
                <button
                  onClick={handleSave}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold"
                >
                  💾 Save
                </button>
                <button
                  onClick={resetForm}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Applications List */}
          <div className="space-y-4">
            {filteredApps.length === 0 ? (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                No applications found. Click "Add Application" to get started!
              </div>
            ) : (
              filteredApps.map((app) => (
                <div key={app.id} className="p-4 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 dark:text-white">{app.jobTitle}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{app.company} {app.location && `• ${app.location}`}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(app)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(app.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(app.status)}`}>
                      {app.status.toUpperCase()}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300">
                      📅 Applied: {app.appliedDate}
                    </span>
                    {app.resumeUsed && (
                      <span className="px-3 py-1 rounded-full text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
                        📄 {app.resumeUsed}
                      </span>
                    )}
                    {app.coverLetter && (
                      <span className="px-3 py-1 rounded-full text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                        ✉️ Cover Letter
                      </span>
                    )}
                    {app.salary && (
                      <span className="px-3 py-1 rounded-full text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
                        💰 {app.salary}
                      </span>
                    )}
                  </div>
                  {app.notes && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{app.notes}</p>
                  )}
                  {app.jobUrl && (
                    <a
                      href={app.jobUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-500 hover:text-blue-700 dark:text-blue-400 mt-2 inline-block"
                    >
                      🔗 View Job Posting
                    </a>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
