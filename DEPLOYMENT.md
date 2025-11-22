# Deployment Guide

Follow these steps to push your project to GitHub and deploy it to Vercel.

## 1. Push to GitHub

1.  **Create a new repository** on GitHub (e.g., `college-platform`).
2.  **Open your terminal** in the project folder (`c:\Users\sarra\.gemini\antigravity\scratch\college-platform`).
3.  Run the following commands:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit"

# Link to your GitHub repo (replace URL with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/college-platform.git

# Push to GitHub
git push -u origin main
```

## 2. Deploy to Vercel

1.  Go to [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **"Add New..."** > **"Project"**.
3.  Import your `college-platform` repository from GitHub.
4.  **Configure Project**:
    *   **Framework Preset**: Next.js (should be auto-detected).
    *   **Root Directory**: `./` (default).
    *   **Environment Variables**: You **MUST** add these (copy from your `.env.local` file):
        *   `NEXT_PUBLIC_SUPABASE_URL`
        *   `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5.  Click **"Deploy"**.

## 3. Final Configuration

1.  **Update Supabase Redirect URL**:
    *   Once deployed, Vercel will give you a domain (e.g., `https://college-platform.vercel.app`).
    *   Go to your **Supabase Dashboard** > **Authentication** > **URL Configuration**.
    *   Add your new Vercel URL to the **Redirect URLs** list:
        *   `https://college-platform.vercel.app/auth/callback`
    *   Also update this in your **Google Cloud Console** > **Credentials** > **Authorized redirect URIs**.

Your app should now be live!
