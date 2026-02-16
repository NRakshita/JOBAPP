import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useJobStore } from '@/store'
import { Button, Input } from '@/components'

const MODES = ['Remote', 'Hybrid', 'Onsite']
const SOURCES = ['LinkedIn', 'Naukri', 'Indeed']

export function JobTrackerEdit() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getJob, updateJob } = useJobStore()
  const [title, setTitle] = useState('')
  const [company, setCompany] = useState('')
  const [location, setLocation] = useState('')
  const [mode, setMode] = useState('')
  const [experience, setExperience] = useState('')
  const [salaryRange, setSalaryRange] = useState('')
  const [source, setSource] = useState('')
  const [applyUrl, setApplyUrl] = useState('')
  const [description, setDescription] = useState('')
  const [skillsStr, setSkillsStr] = useState('')

  const job = id ? getJob(id) : null

  useEffect(() => {
    if (job) {
      setTitle(job.title)
      setCompany(job.company)
      setLocation(job.location)
      setMode(job.mode)
      setExperience(job.experience)
      setSalaryRange(job.salaryRange)
      setSource(job.source)
      setApplyUrl(job.applyUrl)
      setDescription(job.description)
      setSkillsStr(job.skills.join(', '))
    }
  }, [job])

  if (!id || (!job && title === '')) {
    return (
      <div className="py-8">
        <p className="text-gray-600">Job not found.</p>
        <Button variant="secondary" onClick={() => navigate('/job-tracker')} className="mt-4">
          Back to list
        </Button>
      </div>
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!job) return
    updateJob(job.id, {
      title: title.trim() || job.title,
      company: company.trim() || job.company,
      location: location.trim(),
      mode: mode || job.mode,
      experience: experience.trim(),
      salaryRange: salaryRange.trim(),
      source: source || job.source,
      applyUrl: applyUrl.trim() || job.applyUrl,
      description: description.trim(),
      skills: skillsStr ? skillsStr.split(',').map((s) => s.trim()).filter(Boolean) : job.skills,
    })
    navigate('/job-tracker')
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Job</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Job Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <Input label="Company" value={company} onChange={(e) => setCompany(e.target.value)} />
        <Input label="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mode</label>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          >
            {MODES.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
        <Input label="Experience" value={experience} onChange={(e) => setExperience(e.target.value)} />
        <Input label="Salary Range" value={salaryRange} onChange={(e) => setSalaryRange(e.target.value)} />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Source</label>
          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          >
            {SOURCES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <Input label="Apply URL" value={applyUrl} onChange={(e) => setApplyUrl(e.target.value)} />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Skills (comma-separated)</label>
          <input
            type="text"
            value={skillsStr}
            onChange={(e) => setSkillsStr(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div className="flex gap-2">
          <Button type="submit">Save</Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/job-tracker')}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
