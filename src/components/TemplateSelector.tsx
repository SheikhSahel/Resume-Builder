import { useState } from 'react';
import type { TemplateType } from '../types';

interface TemplateSelectorProps {
  selectedTemplate: TemplateType;
  onSelectTemplate: (template: TemplateType) => void;
}

export const TemplateSelector = ({ selectedTemplate, onSelectTemplate }: TemplateSelectorProps) => {
  const [showAllTemplates, setShowAllTemplates] = useState(false);

  const templates: { id: TemplateType; name: string; description: string; preview: string }[] = [
    {
      id: 'modern',
      name: 'Modern',
      description: 'Clean design with blue accents',
      preview: '🎨',
    },
    {
      id: 'classic',
      name: 'Classic',
      description: 'Traditional black & white',
      preview: '📄',
    },
    {
      id: 'minimal',
      name: 'Minimal',
      description: 'Simple and elegant',
      preview: '✨',
    },
    {
      id: 'creative',
      name: 'Creative',
      description: 'Colorful and unique',
      preview: '🌈',
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'Corporate sidebar style',
      preview: '💼',
    },
    {
      id: 'elegant',
      name: 'Elegant',
      description: 'Modern with subtle borders',
      preview: '✏️',
    },
    {
      id: 'compact',
      name: 'Compact',
      description: 'Space-efficient layout',
      preview: '📋',
    },
    {
      id: 'detailed',
      name: 'Detailed',
      description: 'Comprehensive timeline style',
      preview: '🎯',
    },
  ];

  const visibleTemplates = showAllTemplates ? templates : templates.slice(0, 4);

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-lg shadow-md dark:shadow-lg/20 transition-colors">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Choose Your Template</h2>
      <p className="text-gray-600 dark:text-gray-300 text-sm mb-6">
        Select a template style for your resume. Your content will stay the same.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {visibleTemplates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelectTemplate(template.id)}
            className={`
              p-6 rounded-lg border-2 transition-all duration-200 text-left hover:shadow-md
              ${
                selectedTemplate === template.id
                  ? 'border-blue-500 bg-blue-50 shadow-md dark:border-blue-400 dark:bg-blue-900/20'
                  : 'border-gray-200 hover:border-blue-300 dark:border-gray-700 dark:hover:border-blue-400'
              }
            `}
          >
            <div className="text-5xl mb-3">{template.preview}</div>
            <div className="font-semibold text-gray-900 dark:text-gray-100 text-base mb-2">
              {template.name}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
              {template.description}
            </div>
            {selectedTemplate === template.id && (
              <div className="text-blue-600 dark:text-blue-300 text-sm font-semibold flex items-center gap-1">
                <span>✓</span> Selected
              </div>
            )}
          </button>
        ))}
      </div>

      {!showAllTemplates && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={() => setShowAllTemplates(true)}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 dark:bg-blue-700 dark:hover:bg-blue-800"
          >
            View All Templates
          </button>
        </div>
      )}
    </div>
  );
};
