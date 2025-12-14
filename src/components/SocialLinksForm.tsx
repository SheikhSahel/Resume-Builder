import type { SocialLink } from '../types';
import { useState } from 'react';

interface SocialLinksFormProps {
  socialLinks?: SocialLink[];
  onSocialLinksChange: (links: SocialLink[]) => void;
}

export const SocialLinksForm = ({ socialLinks = [], onSocialLinksChange }: SocialLinksFormProps) => {
  const [newLink, setNewLink] = useState<{ platform: 'linkedin' | 'github' | 'portfolio' | 'website' | 'other'; url: string }>({ platform: 'linkedin', url: '' });

  const addLink = () => {
    if (newLink.url.trim()) {
      onSocialLinksChange([
        ...socialLinks,
        {
          id: Date.now().toString(),
          platform: newLink.platform,
          url: newLink.url,
        },
      ]);
      setNewLink({ platform: 'linkedin', url: '' });
    }
  };

  const removeLink = (id: string) => {
    onSocialLinksChange((socialLinks || []).filter((link) => link.id !== id));
  };

  const updateLink = (id: string, field: string, value: string) => {
    onSocialLinksChange(
      (socialLinks || []).map((link) =>
        link.id === id ? { ...link, [field]: value } : link
      )
    );
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'linkedin':
        return '💼';
      case 'github':
        return '🐙';
      case 'portfolio':
        return '🎨';
      case 'website':
        return '🌐';
      default:
        return '🔗';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-lg shadow-md dark:shadow-lg/20 transition-colors">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-6">Social Links</h2>

      {(socialLinks && socialLinks.length > 0) && (
        <div className="space-y-4 mb-6">
          {(socialLinks || []).map((link) => (
            <div
              key={link.id}
              className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600 flex items-center gap-3"
            >
              <span className="text-2xl">{getPlatformIcon(link.platform)}</span>
              <div className="flex-1 grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Platform
                  </label>
                  <select
                    value={link.platform}
                    onChange={(e) =>
                      updateLink(link.id, 'platform', e.target.value)
                    }
                    className="w-full px-2 py-1 text-sm border border-gray-300 dark:border-gray-500 rounded dark:bg-gray-600 dark:text-gray-50"
                  >
                    <option value="linkedin">LinkedIn</option>
                    <option value="github">GitHub</option>
                    <option value="portfolio">Portfolio</option>
                    <option value="website">Website</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    URL
                  </label>
                  <input
                    type="url"
                    value={link.url}
                    onChange={(e) => updateLink(link.id, 'url', e.target.value)}
                    className="w-full px-2 py-1 text-sm border border-gray-300 dark:border-gray-500 rounded dark:bg-gray-600 dark:text-gray-50"
                    placeholder="https://..."
                  />
                </div>
              </div>
              <button
                onClick={() => removeLink(link.id)}
                className="text-red-600 dark:text-red-400 hover:text-red-700 font-semibold text-sm"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg">
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Platform
            </label>
            <select
              value={newLink.platform}
              onChange={(e) =>
                setNewLink({
                  ...newLink,
                  platform: e.target.value as 'linkedin' | 'github' | 'portfolio' | 'website' | 'other',
                })
              }
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
            >
              <option value="linkedin">LinkedIn</option>
              <option value="github">GitHub</option>
              <option value="portfolio">Portfolio</option>
              <option value="website">Website</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
              URL
            </label>
            <input
              type="url"
              value={newLink.url}
              onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 rounded-lg dark:bg-gray-600 dark:text-gray-50"
              placeholder="https://..."
            />
          </div>
        </div>
        <button
          onClick={addLink}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors dark:bg-blue-700 dark:hover:bg-blue-600"
        >
          + Add Link
        </button>
      </div>
    </div>
  );
};
