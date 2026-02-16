import { ReactNode } from 'react'
import { JobStoreProvider } from './JobStore'
import { PlacementStoreProvider } from './PlacementStore'
import { ResumeStoreProvider } from './ResumeStore'

export function AppStoreProvider({ children }: { children: ReactNode }) {
  return (
    <JobStoreProvider>
      <ResumeStoreProvider>
        <PlacementStoreProvider>
          {children}
        </PlacementStoreProvider>
      </ResumeStoreProvider>
    </JobStoreProvider>
  )
}

export { useJobStore } from './JobStore'
export { usePlacementStore } from './PlacementStore'
export { useResumeStore } from './ResumeStore'
