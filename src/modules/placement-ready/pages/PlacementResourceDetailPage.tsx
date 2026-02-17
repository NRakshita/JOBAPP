import { useParams, Link } from 'react-router-dom'
import { usePlacementStore } from '@/store'
import { Card } from '@/components'
import { ArrowLeft, BookOpen, CheckCircle, CheckCircle2 } from 'lucide-react'
import { PLACEMENT_RESOURCES } from '../data/resources'

export function PlacementResourceDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { markResourceDone, unmarkResource, isResourceDone } = usePlacementStore()

  const resource = id ? PLACEMENT_RESOURCES.find((r) => r.id === id) : null
  const done = resource ? isResourceDone(resource.id) : false

  if (!resource) {
    return (
      <div className="space-y-4">
        <Link
          to="/placement-ready/resources"
          className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Resources
        </Link>
        <p className="text-gray-600">Resource not found.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/placement-ready/resources"
          className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Resources
        </Link>
        <button
          type="button"
          onClick={() => (done ? unmarkResource(resource.id) : markResourceDone(resource.id))}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
            done
              ? 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100'
              : 'text-amber-600 bg-amber-50 hover:bg-amber-100'
          }`}
        >
          {done ? (
            <>
              <CheckCircle2 className="w-4 h-4 fill-current" />
              Marked as done
            </>
          ) : (
            <>
              <CheckCircle className="w-4 h-4" />
              Mark as done
            </>
          )}
        </button>
      </div>

      <div className="flex items-start gap-3">
        <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
          <BookOpen className="w-6 h-6 text-amber-600" />
        </div>
        <div>
          <span className="text-sm font-medium text-amber-600">{resource.category}</span>
          <h1 className="text-2xl font-bold text-gray-900 mt-0.5">{resource.title}</h1>
          <p className="text-gray-600 mt-2">{resource.description}</p>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-lg font-semibold text-gray-900">Materials</h2>
        {resource.sections.map((section, index) => (
          <Card key={index}>
            <h3 className="text-base font-semibold text-gray-900 mb-2">{section.heading}</h3>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">{section.content}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
