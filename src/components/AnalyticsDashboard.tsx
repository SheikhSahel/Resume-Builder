import { useState, useEffect } from 'react';
import { getAllResumes } from '../multiResumeStorage';
import { getAllJobApplications } from '../jobApplicationStorage';
import { getResumeStatistics, checkAtsCompliance } from '../validationUtils';

interface AnalyticsDashboardProps {
  onClose: () => void;
}

export const AnalyticsDashboard = ({ onClose }: AnalyticsDashboardProps) => {
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    calculateAnalytics();
  }, []);

  const calculateAnalytics = () => {
    const resumes = getAllResumes();
    const applications = getAllJobApplications();

    // Resume analytics
    const resumeStats = resumes.map((resume) => ({
      name: resume.name,
      stats: getResumeStatistics(resume.data),
      ats: checkAtsCompliance(resume.data),
      template: resume.data.selectedTemplate,
      lastModified: resume.lastModified,
    }));

    // Application analytics
    const applicationsByResume = resumes.map((resume) => ({
      resumeName: resume.name,
      applications: applications.filter((app) => app.resumeUsed === resume.name),
    }));

    // Most used template
    const templateCounts = resumes.reduce((acc: any, resume) => {
      acc[resume.data.selectedTemplate] = (acc[resume.data.selectedTemplate] || 0) + 1;
      return acc;
    }, {});
    const mostUsedTemplate = Object.keys(templateCounts).reduce((a, b) =>
      templateCounts[a] > templateCounts[b] ? a : b
    , Object.keys(templateCounts)[0] || 'none');

    // Application success rate
    const totalApps = applications.length;
    const successfulApps = applications.filter(
      (app) => app.status === 'offered' || app.status === 'accepted'
    ).length;
    const successRate = totalApps > 0 ? ((successfulApps / totalApps) * 100).toFixed(1) : '0';

    // Average ATS score
    const avgAts = resumeStats.length > 0
      ? (resumeStats.reduce((sum, r) => sum + r.ats.score, 0) / resumeStats.length).toFixed(1)
      : '0';

    // Timeline data (last 30 days)
    const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
    const recentApplications = applications.filter(
      (app) => new Date(app.appliedDate).getTime() > thirtyDaysAgo
    );

    setAnalytics({
      totalResumes: resumes.length,
      totalApplications: totalApps,
      successRate,
      avgAts,
      mostUsedTemplate,
      resumeStats,
      applicationsByResume,
      recentApplications: recentApplications.length,
      templateCounts,
    });
  };

  if (!analytics) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="text-white text-xl">Loading analytics...</div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">📊 Resume Analytics Dashboard</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-2xl"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Overview Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg shadow-lg">
              <div className="text-3xl font-bold">{analytics.totalResumes}</div>
              <div className="text-sm opacity-90">Total Resumes</div>
            </div>
            <div className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg shadow-lg">
              <div className="text-3xl font-bold">{analytics.totalApplications}</div>
              <div className="text-sm opacity-90">Applications</div>
            </div>
            <div className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg shadow-lg">
              <div className="text-3xl font-bold">{analytics.successRate}%</div>
              <div className="text-sm opacity-90">Success Rate</div>
            </div>
            <div className="p-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg shadow-lg">
              <div className="text-3xl font-bold">{analytics.avgAts}%</div>
              <div className="text-sm opacity-90">Avg ATS Score</div>
            </div>
          </div>

          {/* Resume Performance */}
          <div className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">📝 Resume Performance</h3>
            <div className="space-y-4">
              {analytics.resumeStats.map((resume: any, idx: number) => (
                <div key={idx} className="p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-bold text-lg text-gray-800 dark:text-white">{resume.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Template: {resume.template} • Modified: {new Date(resume.lastModified).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className={`text-2xl font-bold ${
                        resume.ats.score >= 80 ? 'text-green-600' :
                        resume.ats.score >= 60 ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {resume.ats.score}%
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">ATS Score</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-2 text-center text-sm">
                    <div className="bg-white dark:bg-gray-900 p-2 rounded">
                      <div className="font-bold text-blue-600 dark:text-blue-400">{resume.stats.experienceCount}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Experience</div>
                    </div>
                    <div className="bg-white dark:bg-gray-900 p-2 rounded">
                      <div className="font-bold text-green-600 dark:text-green-400">{resume.stats.educationCount}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Education</div>
                    </div>
                    <div className="bg-white dark:bg-gray-900 p-2 rounded">
                      <div className="font-bold text-purple-600 dark:text-purple-400">{resume.stats.skillsCount}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Skills</div>
                    </div>
                    <div className="bg-white dark:bg-gray-900 p-2 rounded">
                      <div className="font-bold text-orange-600 dark:text-orange-400">{resume.stats.certificationCount}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Certs</div>
                    </div>
                    <div className="bg-white dark:bg-gray-900 p-2 rounded">
                      <div className="font-bold text-pink-600 dark:text-pink-400">{resume.stats.projectCount}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Projects</div>
                    </div>
                    <div className="bg-white dark:bg-gray-900 p-2 rounded">
                      <div className="font-bold text-gray-600 dark:text-gray-400">{resume.stats.wordCount}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Words</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Application Performance by Resume */}
          <div className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">🎯 Applications by Resume</h3>
            {analytics.applicationsByResume.length > 0 ? (
              <div className="space-y-3">
                {analytics.applicationsByResume.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <span className="font-semibold text-gray-800 dark:text-white">{item.resumeName}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {item.applications.length} applications
                      </span>
                      <div className="flex gap-1">
                        {item.applications.filter((app: any) => app.status === 'offered' || app.status === 'accepted').length > 0 && (
                          <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded text-xs">
                            {item.applications.filter((app: any) => app.status === 'offered' || app.status === 'accepted').length} offers
                          </span>
                        )}
                        {item.applications.filter((app: any) => app.status === 'interviewing').length > 0 && (
                          <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded text-xs">
                            {item.applications.filter((app: any) => app.status === 'interviewing').length} interviews
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                No applications tracked yet. Start tracking in Job Tracker!
              </div>
            )}
          </div>

          {/* Template Usage */}
          <div className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">🎨 Template Usage</h3>
            <div className="space-y-2">
              {Object.entries(analytics.templateCounts).map(([template, count]: [string, any]) => (
                <div key={template} className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-semibold capitalize text-gray-800 dark:text-white">{template}</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{count} resume{count > 1 ? 's' : ''}</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${(count / analytics.totalResumes) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded">
              <span className="text-sm text-blue-700 dark:text-blue-400">
                Most used template: <strong>{analytics.mostUsedTemplate}</strong>
              </span>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">📅 Recent Activity (Last 30 Days)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">{analytics.recentApplications}</div>
                <div className="text-sm text-green-700 dark:text-green-400">Applications Submitted</div>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                  {analytics.resumeStats.filter((r: any) => r.lastModified > Date.now() - 30 * 24 * 60 * 60 * 1000).length}
                </div>
                <div className="text-sm text-purple-700 dark:text-purple-400">Resumes Updated</div>
              </div>
            </div>
          </div>

          {/* Insights */}
          <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <h3 className="text-lg font-bold mb-3 text-gray-800 dark:text-white">💡 Insights & Recommendations</h3>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
              {analytics.avgAts < 70 && (
                <li>• ⚠️ Your average ATS score is low. Use Auto-Improve ATS feature to boost scores.</li>
              )}
              {analytics.totalApplications === 0 && (
                <li>• 💼 Start tracking applications in Job Tracker to see performance metrics.</li>
              )}
              {analytics.totalResumes === 1 && (
                <li>• 📝 Create multiple resume versions for different job types to increase success rate.</li>
              )}
              {analytics.successRate !== '0' && parseFloat(analytics.successRate) < 10 && (
                <li>• 🎯 Low success rate. Try improving resume content with AI Assist and Job Match Analyzer.</li>
              )}
              {analytics.resumeStats.some((r: any) => r.stats.wordCount < 200) && (
                <li>• ✍️ Some resumes have low word count. Add more detailed descriptions.</li>
              )}
              {analytics.resumeStats.some((r: any) => r.stats.skillsCount < 5) && (
                <li>• ⚡ Add more skills to resumes with fewer than 5 skills listed.</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
