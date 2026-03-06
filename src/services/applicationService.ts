import { supabase } from './supabase';
import type { JobApplication, CreateApplicationData, UpdateApplicationData } from '../types/application';

export class ApplicationService {
  private static checkSupabase() {
    if (!supabase) {
      throw new Error('Supabase not configured. Please set up your environment variables.');
    }
  }

  static async getAllApplications(): Promise<JobApplication[]> {
    this.checkSupabase();
    const { data, error } = await supabase!
      .from('applications')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  static async getApplication(id: string): Promise<JobApplication | null> {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  static async createApplication(application: CreateApplicationData): Promise<JobApplication> {
    this.checkSupabase();
    const { data, error } = await supabase!
      .from('applications')
      .insert(application)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async updateApplication(updateData: UpdateApplicationData): Promise<JobApplication> {
    const { id, ...data } = updateData;
    const { data: result, error } = await supabase
      .from('applications')
      .update(data)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return result;
  }

  static async deleteApplication(id: string): Promise<void> {
    const { error } = await supabase
      .from('applications')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }

  static async getApplicationsWithFilters(filters: {
    status?: string;
    work_type?: string;
    location?: string;
    start_date?: string;
    end_date?: string;
    search?: string;
    limit?: number;
    offset?: number;
  }): Promise<JobApplication[]> {
    let query = supabase.from('applications').select('*');

    if (filters.status) {
      query = query.eq('status', filters.status);
    }
    if (filters.work_type) {
      query = query.eq('work_type', filters.work_type);
    }
    if (filters.location) {
      query = query.ilike('location', `%${filters.location}%`);
    }
    if (filters.start_date) {
      query = query.gte('application_date', filters.start_date);
    }
    if (filters.end_date) {
      query = query.lte('application_date', filters.end_date);
    }
    if (filters.search) {
      query = query.or(`company_name.ilike.%${filters.search}%,job_title.ilike.%${filters.search}%`);
    }

    query = query.order('created_at', { ascending: false });

    if (filters.limit) {
      query = query.limit(filters.limit);
    }
    if (filters.offset) {
      query = query.range(filters.offset, (filters.offset + (filters.limit || 50)) - 1);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  }
}