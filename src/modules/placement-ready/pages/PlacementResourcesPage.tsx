import { usePlacementStore } from '@/store'
import { Card } from '@/components'
import { BookOpen, CheckCircle } from 'lucide-react'

const SAMPLE_RESOURCES = [
  { id: '1', title: 'DSA Fundamentals', category: 'Technical' },
  { id: '2', title: 'System Design Basics', category: 'Technical' },
  { id: '3', title: 'Behavioral Interview Guide', category: 'Soft Skills' },
  { id: '4', title: 'Resume Best Practices', category: 'Career' },
]

export function PlacementResourcesPage() {
  const { progress, incrementProgress } = usePlacementStore()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Resources</h1>
        <p className="text-gray-600 mt-1">Browse learning resources and materials.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SAMPLE_RESOURCES.map((r) => (
          <Card key={r.id}>
            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <BookOpen className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-medium text-gray-900">{r.title}</h3>
                  <p className="text-sm text-gray-500">{r.category}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={incrementProgress}
                className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-amber-600 hover:bg-amber-50 rounded-lg"
              >
                <CheckCircle className="w-4 h-4" />
                Mark done
              </button>
            </div>
          </Card>
        ))}
      </div>

      <p className="text-sm text-gray-500">
        Progress: {progress.completedResources} / {progress.totalResources} completed
      </p>
    </div>
  )
}
