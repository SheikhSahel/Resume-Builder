import type { Certification } from '../types';

interface CertificationFormProps {
  certifications?: Certification[];
  onAdd: () => void;
  onUpdate: (id: string, field: keyof Certification, value: string) => void;
  onDelete: (id: string) => void;
}

export const CertificationForm = ({ certifications = [], onAdd, onUpdate, onDelete }: CertificationFormProps) => {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-lg shadow-md dark:shadow-lg/20 transition-colors">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Certifications</h2>
        <button
          onClick={onAdd}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition shadow-sm"
        >
          + Add Certification
        </button>
      </div>

      <div className="space-y-6">
        {(certifications || []).map((cert, index) => (
          <div key={cert.id} className="border border-gray-200 dark:border-gray-800 rounded-lg p-4 bg-gray-50 dark:bg-slate-900">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Certification #{index + 1}</h3>
              <button
                onClick={() => onDelete(cert.id)}
                className="text-red-500 hover:text-red-700 font-medium text-sm"
              >
                Delete
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Certification Name
                </label>
                <input
                  type="text"
                  value={cert.name}
                  onChange={(e) => onUpdate(cert.id, 'name', e.target.value)}
                  placeholder="e.g., AWS Certified Solutions Architect"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 rounded-md focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Issuer
                </label>
                <input
                  type="text"
                  value={cert.issuer}
                  onChange={(e) => onUpdate(cert.id, 'issuer', e.target.value)}
                  placeholder="e.g., Amazon Web Services"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 rounded-md focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Issue Date
                </label>
                <input
                  type="month"
                  value={cert.issueDate}
                  onChange={(e) => onUpdate(cert.id, 'issueDate', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 rounded-md focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
