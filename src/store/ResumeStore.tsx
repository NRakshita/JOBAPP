import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from 'react'

const STORAGE_KEY = 'resumeBuilderData'

function getResumeCount(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return 0
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? 1 : 0
  } catch {
    return 0
  }
}

export interface ResumeStoreValue {
  resumeCount: number
  refreshResumeCount: () => void
}

const ResumeStoreContext = createContext<ResumeStoreValue | null>(null)

export function ResumeStoreProvider({ children }: { children: ReactNode }) {
  const [resumeCount, setResumeCount] = useState(getResumeCount)

  const refreshResumeCount = useCallback(() => {
    setResumeCount(getResumeCount())
  }, [])

  return (
    <ResumeStoreContext.Provider value={{ resumeCount, refreshResumeCount }}>
      {children}
    </ResumeStoreContext.Provider>
  )
}

export function useResumeStore() {
  const ctx = useContext(ResumeStoreContext)
  if (!ctx) throw new Error('useResumeStore must be used within ResumeStoreProvider')
  return ctx
}
