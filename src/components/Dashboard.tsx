import React, { useState, useEffect } from 'react';
import { ApplicationService } from '../services/applicationService';
import { calculateStats } from '../utils/statsCalculator';
import type { JobApplication } from '../types/application';

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    total_applications: 0,
    response_rate: 0,
    interviews: 0,
    offers: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const applications = await ApplicationService.getAllApplications();
      const calculatedStats = calculateStats(applications);
      setStats(calculatedStats);
    } catch (error) {
      console.error('Failed to load stats:', error);
      setError(error instanceof Error ? error.message : 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading dashboard...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-600 mb-4">{error}</div>
        <div className="text-gray-600">
          <p>To get started:</p>
          <ol className="list-decimal list-inside text-left max-w-md mx-auto">
            <li>Create a Supabase project at <a href="https://supabase.com" className="text-blue-600 underline">supabase.com</a></li>
            <li>Copy your project URL and anon key</li>
            <li>Create a <code className="bg-gray-100 px-1 rounded">.env.local</code> file with:</li>
          </ol>
          <pre className="bg-gray-100 p-2 rounded text-left max-w-md mx-auto mt-2">
{`VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key`}
          </pre>
          <p className="mt-2">Then refresh the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-sm font-medium text-gray-500">Total Applications</h3>
          <p className="text-3xl font-bold text-gray-900">{stats.total_applications}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-sm font-medium text-gray-500">Response Rate</h3>
          <p className="text-3xl font-bold text-gray-900">{(stats.response_rate * 100).toFixed(1)}%</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-sm font-medium text-gray-500">Interviews</h3>
          <p className="text-3xl font-bold text-gray-900">{stats.interviews}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-sm font-medium text-gray-500">Offers</h3>
          <p className="text-3xl font-bold text-gray-900">{stats.offers}</p>
        </div>
      </div>
    </div>
  );
};