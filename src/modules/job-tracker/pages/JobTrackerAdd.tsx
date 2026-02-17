import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useJobStore } from '@/store'
import { Button } from '@/components'
import type { JobEntry } from '@/core/types'

export function JobTrackerAdd() {
  const navigate = useNavigate()
  const { addJob } = useJobStore()
  const [form, setForm] = useState<Omit<JobEntry, 'id'>>({
    title: '',
    company: '',
    location: '',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: [],
    source: '',
    postedDaysAgo: 0,
    salaryRange: '',
    applyUrl: '',
    description: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addJob(form)
    navigate('/job-tracker')
  }

  const update = (patch: Partial<Omit<JobEntry, 'id'>>) =>
    setForm((f) => ({ ...f, ...patch }))

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Add Job</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl border border-gray-200">
        <div>
          <label className="block text-sm font-medium text-gray-700">Title</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => update({ title: e.target.value })}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Company</label>
          <input
            type="text"
            value={form.company}
            onChange={(e) => update({ company: e.target.value })}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Location</label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => update({ location: e.target.value })}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Apply URL</label>
          <input
            type="url"
            value={form.applyUrl}
            onChange={(e) => update({ applyUrl: e.target.value })}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => update({ description: e.target.value })}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg"
            rows={3}
          />
        </div>
        <div className="flex gap-2">
          <Button type="submit">Save</Button>
          <Link to="/job-tracker">
            <Button type="button" variant="secondary">Cancel</Button>
          </Link>
        </div>
      </form>
    </div>
  )
}
