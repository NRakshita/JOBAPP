import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { MainLayout } from '@/layouts/MainLayout'
import { Dashboard } from '@/pages/Dashboard'
import { JobTrackerList, JobTrackerAdd, JobTrackerEdit } from '@/modules/job-tracker/pages'
import {
  PlacementReadyPage,
  PlacementResourcesPage,
  PlacementResourceDetailPage,
  PlacementProgressPage,
} from '@/modules/placement-ready/pages'
import {
  ResumeBuilderHome,
  ResumeBuilderCreate,
  ResumeBuilderPreview,
} from '@/modules/resume-builder/pages'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'job-tracker', element: <JobTrackerList /> },
      { path: 'job-tracker/add', element: <JobTrackerAdd /> },
      { path: 'job-tracker/edit/:id', element: <JobTrackerEdit /> },
      { path: 'placement-ready', element: <PlacementReadyPage /> },
      { path: 'placement-ready/resources', element: <PlacementResourcesPage /> },
      { path: 'placement-ready/resources/:id', element: <PlacementResourceDetailPage /> },
      { path: 'placement-ready/progress', element: <PlacementProgressPage /> },
      { path: 'resume-builder', element: <ResumeBuilderHome /> },
      { path: 'resume-builder/create', element: <ResumeBuilderCreate /> },
      { path: 'resume-builder/edit/:id', element: <ResumeBuilderCreate /> },
      { path: 'resume-builder/preview', element: <ResumeBuilderPreview /> },
    ],
  },
  { path: '*', element: <Navigate to="/dashboard" replace /> },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
