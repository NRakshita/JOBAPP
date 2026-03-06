import { Link } from 'react-router-dom'
import { useJobStore, useResumeStore, usePlacementStore } from '@/store'
import { Card } from '@/components'
import { Briefcase, FileText, GraduationCap, PlusCircle } from 'lucide-react'

export function Dashboard() {
  const { jobs, savedIds } = useJobStore()
  const { resumeCount } = useResumeStore()
  const { progress } = usePlacementStore()

  const totalJobs = jobs.length

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Overview of your job search and placement progress.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-indigo-100 flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Job Applications</p>
              <p className="text-2xl font-bold text-gray-900">{totalJobs}</p>
              <p className="text-xs text-gray-500">Saved: {savedIds.length}</p>
            </div>
          </div>
          <Link
            to="/job-tracker"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            View all
          </Link>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
              <FileText className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Resumes</p>
              <p className="text-2xl font-bold text-gray-900">{resumeCount}</p>
            </div>
          </div>
          <Link
            to="/resume-builder"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700"
          >
            {resumeCount ? 'Edit resume' : 'Create resume'}
          </Link>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Placement Progress</p>
              <p className="text-2xl font-bold text-gray-900">
                {progress.completedResources} / {progress.totalResources}
              </p>
            </div>
          </div>
          <Link
            to="/placement-ready"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-amber-600 hover:text-amber-700"
          >
            Continue
          </Link>
        </Card>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/job-tracker/add"
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:border-indigo-200 hover:shadow-md transition-all"
          >
            <PlusCircle className="w-8 h-8 text-indigo-500" />
            <div>
              <p className="font-medium text-gray-900">Add Job</p>
              <p className="text-sm text-gray-500">Track a new application</p>
            </div>
          </Link>
          <Link
            to="/resume-builder/create"
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:border-indigo-200 hover:shadow-md transition-all"
          >
            <FileText className="w-8 h-8 text-emerald-500" />
            <div>
              <p className="font-medium text-gray-900">New Resume</p>
              <p className="text-sm text-gray-500">Create or edit resume</p>
            </div>
          </Link>
          <Link
            to="/placement-ready/resources"
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:border-indigo-200 hover:shadow-md transition-all"
          >
            <GraduationCap className="w-8 h-8 text-amber-500" />
            <div>
              <p className="font-medium text-gray-900">Resources</p>
              <p className="text-sm text-gray-500">Learning materials</p>
            </div>
          </Link>
          <Link
            to="/placement-ready/history"
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:border-indigo-200 hover:shadow-md transition-all"
          >
            <Briefcase className="w-8 h-8 text-indigo-500" />
            <div>
              <p className="font-medium text-gray-900">History</p>
              <p className="text-sm text-gray-500">JD analyses & progress</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
