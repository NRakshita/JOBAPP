import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { MainLayout } from '@/layouts/MainLayout'
import { Dashboard } from '@/pages/Dashboard'
import { JobTrackerList, JobTrackerAdd, JobTrackerEdit } from '@/modules/job-tracker/pages'
import {
  PlacementRediDashboard,
  PlacementRediPractice,
  PlacementRediResources,
  PlacementRediAnalyze,
  PlacementRediResults,
  PlacementRediHistory,
  PlacementRediProfile,
  PlacementRediAssessments,
  PlacementRediTestChecklist,
  PlacementRediShip,
  PlacementRediProof,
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
      { path: 'placement-ready', element: <PlacementRediDashboard /> },
      { path: 'placement-ready/practice', element: <PlacementRediPractice /> },
      { path: 'placement-ready/resources', element: <PlacementRediResources /> },
      { path: 'placement-ready/analyze', element: <PlacementRediAnalyze /> },
      { path: 'placement-ready/results', element: <PlacementRediResults /> },
      { path: 'placement-ready/history', element: <PlacementRediHistory /> },
      { path: 'placement-ready/profile', element: <PlacementRediProfile /> },
      { path: 'placement-ready/assessments', element: <PlacementRediAssessments /> },
      { path: 'placement-ready/07-test', element: <PlacementRediTestChecklist /> },
      { path: 'placement-ready/08-ship', element: <PlacementRediShip /> },
      { path: 'placement-ready/proof', element: <PlacementRediProof /> },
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
