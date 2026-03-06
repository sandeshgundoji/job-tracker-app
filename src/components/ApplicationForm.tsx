import React from 'react';
import { useForm } from 'react-hook-form';
import { Input } from './Form/Input';
import { Select } from './Form/Select';
import { Textarea } from './Form/Textarea';
import type { CreateApplicationData, ApplicationStatus, WorkType } from '../types/application';
import {
  validateRequired,
  validateUrl,
  validateDate,
  validateStatus,
  validateWorkType,
  validateReminderDate,
} from '../utils/validation';

interface ApplicationFormProps {
  onSubmit: (data: CreateApplicationData) => void;
}

const statusOptions: { value: ApplicationStatus; label: string }[] = [
  { value: 'Applied', label: 'Applied' },
  { value: 'Interviewing', label: 'Interviewing' },
  { value: 'Offer', label: 'Offer' },
  { value: 'Rejected', label: 'Rejected' },
  { value: 'Ghosted', label: 'Ghosted' },
];

const workTypeOptions: { value: WorkType; label: string }[] = [
  { value: 'Remote', label: 'Remote' },
  { value: 'Hybrid', label: 'Hybrid' },
  { value: 'On-site', label: 'On-site' },
];

export const ApplicationForm: React.FC<ApplicationFormProps> = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<CreateApplicationData>({
    mode: 'onChange',
  });

  const onFormSubmit = (data: CreateApplicationData) => {
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="max-w-md mx-auto">
      <Input
        label="Company Name"
        {...register('company_name', { required: 'Company name is required', validate: validateRequired })}
        error={errors.company_name?.message}
      />

      <Input
        label="Job Title"
        {...register('job_title', { required: 'Job title is required', validate: validateRequired })}
        error={errors.job_title?.message}
      />

      <Input
        label="Application Date"
        type="date"
        {...register('application_date', { required: 'Application date is required', validate: validateDate })}
        error={errors.application_date?.message}
      />

      <Input
        label="Job URL"
        type="url"
        {...register('job_url', { required: 'Job URL is required', validate: validateUrl })}
        error={errors.job_url?.message}
      />

      <Input
        label="Salary Range (optional)"
        {...register('salary_range')}
        error={errors.salary_range?.message}
      />

      <Input
        label="Location"
        {...register('location', { required: 'Location is required', validate: validateRequired })}
        error={errors.location?.message}
      />

      <Select
        label="Work Type"
        options={workTypeOptions}
        {...register('work_type', { required: 'Work type is required', validate: validateWorkType })}
        error={errors.work_type?.message}
      />

      <Textarea
        label="Notes (optional)"
        {...register('notes')}
        error={errors.notes?.message}
      />

      <Select
        label="Status"
        options={statusOptions}
        {...register('status', { required: 'Status is required', validate: validateStatus })}
        error={errors.status?.message}
      />

      <Input
        label="Reminder Date (optional)"
        type="date"
        {...register('reminder_date', { validate: validateReminderDate })}
        error={errors.reminder_date?.message}
      />

      <button
        type="submit"
        disabled={!isValid}
        className={`w-full py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
          isValid
            ? 'bg-blue-600 text-white hover:bg-blue-700'
            : 'bg-gray-400 text-gray-200 cursor-not-allowed'
        }`}
      >
        Add Application
      </button>
    </form>
  );
};
