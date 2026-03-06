import { ApplicationService } from '../applicationService';
import type { CreateApplicationData } from '../../types/application';

// Mock Supabase
jest.mock('../supabase', () => ({
  supabase: {
    from: jest.fn(() => ({
      insert: jest.fn(() => ({
        select: jest.fn(() => ({
          single: jest.fn(),
        })),
      })),
    })),
  },
}));

import { supabase } from '../supabase';

describe('ApplicationService', () => {
  const mockSupabase = supabase as jest.Mocked<typeof supabase>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createApplication', () => {
    it('creates an application successfully', async () => {
      const mockApplication = {
        id: '1',
        company_name: 'Tech Corp',
        job_title: 'Software Engineer',
        application_date: '2023-01-01',
        job_url: 'https://example.com/job',
        location: 'New York',
        work_type: 'Remote' as const,
        status: 'Applied' as const,
        created_at: '2023-01-01T00:00:00Z',
        updated_at: '2023-01-01T00:00:00Z',
      };

      const mockData: CreateApplicationData = {
        company_name: 'Tech Corp',
        job_title: 'Software Engineer',
        application_date: '2023-01-01',
        job_url: 'https://example.com/job',
        location: 'New York',
        work_type: 'Remote',
        status: 'Applied',
      };

      mockSupabase.from.mockReturnValue({
        insert: jest.fn().mockReturnValue({
          select: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: mockApplication,
              error: null,
            }),
          }),
        }),
      } as any);

      const result = await ApplicationService.createApplication(mockData);

      expect(result).toEqual(mockApplication);
      expect(mockSupabase.from).toHaveBeenCalledWith('applications');
    });

    it('throws error when creation fails', async () => {
      const mockData: CreateApplicationData = {
        company_name: 'Tech Corp',
        job_title: 'Software Engineer',
        application_date: '2023-01-01',
        job_url: 'https://example.com/job',
        location: 'New York',
        work_type: 'Remote',
        status: 'Applied',
      };

      mockSupabase.from.mockReturnValue({
        insert: jest.fn().mockReturnValue({
          select: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: null,
              error: { message: 'Database error' },
            }),
          }),
        }),
      } as any);

      await expect(ApplicationService.createApplication(mockData)).rejects.toThrow('Database error');
    });
  });
});