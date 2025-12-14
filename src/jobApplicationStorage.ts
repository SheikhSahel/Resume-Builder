export interface JobApplication {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  jobUrl: string;
  status: 'applied' | 'interviewing' | 'offered' | 'rejected' | 'accepted' | 'withdrawn';
  appliedDate: string;
  resumeUsed: string; // Resume ID or name
  coverLetter: boolean;
  salary: string;
  notes: string;
  followUpDate: string;
  contacts: { name: string; role: string; email: string }[];
  interviews: { date: string; type: string; notes: string }[];
}

export const saveJobApplication = (application: JobApplication) => {
  const applications = getAllJobApplications();
  const existingIndex = applications.findIndex((app) => app.id === application.id);
  
  if (existingIndex >= 0) {
    applications[existingIndex] = application;
  } else {
    applications.push(application);
  }
  
  localStorage.setItem('job_applications', JSON.stringify(applications));
};

export const getAllJobApplications = (): JobApplication[] => {
  const data = localStorage.getItem('job_applications');
  return data ? JSON.parse(data) : [];
};

export const getJobApplicationById = (id: string): JobApplication | null => {
  const applications = getAllJobApplications();
  return applications.find((app) => app.id === id) || null;
};

export const deleteJobApplication = (id: string) => {
  const applications = getAllJobApplications();
  const filtered = applications.filter((app) => app.id !== id);
  localStorage.setItem('job_applications', JSON.stringify(filtered));
};

export const getApplicationStats = () => {
  const applications = getAllJobApplications();
  return {
    total: applications.length,
    applied: applications.filter((app) => app.status === 'applied').length,
    interviewing: applications.filter((app) => app.status === 'interviewing').length,
    offered: applications.filter((app) => app.status === 'offered').length,
    rejected: applications.filter((app) => app.status === 'rejected').length,
    accepted: applications.filter((app) => app.status === 'accepted').length,
    withdrawn: applications.filter((app) => app.status === 'withdrawn').length,
  };
};
