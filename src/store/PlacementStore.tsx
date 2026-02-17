import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  ReactNode,
} from 'react'
import type { PlacementProgress } from '@/core/types'

const STORAGE_KEY = 'unified-placement-progress'

const TOTAL_RESOURCES = 4

function readProgress(): PlacementProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { completedResources: 0, totalResources: TOTAL_RESOURCES, completedResourceIds: [] }
    const parsed = JSON.parse(raw)
    const ids = Array.isArray(parsed.completedResourceIds) ? parsed.completedResourceIds : []
    // Always use 4 as total (match actual resource count); ignore old totalResources: 10
    return {
      completedResources: ids.length,
      totalResources: TOTAL_RESOURCES,
      completedResourceIds: ids,
      lastActivity: typeof parsed.lastActivity === 'string' ? parsed.lastActivity : undefined,
    }
  } catch {
    return { completedResources: 0, totalResources: TOTAL_RESOURCES, completedResourceIds: [] }
  }
}

export interface PlacementStoreValue {
  progress: PlacementProgress
  setCompleted: (n: number) => void
  setTotal: (n: number) => void
  incrementProgress: () => void
  markResourceDone: (resourceId: string) => void
  unmarkResource: (resourceId: string) => void
  isResourceDone: (resourceId: string) => boolean
}

const PlacementStoreContext = createContext<PlacementStoreValue | null>(null)

export function PlacementStoreProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<PlacementProgress>(readProgress)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...progress,
      lastActivity: new Date().toISOString(),
    }))
  }, [progress])

  const setCompleted = useCallback((n: number) => {
    setProgress((prev) => ({ ...prev, completedResources: n }))
  }, [])

  const setTotal = useCallback((n: number) => {
    setProgress((prev) => ({ ...prev, totalResources: n }))
  }, [])

  const incrementProgress = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      completedResources: Math.min(prev.completedResources + 1, prev.totalResources),
      lastActivity: new Date().toISOString(),
    }))
  }, [])

  const markResourceDone = useCallback((resourceId: string) => {
    setProgress((prev) => {
      const ids = prev.completedResourceIds ?? []
      if (ids.includes(resourceId)) return prev
      const nextIds = [...ids, resourceId]
      return {
        ...prev,
        completedResourceIds: nextIds,
        completedResources: nextIds.length,
        totalResources: TOTAL_RESOURCES,
        lastActivity: new Date().toISOString(),
      }
    })
  }, [])

  const unmarkResource = useCallback((resourceId: string) => {
    setProgress((prev) => {
      const ids = prev.completedResourceIds ?? []
      const nextIds = ids.filter((id) => id !== resourceId)
      return {
        ...prev,
        completedResourceIds: nextIds,
        completedResources: nextIds.length,
        totalResources: TOTAL_RESOURCES,
        lastActivity: new Date().toISOString(),
      }
    })
  }, [])

  const isResourceDone = useCallback((resourceId: string) => {
    return (progress.completedResourceIds ?? []).includes(resourceId)
  }, [progress.completedResourceIds])

  return (
    <PlacementStoreContext.Provider
      value={{
        progress,
        setCompleted,
        setTotal,
        incrementProgress,
        markResourceDone,
        unmarkResource,
        isResourceDone,
      }}
    >
      {children}
    </PlacementStoreContext.Provider>
  )
}

export function usePlacementStore() {
  const ctx = useContext(PlacementStoreContext)
  if (!ctx) throw new Error('usePlacementStore must be used within PlacementStoreProvider')
  return ctx
}
