import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useJobStore } from '@/store'
import { SEED_JOBS } from '../data/seedJobs'
import { JobCard } from '../components/JobCard'
import { Button } from '@/components'

export function JobTrackerList() {
  const { jobs: userJobs } = useJobStore()
  const [keyword, setKeyword] = useState('')

  const allJobs = useMemo(() => [...SEED_JOBS, ...userJobs], [userJobs])

  const filtered = useMemo(() => {
    if (!keyword.trim()) return allJobs
    const kw = keyword.trim().toLowerCase()
    return allJobs.filter(
      (j) =>
        j.title.toLowerCase().includes(kw) ||
        j.company.toLowerCase().includes(kw)
    )
  }, [allJobs, keyword])

  const userJobIds = useMemo(() => new Set(userJobs.map((j) => j.id)), [userJobs])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Job Tracker</h1>
        <Link to="/job-tracker/add">
          <Button>Add Job</Button>
        </Link>
      </div>

      <div className="flex gap-4">
        <input
          type="search"
          placeholder="Search by title or company"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="flex-1 max-w-md px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <p className="text-gray-600">No jobs match your search.</p>
            <Link to="/job-tracker/add" className="mt-4 inline-block">
              <Button>Add your first job</Button>
            </Link>
          </div>
        ) : (
          filtered.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isUserJob={userJobIds.has(job.id)}
            />
          ))
        )}
      </div>
    </div>
  )
}
