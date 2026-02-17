# Unified Job Platform

A single Vite + React + TypeScript application integrating:

- **Job Tracker** – Track applications, add/edit/delete jobs, status tracking
- **Resume Builder** – Create, edit, preview, and export resumes
- **Placement Ready** – Learning resources and progress tracking

## Structure

```
src/
  core/           # Shared types
  modules/
    job-tracker/  # Job list, add, edit, status
    placement-ready/  # Resources, progress
    resume-builder/   # Full resume builder (create, preview)
  components/     # Shared Button, Card, Modal, Input
  layouts/        # MainLayout (sidebar + navbar)
  pages/          # Dashboard
  router/         # React Router config
  store/          # Context: JobStore, ResumeStore, PlacementStore
  utils/
  styles/
```

## Routes

- `/dashboard` – Overview and quick actions
- `/job-tracker`, `/job-tracker/add`, `/job-tracker/edit/:id`
- `/resume-builder`, `/resume-builder/create`, `/resume-builder/edit/:id`, `/resume-builder/preview`
- `/placement-ready`, `/placement-ready/resources`, `/placement-ready/progress`

## Run

```bash
npm install
npm run dev
```

Build: `npm run build`
