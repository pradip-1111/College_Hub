# College Student Platform

A comprehensive web platform for engineering students to share and access study materials (Notes, Question Banks, Videos, etc.). Built with Next.js 16 and Supabase.

## Features
- **Role-Based Access**: Separate dashboards for Students and Admins.
- **Material Management**: Upload and categorize PDFs, PPTs, Videos, and Resume Templates.
- **Search & Filter**: Filter materials by Year, Branch, Subject, and Exam Type.
- **Google Authentication**: Secure login with Google OAuth.
- **Dark Mode**: Fully responsive light/dark theme.
- **Custom Subjects**: Students can add new subjects dynamically.

## Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)
- A [Supabase](https://supabase.com/) account

## Installation

1. **Clone the repository** (or download the source code):
   ```bash
   git clone <repository-url>
   cd college-platform
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## Configuration

1. **Environment Variables**:
   Create a file named `.env.local` in the root directory and add your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

2. **Supabase Setup**:
   You need to set up your Supabase database and storage. Run the following SQL scripts (found in the `supabase/` folder) in your Supabase SQL Editor in this order:
   
   - **`fix_google_auth.sql`**: Sets up the profiles table, triggers, and Google Auth policies.
   - **`create_bucket.sql`**: Creates the storage bucket for materials.
   - **`update_schema_for_upload.sql`**: Updates schema to support resume uploads and custom subjects.

3. **Google OAuth**:
   - Go to Supabase Dashboard > Authentication > Providers > Google.
   - Enable it and add your Client ID and Secret (from Google Cloud Console).
   - Add `http://localhost:3000/auth/callback` to the Redirect URLs.

## Running Locally

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

To create an optimized production build:
```bash
npm run build
npm start
```

## Project Structure
- `/src/app`: Next.js App Router pages and layouts.
- `/src/components`: Reusable UI components.
- `/src/lib`: Utility functions (Supabase client).
- `/supabase`: SQL scripts for database setup.
