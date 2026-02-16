import { Link } from 'react-router-dom'
import { usePlacementStore } from '@/store'
import { Card } from '@/components'
import { BookOpen, History } from 'lucide-react'

export function PlacementReadyPage() {
  const { progress } = usePlacementStore()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Placement Ready</h1>
        <p className="text-gray-600 mt-1">Preparation tools and learning resources.</p>
      </div>

      <Card>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <p className="font-medium text-gray-900">Your progress</p>
            <p className="text-sm text-gray-500">
              {progress.completedResources} of {progress.totalResources} resources completed
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to="/placement-ready/resources"
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-amber-200 hover:shadow-md transition-all"
          >
            <BookOpen className="w-8 h-8 text-amber-500" />
            <div>
              <p className="font-medium text-gray-900">Resources</p>
              <p className="text-sm text-gray-500">Learning materials and guides</p>
            </div>
          </Link>
          <Link
            to="/placement-ready/progress"
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-amber-200 hover:shadow-md transition-all"
          >
            <History className="w-8 h-8 text-amber-500" />
            <div>
              <p className="font-medium text-gray-900">Progress</p>
              <p className="text-sm text-gray-500">Track your preparation</p>
            </div>
          </Link>
        </div>
      </Card>
    </div>
  )
}
