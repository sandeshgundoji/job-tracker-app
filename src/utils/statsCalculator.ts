import type { JobApplication } from '../types/application';

export interface DashboardStats {
  total_applications: number;
  response_rate: number;
  interviews: number;
  offers: number;
}

export const calculateStats = (applications: JobApplication[]): DashboardStats => {
  const total = applications.length;
  const responses = applications.filter(app =>
    app.status === 'Interviewing' || app.status === 'Offer' || app.status === 'Rejected'
  ).length;
  const response_rate = total > 0 ? responses / total : 0;

  const interviews = applications.filter(app => app.status === 'Interviewing').length;
  const offers = applications.filter(app => app.status === 'Offer').length;

  return {
    total_applications: total,
    response_rate: Math.round(response_rate * 100) / 100, // Round to 2 decimal places
    interviews,
    offers,
  };
};