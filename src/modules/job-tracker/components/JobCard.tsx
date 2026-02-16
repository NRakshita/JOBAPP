import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useJobStore } from '@/store'
import type { JobEntry, JobStatus } from '@/core/types'
import { Modal } from '@/components'
import { Button } from '@/components'

const STATUS_OPTIONS: JobStatus[] = ['Not Applied', 'Applied', 'Rejected', 'Selected']

function formatPosted(days: number) {
  if (days === 0) return 'Today'
  if (days === 1) return '1 day ago'
  return `${days} days ago`
}

interface JobCardProps {
  job: JobEntry
  isUserJob?: boolean
}

export function JobCard({ job, isUserJob }: JobCardProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const { statuses, setStatus, addSaved, removeSaved, isSaved, deleteJob } = useJobStore()
  const status = statuses[job.id] || 'Not Applied'
  const saved = isSaved(job.id)

  const handleStatusChange = (newStatus: JobStatus) => {
    setStatus(job.id, newStatus)
  }

  const handleSave = () => {
    if (saved) removeSaved(job.id)
    else addSaved(job.id)
  }

  return (
    <>
      <article className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-gray-900">{job.title}</h3>
            <p className="text-sm text-gray-600">{job.company}</p>
            <p className="text-xs text-gray-500 mt-1">
              {job.location} · {job.mode} · {job.experience}
            </p>
            <p className="text-xs text-gray-500">{job.salaryRange}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleStatusChange(opt)}
                  className={`px-2 py-1 text-xs rounded ${
                    status === opt
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => setModalOpen(true)}>
              View
            </Button>
            <Button
              variant={saved ? 'primary' : 'secondary'}
              onClick={handleSave}
            >
              {saved ? 'Saved' : 'Save'}
            </Button>
            <a
              href={job.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700"
            >
              Apply
            </a>
            {isUserJob && (
              <Link
                to={`/job-tracker/edit/${job.id}`}
                className="inline-flex items-center px-4 py-2 bg-gray-200 text-gray-800 rounded-lg text-sm font-medium hover:bg-gray-300"
              >
                Edit
              </Link>
            )}
            {isUserJob && (
              <Button
                variant="ghost"
                onClick={() => deleteJob(job.id)}
                className="text-red-600 hover:text-red-700"
              >
                Delete
              </Button>
            )}
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          {job.source} · {formatPosted(job.postedDaysAgo)}
        </p>
      </article>
      {modalOpen && (
        <Modal onClose={() => setModalOpen(false)} title={job.title}>
          <p className="text-sm text-gray-600">{job.company}</p>
          <p className="text-sm text-gray-500 mt-1">{job.description}</p>
          <div className="mt-4">
            <h4 className="font-medium text-gray-700">Skills</h4>
            <ul className="list-disc list-inside text-sm text-gray-600">
              {job.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </Modal>
      )}
    </>
  )
}
