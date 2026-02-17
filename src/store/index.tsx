import { ReactNode } from 'react'
import { JobStoreProvider } from './JobStore'
import { ResumeStoreProvider } from './ResumeStore'
import { PlacementStoreProvider } from './PlacementStore'

export { useJobStore } from './JobStore'
export { useResumeStore } from './ResumeStore'
export { usePlacementStore } from './PlacementStore'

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
