export type ApplicationStatus = 'Applied' | 'Interviewing' | 'Offer' | 'Rejected' | 'Ghosted';

export type WorkType = 'Remote' | 'Hybrid' | 'On-site';

export interface JobApplication {
  id: string;
  company_name: string;
  job_title: string;
  application_date: string; // ISO date string
  job_url: string;
  salary_range?: string;
  location: string;
  work_type: WorkType;
  notes?: string;
  status: ApplicationStatus;
  reminder_date?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateApplicationData {
  company_name: string;
  job_title: string;
  application_date: string;
  job_url: string;
  salary_range?: string;
  location: string;
  work_type: WorkType;
  notes?: string;
  status: ApplicationStatus;
  reminder_date?: string;
}

export interface UpdateApplicationData extends Partial<CreateApplicationData> {
  id: string;
}