import type { ApplicationStatus, WorkType } from '../types/application';

export const validateRequired = (value: string): string | true => {
  return value.trim() ? true : 'This field is required';
};

export const validateUrl = (value: string): string | true => {
  try {
    new URL(value);
    return true;
  } catch {
    return 'Please enter a valid URL';
  }
};

export const validateDate = (value: string): string | true => {
  const date = new Date(value);
  if (isNaN(date.getTime())) {
    return 'Please enter a valid date';
  }
  return true;
};

export const validateStatus = (value: string): string | true => {
  const validStatuses: ApplicationStatus[] = ['Applied', 'Interviewing', 'Offer', 'Rejected', 'Ghosted'];
  return validStatuses.includes(value as ApplicationStatus) ? true : 'Invalid status';
};

export const validateWorkType = (value: string): string | true => {
  const validTypes: WorkType[] = ['Remote', 'Hybrid', 'On-site'];
  return validTypes.includes(value as WorkType) ? true : 'Invalid work type';
};

export const validateReminderDate = (value: string | undefined): string | true => {
  if (!value) return true;
  const date = new Date(value);
  if (isNaN(date.getTime())) {
    return 'Please enter a valid reminder date';
  }
  return true;
};