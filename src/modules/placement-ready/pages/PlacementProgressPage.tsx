import { usePlacementStore } from '@/store'
import { Card } from '@/components'

export function PlacementProgressPage() {
  const { progress } = usePlacementStore()

  const pct = progress.totalResources
    ? Math.round((progress.completedResources / progress.totalResources) * 100)
    : 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Progress</h1>
        <p className="text-gray-600 mt-1">Track your placement preparation progress.</p>
      </div>

      <Card>
        <h3 className="font-medium text-gray-900 mb-4">Completion</h3>
        <div className="flex items-center gap-4">
          <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500 rounded-full transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="text-sm font-medium text-gray-700">{pct}%</span>
        </div>
        <p className="text-sm text-gray-500 mt-2">
          {progress.completedResources} of {progress.totalResources} resources completed
        </p>
        {progress.lastActivity && (
          <p className="text-xs text-gray-400 mt-2">
            Last activity: {new Date(progress.lastActivity).toLocaleString()}
          </p>
        )}
      </Card>
    </div>
  )
}
