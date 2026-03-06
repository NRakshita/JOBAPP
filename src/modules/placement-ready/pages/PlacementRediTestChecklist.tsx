import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components'

const BASE = '/placement-ready'

export function PlacementRediTestChecklist() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Test Checklist</h1>
        <p className="text-gray-600 mt-1">Verify all 10 tests pass before shipping.</p>
      </div>
      <Card>
        <CardContent className="py-8 text-center text-gray-600">
          <p>Use this page to confirm JD validation, skill extraction, round mapping, score, history, and export behavior.</p>
          <Link to={BASE} className="mt-4 inline-block text-primary hover:text-primary-hover font-medium">
            ← Back to Placement Ready
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
