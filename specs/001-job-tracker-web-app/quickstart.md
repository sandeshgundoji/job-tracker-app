# Quick Start: Job Application Tracker

## Prerequisites

- Node.js 18 or higher
- npm or yarn
- Supabase account and project

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git checkout 001-job-tracker-web-app
cd /path/to/job-tracker-app
npm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Create a `.env.local` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Set up Database Schema

In your Supabase dashboard:

1. Go to SQL Editor
2. Run the following SQL to create the applications table:

```sql
CREATE TABLE applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  company_name TEXT NOT NULL,
  job_title TEXT NOT NULL,
  application_date DATE NOT NULL,
  job_url TEXT NOT NULL,
  salary_range TEXT,
  location TEXT NOT NULL,
  work_type TEXT NOT NULL CHECK (work_type IN ('Remote', 'Hybrid', 'On-site')),
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'Applied' CHECK (status IN ('Applied', 'Interviewing', 'Offer', 'Rejected', 'Ghosted')),
  reminder_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add user_id column (assuming you have authentication set up)
ALTER TABLE applications ADD COLUMN user_id UUID REFERENCES auth.users(id);

-- Enable Row Level Security
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

-- Create policy for authenticated users to manage their own applications
CREATE POLICY "Users can view their own applications" ON applications
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own applications" ON applications
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own applications" ON applications
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own applications" ON applications
  FOR DELETE USING (auth.uid() = user_id);
```

### 4. Enable Authentication (Optional)

If you want user authentication:

1. In Supabase dashboard, go to Authentication > Settings
2. Configure your auth providers (email/password recommended for simplicity)

### 5. Run the Application

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (Vite default).

## Development Workflow

1. Make changes to components in `src/`
2. Run tests: `npm test`
3. Build for production: `npm run build`
4. Preview production build: `npm run preview`

## Troubleshooting

- **Build errors**: Ensure Node.js version is 18+
- **Supabase connection issues**: Check your `.env.local` file and Supabase project settings
- **Database errors**: Verify the SQL schema was created correctly
- **Authentication issues**: Ensure RLS policies are set up if using auth

## Deployment

1. Build the app: `npm run build`
2. Deploy the `dist/` folder to your hosting provider (Netlify, Vercel, etc.)
3. Set environment variables in your hosting platform