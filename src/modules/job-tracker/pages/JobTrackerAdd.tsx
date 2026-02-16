import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useJobStore } from '@/store'
import { Button, Input } from '@/components'

const MODES = ['Remote', 'Hybrid', 'Onsite']
const SOURCES = ['LinkedIn', 'Naukri', 'Indeed']

export function JobTrackerAdd() {
  const navigate = useNavigate()
  const { addJob } = useJobStore()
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addJob({
      title: title.trim() || 'Untitled',
      company: company.trim() || 'Unknown',
      location: location.trim() || '',
      mode: mode || 'Hybrid',
      experience: experience.trim() || '',
      skills: skillsStr ? skillsStr.split(',').map((s) => s.trim()).filter(Boolean) : [],
      source: source || 'LinkedIn',
      postedDaysAgo: 0,
      salaryRange: salaryRange.trim() || '',
      applyUrl: applyUrl.trim() || '#',
      description: description.trim() || '',
    })
    navigate('/job-tracker')
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Add Job</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. SDE Intern"
        />
        <Input
          label="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <Input
          label="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mode</label>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          >
            <option value="">Select</option>
            {MODES.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
        <Input
          label="Experience"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          placeholder="e.g. Fresher, 0-1"
        />
        <Input
          label="Salary Range"
          value={salaryRange}
          onChange={(e) => setSalaryRange(e.target.value)}
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Source</label>
          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          >
            <option value="">Select</option>
            {SOURCES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <Input
          label="Apply URL"
          value={applyUrl}
          onChange={(e) => setApplyUrl(e.target.value)}
          placeholder="https://..."
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Skills (comma-separated)</label>
          <input
            type="text"
            value={skillsStr}
            onChange={(e) => setSkillsStr(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            placeholder="React, TypeScript, Node"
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
          <Button type="submit">Save Job</Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/job-tracker')}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
