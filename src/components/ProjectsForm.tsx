import type { Project } from '../types';
import { useState } from 'react';

interface ProjectsFormProps {
  projects?: Project[];
  onProjectsChange: (projects: Project[]) => void;
}

export const ProjectsForm = ({ projects = [], onProjectsChange }: ProjectsFormProps) => {
  const [newProject, setNewProject] = useState({ title: '', description: '', link: '', technologies: '' });

  const addProject = () => {
    if (newProject.title.trim()) {
      onProjectsChange([
        ...projects,
        {
          id: Date.now().toString(),
          title: newProject.title,
          description: newProject.description,
          link: newProject.link,
          technologies: newProject.technologies,
        },
      ]);
      setNewProject({ title: '', description: '', link: '', technologies: '' });
    }
  };

  const removeProject = (id: string) => {
    onProjectsChange((projects || []).filter((proj) => proj.id !== id));
  };

  const updateProject = (id: string, field: string, value: string) => {
    onProjectsChange(
      (projects || []).map((proj) =>
        proj.id === id ? { ...proj, [field]: value } : proj
      )
    );
  };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-lg shadow-md dark:shadow-lg/20 transition-colors">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-6">Projects</h2>

      {(projects && projects.length > 0) && (
        <div className="space-y-4 mb-6">
          {(projects || []).map((project) => (
            <div
              key={project.id}
              className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600"
            >
              <div className="grid grid-cols-1 gap-3 mb-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Project Title
                  </label>
                  <input
                    type="text"
                    value={project.title}
                    onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                    placeholder="Project name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Description
                  </label>
                  <textarea
                    value={project.description}
                    onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50 resize-none"
                    rows={2}
                    placeholder="Project description"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Project Link
                  </label>
                  <input
                    type="url"
                    value={project.link}
                    onChange={(e) => updateProject(project.id, 'link', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Technologies Used
                  </label>
                  <input
                    type="text"
                    value={project.technologies}
                    onChange={(e) => updateProject(project.id, 'technologies', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
                    placeholder="React, Node.js, etc."
                  />
                </div>
              </div>
              <button
                onClick={() => removeProject(project.id)}
                className="text-red-600 dark:text-red-400 hover:text-red-700 text-sm font-semibold"
              >
                Remove Project
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg">
        <div className="space-y-3 mb-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Project Title
            </label>
            <input
              type="text"
              value={newProject.title}
              onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
              placeholder="Project name"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Description
            </label>
            <textarea
              value={newProject.description}
              onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50 resize-none"
              rows={2}
              placeholder="Project description"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Project Link
            </label>
            <input
              type="url"
              value={newProject.link}
              onChange={(e) => setNewProject({ ...newProject, link: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Technologies Used
            </label>
            <input
              type="text"
              value={newProject.technologies}
              onChange={(e) => setNewProject({ ...newProject, technologies: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
              placeholder="React, Node.js, etc."
            />
          </div>
        </div>
        <button
          onClick={addProject}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors dark:bg-blue-700 dark:hover:bg-blue-600"
        >
          + Add Project
        </button>
      </div>
    </div>
  );
};
