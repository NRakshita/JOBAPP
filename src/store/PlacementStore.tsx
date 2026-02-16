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

function readProgress(): PlacementProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { completedResources: 0, totalResources: 10 }
    const parsed = JSON.parse(raw)
    return {
      completedResources: Number(parsed.completedResources) || 0,
      totalResources: Number(parsed.totalResources) || 10,
      lastActivity: typeof parsed.lastActivity === 'string' ? parsed.lastActivity : undefined,
    }
  } catch {
    return { completedResources: 0, totalResources: 10 }
  }
}

export interface PlacementStoreValue {
  progress: PlacementProgress
  setCompleted: (n: number) => void
  setTotal: (n: number) => void
  incrementProgress: () => void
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

  return (
    <PlacementStoreContext.Provider
      value={{
        progress,
        setCompleted,
        setTotal,
        incrementProgress,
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
