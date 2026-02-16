import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  ReactNode,
} from 'react'
import type { JobEntry, JobStatus } from '@/core/types'

const JOBS_STORAGE_KEY = 'unified-job-applications'
const STATUS_STORAGE_KEY = 'unified-job-statuses'
const SAVED_STORAGE_KEY = 'unified-job-saved'

function readJobs(): JobEntry[] {
  try {
    const raw = localStorage.getItem(JOBS_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function readStatuses(): Record<string, JobStatus> {
  try {
    const raw = localStorage.getItem(STATUS_STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

function readSavedIds(): string[] {
  try {
    const raw = localStorage.getItem(SAVED_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export interface JobStoreValue {
  jobs: JobEntry[]
  statuses: Record<string, JobStatus>
  savedIds: string[]
  addJob: (job: Omit<JobEntry, 'id'>) => void
  updateJob: (id: string, patch: Partial<JobEntry>) => void
  deleteJob: (id: string) => void
  setStatus: (jobId: string, status: JobStatus) => void
  addSaved: (id: string) => void
  removeSaved: (id: string) => void
  isSaved: (id: string) => boolean
  getJob: (id: string) => JobEntry | undefined
  refreshStatuses: () => void
}

const JobStoreContext = createContext<JobStoreValue | null>(null)

export function JobStoreProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<JobEntry[]>(readJobs)
  const [statuses, setStatuses] = useState<Record<string, JobStatus>>(readStatuses)
  const [savedIds, setSavedIds] = useState<string[]>(readSavedIds)

  useEffect(() => {
    localStorage.setItem(JOBS_STORAGE_KEY, JSON.stringify(jobs))
  }, [jobs])
  useEffect(() => {
    localStorage.setItem(STATUS_STORAGE_KEY, JSON.stringify(statuses))
  }, [statuses])
  useEffect(() => {
    localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds))
  }, [savedIds])

  const addJob = useCallback((job: Omit<JobEntry, 'id'>) => {
    const id = crypto.randomUUID()
    setJobs((prev) => [...prev, { ...job, id }])
  }, [])

  const updateJob = useCallback((id: string, patch: Partial<JobEntry>) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, ...patch } : j))
    )
  }, [])

  const deleteJob = useCallback((id: string) => {
    setJobs((prev) => prev.filter((j) => j.id !== id))
    setSavedIds((prev) => prev.filter((s) => s !== id))
    setStatuses((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })
  }, [])

  const setStatus = useCallback((jobId: string, status: JobStatus) => {
    setStatuses((prev) => ({ ...prev, [jobId]: status }))
  }, [])

  const addSaved = useCallback((id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }, [])

  const removeSaved = useCallback((id: string) => {
    setSavedIds((prev) => prev.filter((s) => s !== id))
  }, [])

  const isSaved = useCallback(
    (id: string) => savedIds.includes(id),
    [savedIds]
  )

  const getJob = useCallback(
    (id: string) => jobs.find((j) => j.id === id),
    [jobs]
  )

  const refreshStatuses = useCallback(() => {
    setStatuses(readStatuses())
  }, [])

  const value: JobStoreValue = {
    jobs,
    statuses,
    savedIds,
    addJob,
    updateJob,
    deleteJob,
    setStatus,
    addSaved,
    removeSaved,
    isSaved,
    getJob,
    refreshStatuses,
  }

  return (
    <JobStoreContext.Provider value={value}>
      {children}
    </JobStoreContext.Provider>
  )
}

export function useJobStore() {
  const ctx = useContext(JobStoreContext)
  if (!ctx) throw new Error('useJobStore must be used within JobStoreProvider')
  return ctx
}
