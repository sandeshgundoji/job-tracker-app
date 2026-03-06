import React from 'react';
import type { ApplicationStatus } from '../types/application';

interface StatusBadgeProps {
  status: ApplicationStatus;
  className?: string;
}

const statusColors: Record<ApplicationStatus, string> = {
  Applied: 'bg-blue-100 text-blue-800',
  Interviewing: 'bg-yellow-100 text-yellow-800',
  Offer: 'bg-green-100 text-green-800',
  Rejected: 'bg-red-100 text-red-800',
  Ghosted: 'bg-gray-100 text-gray-800',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[status]} ${className}`}>
      {status}
    </span>
  );
};