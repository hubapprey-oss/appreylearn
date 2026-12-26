# AppreyLearn

A Next.js learning platform for Ghanaian TVET and engineering learners.

## Features
- Supabase authentication and role-aware administration
- Published course catalogue with expandable modules and lessons
- Markdown lesson reader with video resource links
- Student enrolment
- Super Admin / Admin overview
- Responsive dark learning interface and installable web-app manifest

## Environment
Set these variables in Vercel:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Use only a Supabase publishable key in browser code. Never expose a service-role or secret key.

## Development
```bash
npm install
npm run dev
```

## Deployment
This repository is intended to be connected to a separate Vercel validation project first. The existing AppreyLearn production project is deliberately left unchanged until validation succeeds.

## Notes
Payment processing is intentionally not enabled. It remains deferred.
