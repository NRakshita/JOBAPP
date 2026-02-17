import { Link } from 'react-router-dom'
import { usePlacementStore } from '@/store'
import { Card } from '@/components'
import { BookOpen, CheckCircle, CheckCircle2, ChevronRight } from 'lucide-react'
import { PLACEMENT_RESOURCES } from '../data/resources'

export function PlacementResourcesPage() {
  const { progress, markResourceDone, unmarkResource, isResourceDone } = usePlacementStore()
  const totalResources = PLACEMENT_RESOURCES.length
  const completedCount = progress.completedResourceIds?.length ?? 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Resources</h1>
        <p className="text-gray-600 mt-1">Browse learning resources and materials. Click a resource to view content.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PLACEMENT_RESOURCES.map((r) => {
          const done = isResourceDone(r.id)
          return (
            <Card key={r.id} className={`${done ? 'border-emerald-200 bg-emerald-50/50' : ''} hover:shadow-md transition-shadow`}>
              <div className="flex items-start justify-between gap-4">
                <Link
                  to={`/placement-ready/resources/${r.id}`}
                  className="flex-1 flex gap-3 min-w-0 group"
                >
                  <BookOpen className={`w-6 h-6 shrink-0 mt-0.5 ${done ? 'text-emerald-600' : 'text-amber-500'}`} />
                  <div className="min-w-0">
                    <h3 className="font-medium text-gray-900 group-hover:text-indigo-600">{r.title}</h3>
                    <p className="text-sm text-gray-500">{r.category}</p>
                    <p className="text-xs text-gray-400 mt-1 truncate">{r.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 shrink-0 group-hover:text-indigo-600" />
                </Link>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault()
                    done ? unmarkResource(r.id) : markResourceDone(r.id)
                  }}
                  className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors shrink-0 ${
                    done
                      ? 'text-emerald-600 hover:bg-emerald-100'
                      : 'text-amber-600 hover:bg-amber-50'
                  }`}
                >
                  {done ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 fill-current" />
                      Done
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Mark done
                    </>
                  )}
                </button>
              </div>
            </Card>
          )
        })}
      </div>

      <p className="text-sm text-gray-500">
        Progress: {completedCount} / {totalResources} completed
      </p>
    </div>
  )
}
