import React from 'react';
import { ApplicationForm } from '../components/ApplicationForm';
import { ApplicationService } from '../services/applicationService';
import type { CreateApplicationData } from '../types/application';

export const AddApplication: React.FC = () => {
  const handleSubmit = async (data: CreateApplicationData) => {
    try {
      console.log('Submitting application:', data);
      await ApplicationService.createApplication(data);
      console.log('Application created successfully');
      // TODO: Show success message and redirect
      alert('Application added successfully!');
    } catch (error) {
      console.error('Failed to add application:', error);
      // TODO: Show error message
      alert('Failed to add application: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Add New Job Application</h1>
      <ApplicationForm onSubmit={handleSubmit} />
    </div>
  );
};