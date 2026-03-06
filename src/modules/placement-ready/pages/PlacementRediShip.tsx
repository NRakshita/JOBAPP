import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components'

const BASE = '/placement-ready'

export function PlacementRediShip() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Ship</h1>
        <p className="text-gray-600 mt-1">Final submission and proof links.</p>
      </div>
      <Card>
        <CardContent className="py-8 text-center text-gray-600">
          <p>Complete the Test Checklist and provide proof links to unlock shipping.</p>
          <Link to={`${BASE}/07-test`} className="mt-4 inline-block text-primary hover:text-primary-hover font-medium mr-4">
            Open Test Checklist
          </Link>
          <Link to={BASE} className="mt-4 inline-block text-primary hover:text-primary-hover font-medium">
            ← Back to Placement Ready
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
