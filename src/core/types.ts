export type JobStatus = 'Not Applied' | 'Applied' | 'Rejected' | 'Selected'

export interface JobEntry {
  id: string
  title: string
  company: string
  location: string
  mode: string
  experience: string
  skills: string[]
  source: string
  postedDaysAgo: number
  salaryRange: string
  applyUrl: string
  description: string
  attachedResumeId?: string
}

export interface PlacementProgress {
  completedResources: number
  totalResources: number
  completedResourceIds: string[]
  lastActivity?: string
}
