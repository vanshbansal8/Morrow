# Supabase login setup

## 1. Create the project
Go to https://supabase.com, sign in, choose **New project**, pick a name, database password and a nearby region (e.g. Mumbai).

## 2. Turn on email login
**Authentication > Sign In / Providers > Email**: keep it enabled, keep **Confirm email** on, set minimum password length to 8.

## 3. Set the web addresses
**Authentication > URL Configuration**
- Site URL: `https://YOUR-USERNAME.github.io/YOUR-REPO/`
- Redirect URLs: add that address and `http://localhost:8000/`

## 4. Paste your keys
Open `config.js` and paste the **Project URL** and **publishable** (or anon) key, found under **Project Settings > API Keys** (the URL is also in the **Connect** dialog).
These two are meant to be public. **Never** paste the secret or service_role key.

## 5. Test locally
Run `node serve.cjs`, open http://localhost:8000, sign up, confirm by email, log in, log out, and try "Forgot password?".

Supabase's built-in email sender is only for testing: it is heavily rate limited and delivers only to your project team's addresses. Before real users sign up, add your own provider under **Authentication > Emails > SMTP Settings**.

## 6. Push to GitHub
Create an empty repository on GitHub, then run in this folder:

    git init
    git add .
    git commit -m "Add Morrow with Supabase login"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
    git push -u origin main

Then **Settings > Pages > Deploy from a branch > main / (root)**.

## What this login does and does not do
It controls who sees the app screen. The files are still public and study data stays in the browser, unsynced. Syncing data per user would need database tables with Row Level Security.
