import React from 'react';
import { ApplicationsList } from '../components/ApplicationsList';

export const Applications: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Job Applications</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          Add New Application
        </button>
      </div>
      <ApplicationsList />
    </div>
  );
};