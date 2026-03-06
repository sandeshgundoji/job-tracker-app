import React, { useState, useEffect } from 'react';
import { ApplicationService } from '../services/applicationService';
import { StatusBadge } from './StatusBadge';
import type { JobApplication } from '../types/application';

export const ApplicationsList: React.FC = () => {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      setLoading(true);
      const data = await ApplicationService.getAllApplications();
      setApplications(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load applications');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading applications...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">{error}</div>;
  }

  if (applications.length === 0) {
    return <div className="text-center py-8 text-gray-500">No applications yet. Add your first application!</div>;
  }

  return (
    <div className="space-y-4">
      {applications.map((app) => (
        <div key={app.id} className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{app.job_title}</h3>
              <p className="text-gray-600">{app.company_name}</p>
              <p className="text-sm text-gray-500">{app.location} • {app.work_type}</p>
              <p className="text-sm text-gray-500">Applied: {new Date(app.application_date).toLocaleDateString()}</p>
              {app.salary_range && <p className="text-sm text-gray-500">Salary: {app.salary_range}</p>}
              {app.notes && <p className="text-sm text-gray-700 mt-2">{app.notes}</p>}
            </div>
            <StatusBadge status={app.status} />
          </div>
          <div className="mt-4 flex space-x-2">
            <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
            <button className="text-red-600 hover:text-red-800 text-sm">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};